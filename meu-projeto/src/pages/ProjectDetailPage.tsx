import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { PROJECT_SECTIONS, getProjectBySlug, projects } from '../data/projects';
import type { AccordionItem, MediaItem, Project } from '../data/projects';
import { cx, styles as s } from '../styles/projectPage.styles';
import NavigationMenu from '../sections/NavigationMenu';

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const SECTION_IDS: string[] = PROJECT_SECTIONS.map((section) => section.id);

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/** Descobre qual seção está ativa conforme o scroll e permite rolar até uma seção ao clicar no índice. */
function useActiveSection(ids: string[], offset = 120) {
  const [activeId, setActiveId] = useState(ids[0]);
  const locked = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (locked.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, offset]);

  useEffect(
    () => () => {
      if (lockTimer.current) clearTimeout(lockTimer.current);
    },
    [],
  );

  const select = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    setActiveId(id);
    // Enquanto a rolagem suave acontece, o índice não "pisca" pelas seções do caminho.
    locked.current = true;
    if (lockTimer.current) clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => {
      locked.current = false;
    }, 1000);

    el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }, []);

  return { activeId, select };
}

/* -------------------------------------------------------------------------- */
/*  Ícones                                                                    */
/* -------------------------------------------------------------------------- */

type IconProps = { className?: string };

const GithubIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const ChevronIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="m9 5 7 7-7 7" />
  </svg>
);

const PlayIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  Galeria de imagens e vídeos                                               */
/* -------------------------------------------------------------------------- */

function MediaViewer({ items }: { items: MediaItem[] }) {
  const [index, setIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const thumbRow = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = items.length;

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + total) % total),
    [total],
  );

  // Pausa os vídeos que saíram de cena.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index) video.pause();
    });
  }, [index]);

  // Mantém a miniatura ativa visível na faixa de miniaturas.
  useEffect(() => {
    const row = thumbRow.current;
    const thumb = thumbRefs.current[index];
    if (!row || !thumb) return;
    row.scrollTo({
      left: thumb.offsetLeft - (row.clientWidth - thumb.clientWidth) / 2,
      behavior: scrollBehavior(),
    });
  }, [index]);

  if (total === 0) return <div className={s.mediaPlaceholder} />;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Só reage quando o foco está na própria moldura (não nos controles do vídeo).
    if (total < 2 || event.target !== event.currentTarget) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }
  };

  return (
    <div className={s.media}>
      <div
        className={s.mediaFrame}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Imagens e vídeos do projeto"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <div
              key={`${item.type}-${item.src}`}
              className={cx(s.mediaSlide, active ? s.mediaSlideActive : s.mediaSlideInactive)}
              aria-hidden={!active}
            >
              {item.type === 'image' && (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={s.mediaFill}
                />
              )}

              {item.type === 'video' && (
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={item.src}
                  poster={item.poster}
                  aria-label={item.alt}
                  controls
                  playsInline
                  preload="metadata"
                  tabIndex={active ? 0 : -1}
                  className={s.mediaFill}
                />
              )}

              {/* Embeds só existem enquanto estão ativos, para o vídeo parar ao trocar de mídia. */}
              {item.type === 'embed' && active && (
                <iframe
                  src={item.src}
                  title={item.alt}
                  allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className={s.mediaEmbed}
                />
              )}
            </div>
          );
        })}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Mídia anterior"
              className={cx(s.mediaArrow, s.mediaArrowPrev)}
            >
              <ChevronIcon className={cx(s.mediaArrowIcon, 'rotate-180')} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próxima mídia"
              className={cx(s.mediaArrow, s.mediaArrowNext)}
            >
              <ChevronIcon className={s.mediaArrowIcon} />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div ref={thumbRow} className={s.thumbRow}>
          {items.map((item, i) => {
            const active = i === index;
            const cover = item.type === 'image' ? item.src : item.poster;
            return (
              <button
                key={`thumb-${item.type}-${item.src}`}
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver mídia ${i + 1} de ${total}: ${item.alt}`}
                aria-current={active ? 'true' : undefined}
                className={cx(s.thumb, active ? s.thumbActive : s.thumbInactive)}
              >
                {cover && <img src={cover} alt="" loading="lazy" className={s.thumbImage} />}
                {item.type !== 'image' && (
                  <span className={s.thumbPlay}>
                    <PlayIcon className={s.thumbPlayIcon} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Accordion                                                                 */
/* -------------------------------------------------------------------------- */

function Accordion({ items }: { items: AccordionItem[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={s.accordion}>
      {items.map((item, i) => {
        const open = openIndex === i;
        const buttonId = `${baseId}-button-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.title} className={s.accordionItem}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className={s.accordionButton}
              >
                <ChevronIcon className={cx(s.accordionChevron, open && s.accordionChevronOpen)} />
                <span>{item.title}</span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              className={cx(s.accordionPanel, open ? s.accordionPanelOpen : s.accordionPanelClosed)}
            >
              <div className={s.accordionPanelInner}>
                <p className={s.accordionText}>{item.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Listas e seções                                                           */
/* -------------------------------------------------------------------------- */

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={s.bulletList}>
      {items.map((item, i) => (
        <li key={`${i}-${item}`} className={s.bulletItem}>
          <span className={s.bulletDot} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx(s.section, className)}>
      <h2 id={`${id}-title`} className={s.sectionTitle}>
        {title}
      </h2>
      <div className={s.sectionBody}>{children}</div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Índice lateral                                                            */
/* -------------------------------------------------------------------------- */

function SideIndex({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [bar, setBar] = useState<{ top: number; height: number } | null>(null);

  const measure = useCallback(() => {
    const nav = navRef.current;
    const item = itemRefs.current[activeId];
    if (!nav || !item) return;
    const navRect = nav.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    setBar({ top: itemRect.top - navRect.top, height: itemRect.height });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    // A fonte pode terminar de carregar depois e mudar a altura dos itens.
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  return (
    <nav ref={navRef} aria-label="Índice do projeto" className={s.indexNav}>
      <span className={s.indexTrack} aria-hidden="true" />
      {bar && (
        <span
          className={s.indexBar}
          style={{ top: bar.top, height: bar.height }}
          aria-hidden="true"
        />
      )}

      <p className={s.indexTitle}>Index</p>
      <ul className={s.indexList}>
        {PROJECT_SECTIONS.map(({ id, label }) => {
          const active = activeId === id;
          return (
            <li key={id}>
              <button
                ref={(el) => {
                  itemRefs.current[id] = el;
                }}
                type="button"
                onClick={() => onSelect(id)}
                aria-current={active ? 'location' : undefined}
                className={cx(s.indexItem, active ? s.indexItemActive : s.indexItemIdle)}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Página                                                                    */
/* -------------------------------------------------------------------------- */

function ProjectView({ project }: { project: Project }) {
  const { activeId, select } = useActiveSection(SECTION_IDS);
  const [overview, architecture, contributions, challenges] = PROJECT_SECTIONS;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className={s.page}>
      <NavigationMenu />
      {/* Banner */}
      <div className={s.banner}>
        {project.banner ? (
          <>
            <img src={project.banner} alt="" className={s.bannerImage} />
            <div className={s.bannerFade} aria-hidden="true" />
          </>
        ) : (
          <div className={s.bannerFallback} aria-hidden="true" />
        )}
      </div>

      <div className={s.container}>
        {/* Cabeçalho */}
        <div className={s.headerRow}>
          <h1 className={s.title}>{project.name}</h1>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.githubButton}
            >
              GitHub
              <GithubIcon className={s.githubIcon} />
            </a>
          )}
        </div>

        <p className={s.description}>{project.description}</p>

        {project.technologies.length > 0 && (
          <ul className={s.tagList}>
            {project.technologies.map((tech) => (
              <li key={tech.name} className={s.tag}>
                {tech.icon && <img src={tech.icon} alt="" className={s.tagIcon} />}
                {tech.name}
              </li>
            ))}
          </ul>
        )}

        {/* Conteúdo + índice */}
        <div className={s.layout}>
          <div className={s.content}>
            <MediaViewer items={project.media} />

            <div className={s.sections}>
              <Section id={overview.id} title={overview.label}>
                <p className={s.bodyText}>{project.overview.text}</p>
                {project.overview.highlights.length > 0 && (
                  <Accordion items={project.overview.highlights} />
                )}
              </Section>

              <Section id={architecture.id} title={architecture.label}>
                <div className={s.archGroups}>
                  {project.architecture.map((group) => (
                    <div key={group.title}>
                      <h3 className={s.archGroupTitle}>{group.title}</h3>
                      <BulletList items={group.items} />
                    </div>
                  ))}
                </div>
              </Section>

              <Section id={contributions.id} title={contributions.label}>
                <BulletList items={project.contributions} />
              </Section>

              <Section id={challenges.id} title={challenges.label} className={s.sectionLast}>
                <div className={s.challenges}>
                  {project.challenges.map((challenge) => (
                    <article key={challenge.title}>
                      <h3 className={s.challengeTitle}>{challenge.title}</h3>
                      <p className={cx(s.bodyText, s.challengeText)}>{challenge.description}</p>
                    </article>
                  ))}
                </div>
              </Section>
            </div>
          </div>

          <SideIndex activeId={activeId} onSelect={select} />
        </div>
      </div>
    </main>
  );
}

/**
 * Uso:
 *   <ProjectPage slug="project-name" />
 * Com react-router:
 *   const { slug } = useParams();
 *   return <ProjectPage slug={slug} />;
 * Sem `slug`, mostra o primeiro projeto de data/projects.ts.
 */
export default function ProjectPage({ slug }: { slug?: string }) {
  const project = slug ? getProjectBySlug(slug) : projects[0];

  if (!project) {
    return (
      <main className={s.notFound}>
        <h1 className={s.title}>Projeto não encontrado</h1>
        <p className={s.notFoundText}>Confira o endereço ou volte para a lista de projetos.</p>
      </main>
    );
  }

  // `key` reinicia o estado (galeria, accordion, scroll) ao trocar de projeto.
  return <ProjectView key={project.slug} project={project} />;
}

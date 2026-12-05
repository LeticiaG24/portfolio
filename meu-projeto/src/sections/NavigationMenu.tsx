import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export type NavSection = { id: string; label: string };

const DEFAULT_SECTIONS: NavSection[] = [
  { id: "sobre-mim", label: "Sobre mim" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "projetos", label: "Projetos" },
  { id: "certificados", label: "Certificados" },
];

type NavigationMenuProps = {
  name?: string;
  tagline?: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
  sections?: NavSection[];
  /** Rota da página que contém as seções (home) */
  homePath?: string;
};

/* ----------------------------- Ícones ----------------------------- */

const Sparkle = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    <rect x="2" y="5" width="20" height="14" rx="1.5" />
    <path d="M2.5 5.5 21.5 18.5M21.5 5.5 2.5 18.5" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-11 w-11" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-11 w-11" fill="currentColor">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const DocIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    <rect x="4.5" y="2" width="15" height="20" rx="3" />
    <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" />
  </svg>
);

/* --------------------------- Componente --------------------------- */

export default function NavigationMenu({
  name = "Letícia Furtado",
  tagline = "Unindo criatividade, lógica e tecnologia para resolver problemas.",
  email = "leticia24062006@gmail.com",
  linkedinUrl = "https://www.linkedin.com/in/let%C3%ADcia-furtado-053b6033a/",
  githubUrl = "https://github.com/LeticiaG24",
  resumeUrl = "/curriculo-leticia-furtado.pdf",
  sections = DEFAULT_SECTIONS,
  homePath = "/",
}: NavigationMenuProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const pendingScroll = useRef<string | null>(null);

  /* Descobre a seção atual: a que cruza o meio da tela */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const id = target.id;
          setActiveId((prev) => (isIntersecting ? id : prev === id ? null : prev));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  /* Menu aberto: trava a rolagem da página e fecha com Esc */
  useEffect(() => {
    if (!open) return;

    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  /* Depois que o menu fecha (e a rolagem é liberada), rola até a seção escolhida */
  useEffect(() => {
    if (open || !pendingScroll.current) return;
    document.getElementById(pendingScroll.current)?.scrollIntoView({ behavior: "smooth" });
    pendingScroll.current = null;
  }, [open]);

  /* Chegou na página com #hash (vindo de outra página): rola até a seção.
     Tenta algumas vezes, pois a página pode demorar um instante para montar. */
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) return;

    let tries = 0;
    let raf = 0;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (tries++ < 30) raf = requestAnimationFrame(tryScroll);
    };

    raf = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(raf);
  }, [location.pathname, location.hash]);

  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();

    if (document.getElementById(id)) {
      // Já está na página das seções: rola depois que o menu fecha
      pendingScroll.current = id;
      setOpen(false);
    } else {
      // Está em outra página: vai para a home já com o hash
      setOpen(false);
      navigate({ pathname: homePath, hash: id });
    }
  };

  /* Entrada escalonada dos conteúdos */
  const reveal = `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
    open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;
  const delay = (ms: number) => ({ transitionDelay: open ? `${ms}ms` : "0ms" });

  const bar =
    "absolute left-0 h-[3px] w-full rounded-full bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none";

  return (
    <>
      {/* Botão hambúrguer → X */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="site-navigation"
        className="fixed left-5 top-5 z-[60] flex h-11 w-11 items-center justify-center mix-blend-difference focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="relative block h-5 w-7">
          <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
          <span className={`${bar} top-1/2 -translate-y-1/2 ${open ? "scale-x-0 opacity-0" : ""}`} />
          <span
            className={`${bar} ${
              open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-full -translate-y-full"
            }`}
          />
        </span>
      </button>

      {/* Tela de navegação: abre como um círculo a partir do botão */}
      <nav
        id="site-navigation"
        aria-label="Navegação principal"
        className={`fixed inset-0 z-50 bg-black text-white transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
          open
            ? "visible [clip-path:circle(150%_at_2.625rem_2.625rem)]"
            : "invisible [clip-path:circle(0%_at_2.625rem_2.625rem)]"
        }`}
      >
        <div className="h-full overflow-y-auto">
          <div className="mx-auto grid min-h-full max-w-[1500px] grid-cols-1 items-center gap-14 px-8 py-24 md:grid-cols-2 md:gap-8 md:px-[9%]">
            {/* Esquerda: apresentação e contatos */}
            <div className="order-2 font-[Outfit,sans-serif] md:order-1">
              <h2 className={`text-4xl font-bold ${reveal}`} style={delay(250)}>
                {name}
              </h2>

              <p className={`mt-4 max-w-sm text-2xl italic leading-snug ${reveal}`} style={delay(320)}>
                {tagline}
              </p>

              <a
                href={`mailto:${email}`}
                className={`mt-12 inline-flex items-center gap-8 text-2xl hover:opacity-60 ${reveal}`}
                style={delay(390)}
              >
                <MailIcon />
                {email}
              </a>

              <div className={`mt-6 flex items-center gap-7 ${reveal}`} style={delay(460)}>
                <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-opacity hover:opacity-60">
                  <LinkedinIcon />
                </a>
                <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-opacity hover:opacity-60">
                  <GithubIcon />
                </a>
                <a href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Currículo" className="transition-opacity hover:opacity-60">
                  <DocIcon />
                </a>
              </div>
            </div>

            {/* Direita: seções */}
            <ul className="order-1 flex flex-col items-center gap-8 font-[Outfit,sans-serif] md:order-2 md:gap-[3.3rem]">
              {sections.map(({ id, label }, i) => {
                const isActive = activeId === id;
                return (
                  <li key={id} className={reveal} style={delay(250 + i * 70)}>
                    <a
                      href={`${homePath}#${id}`}
                      onClick={(e) => goTo(e, id)}
                      aria-current={isActive ? "location" : undefined}
                      className="relative block text-5xl font-semibold leading-none transition-opacity hover:opacity-60 md:text-[3.5rem]"
                    >
                      <Sparkle
                        className={`absolute right-full top-1/2 mr-4 h-7 w-7 -translate-y-1/2 transition-all duration-500 ease-out motion-reduce:transition-none md:h-9 md:w-9 ${
                          isActive ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
                        }`}
                      />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

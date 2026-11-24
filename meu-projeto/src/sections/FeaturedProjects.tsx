import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Link } from "react-router-dom";

/* -------------------------------------------------------------------------- */
/*  Tecnologias (logos via Devicon)                                           */
/*  Para adicionar uma nova: inclua a chave em TechKey e uma entrada em TECH. */
/*  `invert: true` é para logos pretas, que somem no fundo escuro.            */
/* -------------------------------------------------------------------------- */

type TechKey =
  | "python"
  | "typescript"
  | "javascript"
  | "react"
  | "tailwind"
  | "node"
  | "postgres"
  | "mysql"
  | "docker"
  | "java"
  | "spring"
  | "fastapi"
  | "flask"
  | "nextjs"
  | "tensorflow";

interface TechInfo {
  label: string;
  icon: string;
  invert?: boolean;
}

const devicon = (folder: string, file = `${folder}-original`) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${folder}/${file}.svg`;

const TECH: Record<TechKey, TechInfo> = {
  python: { label: "Python", icon: devicon("python") },
  typescript: { label: "TypeScript", icon: devicon("typescript") },
  javascript: { label: "JavaScript", icon: devicon("javascript") },
  react: { label: "React", icon: devicon("react") },
  tailwind: { label: "Tailwind CSS", icon: devicon("tailwindcss") },
  node: { label: "Node.js", icon: devicon("nodejs") },
  postgres: { label: "PostgreSQL", icon: devicon("postgresql") },
  mysql: { label: "MySQL", icon: devicon("mysql") },
  docker: { label: "Docker", icon: devicon("docker") },
  java: { label: "Java", icon: devicon("java") },
  spring: { label: "Spring", icon: devicon("spring") },
  fastapi: { label: "FastAPI", icon: devicon("fastapi") },
  flask: { label: "Flask", icon: devicon("flask"), invert: true },
  nextjs: { label: "Next.js", icon: devicon("nextjs"), invert: true },
  tensorflow: { label: "TensorFlow", icon: devicon("tensorflow") },
};

/* -------------------------------------------------------------------------- */
/*  Dados dos projetos — troque pelos seus                                    */
/* -------------------------------------------------------------------------- */

export interface Project {
  id: string;
  name: string;
  description: string;
  techs: TechKey[];
  /** URL da imagem. Se ficar vazio, aparece o placeholder cinza. */
  image?: string;
  /** Rota da tela de detalhes do projeto. */
  href: string;
}

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

const PROJECTS: Project[] = [
  {
    id: "projeto-1",
    name: "Nome do Projeto",
    description: LOREM,
    techs: ["python"],
    href: "/projetos/projeto-1",
  },
  {
    id: "projeto-2",
    name: "Segundo Projeto",
    description: LOREM,
    techs: ["react", "typescript", "tailwind"],
    href: "/projetos/projeto-2",
  },
  {
    id: "projeto-3",
    name: "Terceiro Projeto",
    description: LOREM,
    techs: ["java", "spring", "postgres"],
    href: "/projetos/projeto-3",
  },
  {
    id: "projeto-4",
    name: "Quarto Projeto",
    description: LOREM,
    techs: ["python", "fastapi", "docker"],
    href: "/projetos/projeto-4",
  },
];

/* -------------------------------------------------------------------------- */
/*  Componente                                                                */
/* -------------------------------------------------------------------------- */

interface FeaturedProjectsProps {
  projects?: Project[];
  /** Rota da página com todos os projetos (Explore). */
  allProjectsHref?: string;
}

const EXIT_MS = 280;

export default function FeaturedProjects({
  projects = PROJECTS
}: FeaturedProjectsProps) {
  const [active, setActive] = useState(0); // projeto selecionado (controla os traços)
  const [shown, setShown] = useState(0); // projeto renderizado (muda após a saída)
  const [leaving, setLeaving] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const activeRef = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const sectionRef = useRef<HTMLElement | null>(null);
  const dashRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Troca o projeto exibido (com animação de saída → entrada)
  const select = useCallback((next: number) => {
    const current = activeRef.current;
    if (next === current) return;
    activeRef.current = next;
    setDir(next > current ? 1 : -1);
    setActive(next);
    setLeaving(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setShown(next);
      setLeaving(false);
    }, EXIT_MS);
  }, []);

  // Rolagem da página → projeto atual
  useEffect(() => {
    const count = projects.length;
    if (count < 2) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
      select(Math.round(progress * (count - 1)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [projects.length, select]);

  // Traços e setas do teclado → rolam a página até o projeto escolhido
  const scrollToProject = useCallback(
    (i: number) => {
      const el = sectionRef.current;
      if (!el || projects.length < 2) return;
      const range = el.offsetHeight - window.innerHeight;
      const top =
        el.getBoundingClientRect().top + window.scrollY + (range * i) / (projects.length - 1);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    },
    [projects.length]
  );

  const onRailKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = active + (e.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= projects.length) return;
    scrollToProject(next);
    dashRefs.current[next]?.focus();
  };

  const project = projects[shown];

  // Direção da animação de entrada (usada pelos keyframes abaixo)
  const enter = (delayMs: number) => ({
    ["--dy" as string]: dir,
    animation: `project-in 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms backwards`,
  });

  return (
    // A seção tem (nº de projetos × 100vh) de altura; o conteúdo fica "preso"
    // na tela (sticky) e o progresso da rolagem decide qual projeto aparece.
    <section
      ref={sectionRef}
      id="projetos"
      aria-labelledby="projetos-titulo"
      style={{ height: `${Math.max(projects.length, 1) * 100}vh` }}
      className="relative bg-[#111111] font-['Outfit'] text-white"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
      {/* keyframes de entrada + respeito a "reduzir movimento" */}
      <style>{`
        @keyframes project-in {
          from { opacity: 0; transform: translateY(calc(var(--dy, 1) * 24px)); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .project-motion { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* Traços de navegação */}
      <nav
        aria-label="Projetos em destaque"
        onKeyDown={onRailKeyDown}
        className="absolute left-0 top-1/2 flex -translate-y-1/2 flex-col"
      >
        {projects.map((p, i) => {
          const isActive = i === active;
          return (
            <button
              key={p.id}
              ref={(el) => {
                dashRefs.current[i] = el;
              }}
              type="button"
              onClick={() => scrollToProject(i)}
              aria-label={`Ver projeto: ${p.name}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex h-10 w-28 items-center outline-none"
            >
              <span
                className={[
                  "project-motion block h-[2px] rounded-r-full bg-white transition-all duration-500 ease-out",
                  "group-focus-visible:ring-2 group-focus-visible:ring-indigo-200 group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-[#111111]",
                  isActive
                    ? "w-20 opacity-100"
                    : "w-12 opacity-50 group-hover:w-14 group-hover:opacity-100",
                ].join(" ")}
              />
            </button>
          );
        })}
      </nav>

      <div className="mx-auto w-full max-w-7xl py-8 pl-16 pr-6 sm:pl-24 lg:pl-32 lg:pr-12">
        {/* Conteúdo do projeto (sai com fade, entra com slide) */}
        <div
          className={[
            "project-motion transition-all ease-out",
            leaving
              ? `duration-[280ms] opacity-0 ${dir === 1 ? "-translate-y-4" : "translate-y-4"}`
              : "duration-0",
          ].join(" ")}
          aria-live="polite"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-11">
            {/* Texto */}
            <div
              key={`text-${shown}`}
              className="project-motion flex flex-col"
              style={enter(0)}
            >
              <h2
                id="projetos-titulo"
                className="font-['Instrument_Serif'] text-5xl leading-[1.05] sm:text-6xl"
              >
                {project.name}
              </h2>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.techs.map((key) => {
                  const tech = TECH[key];
                  return (
                    <li
                      key={key}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-3 py-1 text-sm"
                    >
                      <img
                        src={tech.icon}
                        alt=""
                        width={16}
                        height={16}
                        loading="lazy"
                        className={`h-4 w-4 ${tech.invert ? "invert" : ""}`}
                      />
                      {tech.label}
                    </li>
                  );
                })}
              </ul>

              <p className="mt-5 line-clamp-5 text-lg leading-relaxed text-white/90 lg:line-clamp-none">
                {project.description}
              </p>

              <a
                href={project.href}
                className="mt-8 block bg-[#b0b0b0] py-4 text-center text-2xl text-[#111111] transition-colors duration-300 ease-out hover:bg-indigo-200 focus-visible:bg-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
              >
                Ver detalhes
              </a>
            </div>

            {/* Imagem */}
            <div
              key={`image-${shown}`}
              className="project-motion aspect-[16/10] w-full overflow-hidden bg-slate-300"
              style={enter(90)}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`Imagem do projeto ${project.name}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-3xl font-bold text-[#111111] sm:text-4xl">
                    Imagem do projeto
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center lg:mt-14">
           <Link to="/projetos" className="text-2xl underline underline-offset-4 transition-colors duration-300 hover:text-indigo-200 focus-visible:text-indigo-200 focus-visible:outline-none">
              Ver todos os projetos
           </Link>
        </div>
      </div>
      </div>
    </section>
  );
}

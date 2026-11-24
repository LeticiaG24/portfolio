import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  FileText,
  Github,
  Globe,
  Home,
  Linkedin,
  List,
  Mail,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ---------- Tipos e dados ---------- */

type ProjectType = "web" | "desktop" | "mobile" | "ia";
type Filter = "all" | ProjectType;

interface Project {
  id: string; // usado na rota /projetos/:id
  name: string;
  description: string;
  image?: string; // se vazio, mostra um gradiente
  tags: string[];
  types: ProjectType[]; // um projeto pode ter mais de um tipo
}

// Troque pelos seus projetos reais
const PROJECTS: Project[] = [
  {
    id: "projeto-1",
    name: "DM Insight",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed placerat, ex mattis sollicitudin fermentum.",
    image: "",
    tags: ["Python", "React"],
    types: ["web"],
  },
  {
    id: "projeto-2",
    name: "Sphera",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed placerat, ex mattis sollicitudin fermentum.",
    tags: ["Python"],
    types: ["desktop"],
  },
  {
    id: "projeto-3",
    name: "PRO4TECH API",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed placerat, ex mattis sollicitudin fermentum.",
    tags: ["TypeScript", "React Native"],
    types: ["web", "ia"],
  },
  {
    id: "projeto-4",
    name: "Mothers3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed placerat, ex mattis sollicitudin fermentum.",
    tags: ["Python", "Flutter"],
    types: ["desktop"],
  },
];

const CONTACTS = {
  email: "seu@email.com",
  github: "https://github.com/seu-usuario",
  linkedin: "https://www.linkedin.com/in/seu-usuario",
  resume: "/curriculo-leticia-furtado.pdf", // coloque o PDF na pasta public/
};

const FILTERS: { key: Filter; label: string; icon: LucideIcon }[] = [
  { key: "all", label: "All", icon: List },
  { key: "web", label: "Web", icon: Globe },
  { key: "desktop", label: "Desktop", icon: Monitor },
  { key: "mobile", label: "Mobile", icon: Smartphone },
  { key: "ia", label: "IA", icon: Brain },
];

/* ---------- Página ---------- */

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [contactOpen, setContactOpen] = useState(false);
  const connectBtnRef = useRef<HTMLButtonElement>(null);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: PROJECTS.length, web: 0, desktop: 0, mobile: 0, ia: 0 };
    PROJECTS.forEach((p) => p.types.forEach((t) => c[t]++));
    return c;
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.types.includes(filter))),
    [filter]
  );

  const closeContact = useCallback(() => {
    setContactOpen(false);
    connectBtnRef.current?.focus();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0f0f0f] font-['Outfit',sans-serif] text-white md:flex-row">
      {/* Barra lateral */}
      <aside className="flex flex-col gap-8 bg-gradient-to-b from-[#1d1d1d] to-[#0b0b0b] p-6 md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:justify-between">
        <div className="flex flex-col gap-6">
          <Link to="/" aria-label="Voltar para o início" className="w-fit rounded-md p-1 outline-none focus-visible:ring-2 focus-visible:ring-white/70">
            <Home className="h-6 w-6" />
          </Link>

          <h2 className="text-2xl font-medium">Filter Projects</h2>

          <nav aria-label="Filtrar projetos por tipo">
            <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
              {FILTERS.map(({ key, label, icon: Icon }) => {
                const active = filter === key;
                return (
                  <li key={key}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(key)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white/70 ${
                        active ? "bg-white/10 text-white" : "text-neutral-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                      <span className="ml-auto pl-3 text-xs tabular-nums">{counts[key]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-4 pb-2">
          <p className="text-2xl font-medium">Contact me!</p>
          <button
            ref={connectBtnRef}
            type="button"
            onClick={() => setContactOpen(true)}
            className="flex items-center gap-3 rounded-full bg-neutral-200 py-1.5 pl-5 pr-1.5 text-sm font-medium text-neutral-900 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Let&apos;s connect
            <span className="grid h-7 w-7 place-items-center rounded-full bg-neutral-900 text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </aside>

      {/* Projetos */}
      <main className="flex-1 p-6 md:p-10">
        <h1 className="mb-6 text-2xl font-medium">Explore</h1>

        {visible.length === 0 ? (
          <p className="text-neutral-400">Nenhum projeto desse tipo ainda. Escolha outro filtro.</p>
        ) : (
          <ul className="grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}
      </main>

      {contactOpen && <ContactModal onClose={closeContact} />}
    </div>
  );
}

/* ---------- Card de projeto ---------- */

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projetos/${project.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#262626] outline-none transition duration-300 ease-out hover:-translate-y-1 hover:bg-[#2e2e2e] hover:shadow-xl hover:shadow-black/50 focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative h-36 overflow-hidden bg-gradient-to-b from-neutral-200 to-neutral-600">
        {project.image && (
          <img
            src={project.image}
            alt={`Imagem do projeto ${project.name}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#262626] transition-colors duration-300 group-hover:to-[#2e2e2e]" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 pt-1">
        <h3 className="text-base font-medium">{project.name}</h3>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="flex items-center gap-1.5 rounded bg-black/40 px-2 py-0.5 text-[11px] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden />
              {tag}
            </li>
          ))}
        </ul>
        <p className="text-sm leading-snug text-neutral-300">{project.description}</p>
      </div>
    </Link>
  );
}

/* ---------- Modal de contato ---------- */

function ContactModal({ onClose }: { onClose: () => void }) {
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const links: { label: string; value: string; href: string; icon: LucideIcon; external?: boolean; download?: boolean }[] = [
    { label: "E-mail", value: CONTACTS.email, href: `mailto:${CONTACTS.email}`, icon: Mail },
    { label: "GitHub", value: "github.com/seu-usuario", href: CONTACTS.github, icon: Github, external: true },
    { label: "LinkedIn", value: "linkedin.com/in/seu-usuario", href: CONTACTS.linkedin, icon: Linkedin, external: true },
    { label: "Currículo", value: "Baixar em PDF", href: CONTACTS.resume, icon: FileText, download: true },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
        shown ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-sm rounded-2xl bg-[#1c1c1c] p-6 shadow-2xl transition duration-200 ease-out motion-reduce:transition-none ${
          shown ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-title" className="text-xl font-medium">Let&apos;s connect</h2>
            <p className="mt-1 text-sm text-neutral-400">Escolha o canal que for melhor para você.</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-md p-1 text-neutral-400 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="flex flex-col gap-2">
          {links.map(({ label, value, href, icon: Icon, external, download }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(download ? { download: true } : {})}
                className="group flex items-center gap-3 rounded-xl bg-white/5 p-3 outline-none transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-black/40">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="block truncate text-xs text-neutral-400">{value}</span>
                </span>
                <ArrowRight className="h-4 w-4 -translate-x-1 text-neutral-500 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

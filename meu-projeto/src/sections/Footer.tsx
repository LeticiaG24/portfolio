import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/* Configuração: troque pelos seus links reais                         */
/* ------------------------------------------------------------------ */
const EMAIL = "myemail@email.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/seu-perfil";
const GITHUB_URL = "https://github.com/seu-usuario";
const CURRICULO_URL = "/curriculo-leticia-furtado.pdf"; // coloque o PDF em /public

const QUICK_LINKS = [
  { label: "About me", href: "#about" },
  { label: "Technologies", href: "#technologies" },
  { label: "Main projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
];

/*
  Quanto de rolagem o footer "consome" enquanto fica fixo na tela.
  Aumente para a animação ficar mais lenta, diminua para ficar mais rápida.
*/
const SCROLL_LENGTH = "320svh";

/* Suavidade do acompanhamento da rolagem (0.05 = bem suave, 1 = seco) */
const SMOOTHING = 0.12;

/*
  Linha do tempo da animação, em progresso de 0 a 1.
  Etapa 1 (0 – 0.28): nome e frase (as flores ficam fixas).
  Etapa 2 (0.55 – 0.95): contato, ícones e atalhos.
*/
const T = {
  name: [0.04, 0.2],
  tagline: [0.12, 0.28],

  email: [0.55, 0.7],
  icons: [0.64, 0.8], // cada ícone é deslocado um pouco
  linksTitle: [0.58, 0.72],
  links: [0.66, 0.82], // cada link é deslocado um pouco
} as const;

/* ------------------------------------------------------------------ */
/* Hook: progresso (0–1) da rolagem dentro do footer                   */
/* Escreve direto na variável CSS --p, sem re-renderizar o React.      */
/* ------------------------------------------------------------------ */
function useScrollProgress<T extends HTMLElement>(reduced: boolean) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      el.style.setProperty("--p", "1");
      return;
    }

    let raf = 0;
    let target = 0;
    let current = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const { top } = el.getBoundingClientRect();
      // começa quando o footer está pela metade na tela e termina
      // quando o fim dele encosta no fim da janela
      const range = el.offsetHeight - vh * 0.5;
      const p = (vh * 0.5 - top) / range;
      target = Math.min(1, Math.max(0, p));
    };

    const tick = () => {
      current += (target - current) * SMOOTHING;
      if (Math.abs(target - current) < 0.0005) current = target;
      el.style.setProperty("--p", current.toFixed(4));
      raf = current !== target ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    current = target; // se recarregar no meio da página, já começa no ponto certo
    el.style.setProperty("--p", current.toFixed(4));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return ref;
}

/* Respeita "reduzir movimento" do sistema */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* ------------------------------------------------------------------ */
/* Scrub: opacidade e posição ligadas ao progresso da rolagem          */
/* ------------------------------------------------------------------ */
type ScrubProps = {
  range: readonly [number, number];
  offset?: number; // desloca a janela de tempo (para efeito em cascata)
  from?: "up" | "right";
  className?: string;
  children: ReactNode;
};

function Scrub({
  range,
  offset = 0,
  from = "up",
  className = "",
  children,
}: ScrubProps) {
  const start = range[0] + offset;
  const end = range[1] + offset;

  const style = {
    "--t": `clamp(0, calc((var(--p, 0) - ${start}) / ${end - start}), 1)`,
    opacity: "var(--t)",
    transform:
      from === "up"
        ? "translate3d(0, calc((1 - var(--t)) * 24px), 0)"
        : "translate3d(calc((1 - var(--t)) * 64px), 0, 0) scale(calc(0.94 + 0.06 * var(--t)))",
    willChange: "opacity, transform",
  } as CSSProperties;

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ícones (SVG inline, sem dependências)                               */
/* ------------------------------------------------------------------ */
const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const MailIcon = () => (
  <svg {...iconProps} className="h-6 w-6">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LinkedinIcon = () => (
  <svg {...iconProps} className="h-7 w-7">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg {...iconProps} className="h-7 w-7">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ResumeIcon = () => (
  <svg {...iconProps} className="h-7 w-7">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

const socials = [
  { label: "LinkedIn", href: LINKEDIN_URL, icon: <LinkedinIcon /> },
  { label: "GitHub", href: GITHUB_URL, icon: <GithubIcon /> },
  { label: "Currículo (PDF)", href: CURRICULO_URL, icon: <ResumeIcon /> },
];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export default function Footer() {
  const reduced = usePrefersReducedMotion();
  const ref = useScrollProgress<HTMLElement>(reduced);

  return (
    <footer
      ref={ref}
      id="contact"
      // A seção é alta; o conteúdo fica "grudado" (sticky) na tela
      // enquanto a rolagem controla a animação.
      className="relative bg-[#111] text-white"
      style={reduced ? { minHeight: "100svh" } : { height: SCROLL_LENGTH }}
    >
      <div
        className={`flex h-[100svh] items-center overflow-hidden ${
          reduced ? "" : "sticky top-0"
        }`}
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-8 py-10 md:grid-cols-[1fr_0.7fr_1.6fr] md:gap-8 md:px-14 md:py-20">
          {/* ---------- Coluna 1: nome, frase (etapa 1) + contato (etapa 2) ---------- */}
          <div>
            <Scrub range={T.name}>
              <h2 className="font-['Outfit',sans-serif] text-4xl font-bold tracking-tight">
                Letícia Furtado
              </h2>
            </Scrub>

            <Scrub range={T.tagline}>
              <p className="mt-5 max-w-xs font-['Outfit',sans-serif] text-2xl font-light italic leading-snug text-white/90">
                Unindo criatividade, lógica e tecnologia para resolver
                problemas.
              </p>
            </Scrub>

            <Scrub range={T.email} className="mt-10 md:mt-12">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-5 text-xl text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <MailIcon />
                <span className="underline-offset-4 group-hover:underline">
                  {EMAIL}
                </span>
              </a>
            </Scrub>

            <ul className="mt-6 flex items-center gap-5 md:mt-7">
              {socials.map((item, i) => (
                <li key={item.label}>
                  <Scrub range={T.icons} offset={i * 0.04}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      title={item.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-white/80 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                      {item.icon}
                    </a>
                  </Scrub>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Coluna 2: atalhos (etapa 2) ---------- */}
          <nav aria-label="Atalhos do rodapé">
            <Scrub range={T.linksTitle}>
              <h3 className="font-['Outfit',sans-serif] text-2xl font-light">
                Quick Links
              </h3>
              <span className="mt-3 block h-[3px] w-24 bg-white" />
            </Scrub>

            <ul className="mt-6 space-y-1">
              {QUICK_LINKS.map((link, i) => (
                <li key={link.label}>
                  <Scrub range={T.links} offset={i * 0.03}>
                    <a
                      href={link.href}
                      className="inline-block font-['Outfit',sans-serif] text-xl font-light text-white/90 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                      {link.label}
                    </a>
                  </Scrub>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---------- Coluna 3: flores (fixas, sem animação) ---------- */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/lirios.png"
              alt="Ilustração de lírios em preto e branco"
              className="max-h-[40svh] w-full select-none object-contain md:-mr-14 md:max-h-[85svh] md:w-[125%] md:max-w-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

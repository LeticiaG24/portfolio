import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  DADOS — edite aqui                                                 */
/* ------------------------------------------------------------------ */

// Logos vindas do Devicon (versão fixa). Nenhuma instalação necessária.
const ICON = (pasta: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${pasta}/${pasta}-original.svg`;

type Tech = {
  nome: string;
  icone: string;
  /** logos pretas (GitHub, Vercel) ficam brancas para aparecer no fundo escuro */
  claro?: boolean;
};

type Categoria = {
  titulo: string;
  descricao: string;
  techs: Tech[];
};

const CATEGORIAS: Categoria[] = [
  {
    titulo: "Linguagens",
    descricao: "Base para lógica, estrutura e estilo de tudo o que eu construo.",
    techs: [
      { nome: "Python", icone: ICON("python") },
      { nome: "Java", icone: ICON("java") },
      { nome: "JavaScript", icone: ICON("javascript") },
      { nome: "TypeScript", icone: ICON("typescript") },
      { nome: "HTML", icone: ICON("html5") },
      { nome: "CSS", icone: ICON("css3") },
    ],
  },
  {
    titulo: "Frontend e design",
    descricao: "Interfaces prototipadas no Figma e construídas com componentes.",
    techs: [
      { nome: "React", icone: ICON("react") },
      { nome: "Figma", icone: ICON("figma") },
    ],
  },
  {
    titulo: "Backend",
    descricao: "Servidores, APIs e gerenciamento de dependências.",
    techs: [
      { nome: "Node.js", icone: ICON("nodejs") },
      { nome: "Maven", icone: ICON("maven") },
    ],
  },
  {
    titulo: "Banco de dados",
    descricao: "Modelagem e armazenamento de dados relacionais.",
    techs: [
      { nome: "MySQL", icone: ICON("mysql") },
      { nome: "PostgreSQL", icone: ICON("postgresql") },
    ],
  },
  {
    titulo: "Ferramentas e deploy",
    descricao: "Versionamento, ambientes padronizados e publicação.",
    techs: [
      { nome: "Git", icone: ICON("git") },
      { nome: "GitHub", icone: ICON("github"), claro: true },
      { nome: "Docker", icone: ICON("docker") },
      { nome: "Vercel", icone: ICON("vercel"), claro: true },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENTE                                                         */
/* ------------------------------------------------------------------ */

export default function Tecnologias() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="titulo-tecnologias"
      className="bg-[#111] px-6 py-20 text-white md:px-14 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="titulo-tecnologias"
          className="font-['Instrument_Serif',serif] text-6xl uppercase leading-none tracking-wide md:text-8xl"
        >
          Tecnologias
        </h2>

        <div className="mt-8 border-t-[3px] border-dashed border-white/40">
          {CATEGORIAS.map((cat) => (
            <LinhaCategoria key={cat.titulo} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  LINHA DE CATEGORIA — surge quando entra na tela                    */
/* ------------------------------------------------------------------ */

function useAparecer<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Navegadores sem IntersectionObserver: mostra tudo direto
    if (typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= 0.25) {
          setVisivel(true); // entrou na tela → anima
        } else if (!entrada.isIntersecting) {
          setVisivel(false); // saiu totalmente → reseta para animar de novo
        }
      },
      // dois limiares: 0 detecta a saída completa, 0.25 dispara a entrada
      { threshold: [0, 0.25], rootMargin: "0px 0px -8% 0px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visivel };
}

function LinhaCategoria({ cat }: { cat: Categoria }) {
  const { ref, visivel } = useAparecer<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-6 border-b-[3px] border-dashed border-white/40 py-9 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-10 md:py-10"
    >
      {/* Nome e descrição da categoria */}
      <div
        className="transition-[opacity,transform] duration-[900ms] ease-out motion-reduce:transition-none md:pl-8"
        style={{
          opacity: visivel ? 1 : 0,
          transform: visivel ? "translateY(0)" : "translateY(28px)",
        }}
      >
        <h3 className="font-['Outfit',sans-serif] font-medium text-3xl leading-tight tracking-wide md:text-4xl">
          {cat.titulo}
        </h3>
        <p className="mt-2 max-w-xs font-['Outfit',sans-serif] text-base leading-snug text-white/55 md:text-lg">
          {cat.descricao}
        </p>
      </div>

      {/* Tags, alinhadas à direita, entrando uma após a outra */}
      <ul className="flex flex-wrap justify-start gap-2.5 md:justify-end md:gap-3">
        {cat.techs.map((tech, i) => (
          <TagTech key={tech.nome} tech={tech} visivel={visivel} atraso={250 + i * 90} />
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TAG                                                                */
/* ------------------------------------------------------------------ */

function TagTech({
  tech,
  visivel,
  atraso,
}: {
  tech: Tech;
  visivel: boolean;
  atraso: number;
}) {
  // Se a logo não carregar (offline, CDN fora do ar), a tag continua legível
  const [falhou, setFalhou] = useState(false);

  return (
    <li
      className="flex items-center gap-2.5 rounded-full border-[1.5px] border-white py-1.5 pl-3 pr-4 font-['Outfit',sans-serif] text-base transition-[opacity,transform,background-color] duration-700 ease-out hover:bg-white/10 motion-reduce:transition-none md:text-[1.05rem]"
      style={{
        opacity: visivel ? 1 : 0,
        transform: visivel ? "translateY(0)" : "translateY(16px)",
        transitionDelay: visivel ? `${atraso}ms` : "0ms",
      }}
    >
      {!falhou && (
        <img
          src={tech.icone}
          alt=""
          aria-hidden="true"
          width={22}
          height={22}
          loading="lazy"
          onError={() => setFalhou(true)}
          className={`h-[22px] w-[22px] shrink-0 object-contain ${
            tech.claro ? "brightness-0 invert" : ""
          }`}
        />
      )}
      <span>{tech.nome}</span>
    </li>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  CONTEÚDO — edite aqui                                              */
/* ------------------------------------------------------------------ */

type Item = { titulo?: string; texto: string };
type Aba = { id: string; rotulo: string; itens: Item[] };

const ABAS: Aba[] = [
  {
    id: "idiomas",
    rotulo: "Idiomas",
    itens: [
      { titulo: "Português", texto: "nativo." },
      { titulo: "Inglês", texto: "B2 (Upper-Intermediate). Certificado pela TOEIC (score 885)." },
    ],
  },
  {
    id: "habilidades",
    rotulo: "Habilidades",
    itens: [
      {
        titulo: "Atenção aos detalhes:",
        texto: "identificação de inconsistências, falhas de lógica e requisitos esquecidos.",
      },
      {
        titulo: "Pensamento centrado no usuário:",
        texto: "planejamento de experiências intuitivas e funcionais.",
      },
      {
        titulo: "Criatividade e resolução de problemas:",
        texto: "idealização de funcionalidades que atendam às necessidades dos clientes.",
      },
      {
        titulo: "Comunicação:",
        texto: "capacidade de traduzir necessidades e informações complexas em orientações claras.",
      },
      {
        titulo: "Trabalho em equipe:",
        texto: "colaboração, alinhamento de ideias e contribuição ativa para a qualidade dos projetos.",
      },
      {
        titulo: "Aprendizado e adaptabilidade:",
        texto: "facilidade para pesquisar, compreender novos assuntos e aplicá-los na prática.",
      },
    ],
  },
  {
    id: "experiencia",
    rotulo: "Experiência",
    itens: [
      {
        titulo: "DM Insight",
        texto: "",
      },
    ]
  },
  {
    id: "formacao",
    rotulo: "Formação acadêmica",
    itens: [
      {
        titulo: "Análise e Desenvolvimento de Sistemas:",
        texto: "Fatec SJC (2025-2027).",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENTE                                                         */
/* ------------------------------------------------------------------ */

const TOTAL = ABAS.length;

export default function SobreMim() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [ativa, setAtiva] = useState(0);
  const [progresso, setProgresso] = useState(0); // 0 → 1, para a linha vertical

  // Lê a posição do scroll e descobre qual aba está ativa
  useEffect(() => {
    let raf = 0;

    const atualizar = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const distanciaTotal = rect.height - window.innerHeight;
      if (distanciaTotal <= 0) return;

      const p = Math.min(Math.max(-rect.top / distanciaTotal, 0), 1);
      setProgresso(p);
      setAtiva(Math.min(Math.floor(p * TOTAL), TOTAL - 1));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(atualizar);
    };

    atualizar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Clicar em uma aba rola até o trecho correspondente
  const irPara = useCallback((indice: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const topo = el.getBoundingClientRect().top + window.scrollY;
    const distanciaTotal = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: topo + ((indice + 0.5) / TOTAL) * distanciaTotal,
      behavior: "smooth",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre-mim"
      aria-label="Sobre mim"
      // 100vh por aba: é isso que cria o "tempo de scroll" de cada conteúdo
      style={{ height: `${TOTAL * 100}vh` }}
      className="relative bg-[#111] text-white"
    >
      {/* Palco fixo: nada aqui se move com o scroll da página */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)] md:gap-14 md:px-10">
          {/* ───────────── LADO ESQUERDO (fixo) ───────────── */}
          <div className="font-['Outfit',sans-serif]">
            <Contador valor={ativa} />

            <h2 className="mt-6 text-5xl font-medium uppercase leading-none tracking-tight md:text-7xl">
              Sobre mim
            </h2>

            <nav aria-label="Seções de Sobre mim" className="mt-10">
              <ul className="space-y-1.5">
                {ABAS.map((aba, i) => (
                  <li key={aba.id}>
                    <button
                      type="button"
                      onClick={() => irPara(i)}
                      aria-current={i === ativa ? "true" : undefined}
                      className={[
                        "text-left text-xl transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none md:text-2xl",
                        i === ativa
                          ? "text-white"
                          : "text-white/35 hover:text-white/70",
                      ].join(" ")}
                    >
                      {aba.rotulo}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ───────────── LINHA VERTICAL ───────────── */}
          <div
            aria-hidden="true"
            className="relative mx-auto hidden h-[55vh] w-1 md:block"
          >
            {/* trilho */}
            <div className="absolute inset-0 rounded-full bg-white/25" />
            {/* preenchimento que acompanha o scroll */}
            <div
              className="absolute left-0 top-0 w-full origin-top rounded-full bg-white"
              style={{ height: `${progresso * 100}%` }}
            />
            {/* bolinhas das pontas */}
            <span className="absolute -left-[7px] -top-2 h-[18px] w-[18px] rounded-full border-[4px] border-white bg-[#111]" />
            <span className="absolute -bottom-2 -left-[7px] h-[18px] w-[18px] rounded-full border-[4px] border-white bg-[#111]" />
          </div>

          {/* ───────────── LADO DIREITO (transiciona) ───────────── */}
          {/* Todos os painéis ocupam a mesma célula do grid → a altura é a do maior */}
          <div className="grid" aria-live="polite">
            {ABAS.map((aba, i) => (
              <Painel key={aba.id} aba={aba} estado={i === ativa ? "ativo" : i < ativa ? "antes" : "depois"} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  NÚMERO "(0X)" — rola como um odômetro para cima/baixo             */
/* ------------------------------------------------------------------ */

function Contador({ valor }: { valor: number }) {
  return (
    <div
      className="h-[1.1em] overflow-hidden text-5xl font-medium leading-[1.1] md:text-6xl"
      aria-label={`Seção ${valor + 1} de ${TOTAL}`}
      role="img"
    >
      <div
        className="transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${valor * 1.1}em)` }}
      >
        {ABAS.map((_, i) => (
          <div key={i} className="h-[1.1em]" aria-hidden="true">
            ({String(i + 1).padStart(2, "0")})
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PAINEL DE TEXTO                                                    */
/* ------------------------------------------------------------------ */

function Painel({
  aba,
  estado,
}: {
  aba: Aba;
  estado: "antes" | "ativo" | "depois";
}) {
  const ativo = estado === "ativo";
  // quem já passou sai para cima; quem ainda vai entrar espera embaixo
  const deslocamento = estado === "antes" ? "-2.5rem" : estado === "depois" ? "2.5rem" : "0rem";

  return (
    <ul
      aria-hidden={!ativo}
      style={{ gridArea: "1 / 1" }}
      className={[
        "self-center list-disc space-y-1 pl-5 text-lg leading-relaxed marker:text-white md:text-[1.35rem]",
        "font-['Open_Sans',sans-serif]",
        ativo ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
    >
      {aba.itens.map((item, i) => (
        <li
          key={i}
          className="transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none"
          style={{
            opacity: ativo ? 1 : 0,
            transform: `translateY(${deslocamento})`,
            // entrada em cascata; a saída é imediata para não sobrepor o texto novo
            transitionDelay: ativo ? `${150 + i * 90}ms` : "0ms",
          }}
        >
          {item.titulo && <strong className="font-bold">{item.titulo} </strong>}
          {item.texto}
        </li>
      ))}
    </ul>
  );
}

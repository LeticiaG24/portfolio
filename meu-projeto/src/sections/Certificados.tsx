import { useCallback, useEffect, useRef, useState } from "react";

type Certificado = {
  id: number;
  nome: string;
  instituicao: string;
  descricao: string;
  /** Caminho da imagem do certificado, ex.: "/certificados/python.png" (pasta public/) */
  imagem?: string;
};

// Troque pelos seus certificados reais.
const certificados: Certificado[] = [
  {
    id: 1,
    nome: "Fundamentos de Segurança Cibernética",
    instituicao: "CISCO",
    descricao: "Introdução aos princípios de segurança da informação, identificação de ameaças, proteção de redes e dispositivos e estratégias para prevenção de ataques.",
    imagem: "/certificados/ciberseguranca-cisco.png"
  },
  {
    id: 2,
    nome: "Intro to SQL",
    instituicao: "Kaggle",
    descricao: "Fundamentos de SQL para consulta e análise de dados, abordando filtros, agrupamentos, ordenação, subconsultas e junções entre tabelas utilizando Google BigQuery.",
    imagem: "/certificados/intro-to-sql.png"
  },
  {
    id: 3,
    nome: "Imersão Dev Agentes de IA Google",
    instituicao: "Alura",
    descricao: "Desenvolvimento prático de agentes de inteligência artificial, explorando Google Gemini, engenharia de prompts, RAG e LangGraph.",
    imagem: "/certificados/alura-ia.png"
  },
  {
    id: 4,
    nome: "Modelagem de Banco de Dados",
    instituicao: "Fundação Bradesco",
    descricao: "Estudo dos fundamentos de bancos de dados relacionais, incluindo modelagem de entidades e relacionamentos e integridade dos dados.",
    imagem: "/certificados/modelagem-bd.png"
  }
];

// Largura base do card (w-64 = 16rem) + espaçamento (gap-4 = 1rem), em px.
const LARGURA_CARD = 276;
const ESPACO = 16;

function Seta({ direcao }: { direcao: "esquerda" | "direita" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-8 w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direcao === "esquerda" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} />
    </svg>
  );
}

/** Janela (modal) com o certificado em tamanho grande. */
function JanelaCertificado({
  certificado,
  aoFechar,
}: {
  certificado: Certificado;
  aoFechar: () => void;
}) {
  const botaoFecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const focoAnterior = document.activeElement as HTMLElement | null;
    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden"; // trava a rolagem da página
    botaoFecharRef.current?.focus();

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") aoFechar();
    };
    window.addEventListener("keydown", aoTeclar);

    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
      focoAnterior?.focus(); // devolve o foco ao card
    };
  }, [aoFechar]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificado: ${certificado.nome}`}
      onClick={aoFechar}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full w-full max-w-5xl flex-col gap-4 border border-white/10 bg-gradient-to-b from-black via-neutral-900 to-neutral-700 p-5 sm:p-6"
      >
        <button
          ref={botaoFecharRef}
          type="button"
          onClick={aoFechar}
          aria-label="Fechar certificado"
          className="absolute right-3 top-3 rounded p-1 text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="pr-10">
          <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{certificado.nome}</h3>
          <p className="text-lg font-light text-white/85">{certificado.instituicao}</p>
        </div>

        {certificado.imagem ? (
          <img
            src={certificado.imagem}
            alt={`Certificado: ${certificado.nome} — ${certificado.instituicao}`}
            className="min-h-0 w-full flex-1 bg-black/50 object-contain"
            style={{ maxHeight: "70vh" }}
          />
        ) : (
          <div className="flex h-72 w-full items-center justify-center bg-black/50 text-white/70">
            Imagem do certificado
          </div>
        )}
      </div>
    </div>
  );
}

export default function Certificados() {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const [selecionado, setSelecionado] = useState<Certificado | null>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(false);
  const [paginas, setPaginas] = useState(1);
  const [paginaAtual, setPaginaAtual] = useState(0);

  const fechar = useCallback(() => setSelecionado(null), []);

  const atualizar = useCallback(() => {
    const el = trilhoRef.current;
    if (!el) return;

    const maximo = el.scrollWidth - el.clientWidth;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft < maximo - 4);

    const porTela = Math.max(1, Math.floor((el.clientWidth + ESPACO) / (LARGURA_CARD + ESPACO)));
    const total = Math.max(1, Math.ceil(certificados.length / porTela));
    setPaginas(total);
    setPaginaAtual(maximo <= 0 ? 0 : Math.round((el.scrollLeft / maximo) * (total - 1)));
  }, []);

  useEffect(() => {
    atualizar();
    const el = trilhoRef.current;
    if (!el) return;
    const observador = new ResizeObserver(atualizar);
    observador.observe(el);
    return () => observador.disconnect();
  }, [atualizar]);

  const rolar = (sentido: 1 | -1) => {
    const el = trilhoRef.current;
    if (!el) return;
    el.scrollBy({ left: sentido * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const manterVisivel = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    window.setTimeout(() => {
      card.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      atualizar();
    }, 520);
  };

  return (
    <section
      id="certificados"
      className="bg-[#111] px-6 py-16 font-['Outfit',sans-serif] text-white sm:px-12"
    >
      <h2 className="mb-10 text-5xl font-bold uppercase tracking-tight sm:text-6xl">
        Certificados
      </h2>

      <div
        ref={trilhoRef}
        onScroll={atualizar}
        className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {certificados.map((c) => (
          <div
            key={c.id}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`Abrir certificado: ${c.nome}`}
            onClick={() => setSelecionado(c)}
            onMouseEnter={manterVisivel}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelecionado(c);
              }
            }}
            className="group relative flex h-[28rem] w-64 shrink-0 cursor-pointer snap-start flex-col overflow-hidden border border-white/10 bg-gradient-to-b from-black via-neutral-900 to-neutral-600 p-5 outline-none transition-[width] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-white sm:hover:w-[26rem] sm:focus-visible:w-[26rem]"
          >
            <h3 className="text-3xl font-bold leading-tight">{c.nome}</h3>

            {/* Instituição que aparece logo abaixo do título ao ativar o hover/focus */}
            <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:my-1 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:my-1 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
              <div className="overflow-hidden">
                <p className="text-xl font-light text-white/85">{c.instituicao}</p>
              </div>
            </div>

            {/* Instituição padrão posicionada embaixo no card quando NÃO está em hover */}
            <p className="mt-auto text-xl font-light text-white/85 group-hover:hidden group-focus-visible:hidden">
              {c.instituicao}
            </p>

            {/* Prévia da imagem e descrição: aparece ao passar o mouse / focar */}
            <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin] duration-500 ease-out group-hover:my-4 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:my-4 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
              <div className="overflow-hidden flex flex-col gap-3">
                {c.imagem ? (
                  <img
                    src={c.imagem}
                    alt=""
                    loading="lazy"
                    className="h-40 w-full bg-black/50 object-contain"
                  />
                ) : (
                  <div className="flex h-40 w-full items-center justify-center bg-black/50 text-sm text-white/70">
                    Imagem do certificado
                  </div>
                )}
                <p className="mt-auto text-xl font-light leading-snug text-white/85">
                  {c.descricao}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navegação: setas somem quando não há mais certificados para aquele lado */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => rolar(-1)}
          aria-label="Certificados anteriores"
          aria-hidden={!podeVoltar}
          tabIndex={podeVoltar ? 0 : -1}
          className={`rounded p-1 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
            podeVoltar ? "opacity-100" : "pointer-events-none invisible opacity-0"
          }`}
        >
          <Seta direcao="esquerda" />
        </button>

        {paginas > 1 && (
          <div className="flex items-center gap-3" aria-hidden="true">
            {Array.from({ length: paginas }).map((_, i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-full transition-opacity ${
                  i === paginaAtual ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => rolar(1)}
          aria-label="Próximos certificados"
          aria-hidden={!podeAvancar}
          tabIndex={podeAvancar ? 0 : -1}
          className={`rounded p-1 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
            podeAvancar ? "opacity-100" : "pointer-events-none invisible opacity-0"
          }`}
        >
          <Seta direcao="direita" />
        </button>
      </div>

      {selecionado && <JanelaCertificado certificado={selecionado} aoFechar={fechar} />}
    </section>
  );
}
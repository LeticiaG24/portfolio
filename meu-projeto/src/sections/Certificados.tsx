"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/* ----------------------------- dados ----------------------------- */

type Certificado = {
  id: number;
  curso: string;
  instituicao: string;
  descricao: string;
  imagem: string; // ex.: /certificados/python.png
};

const certificados: Certificado[] = [
  {
    id: 1,
    curso: "Fundamentos de Segurança Cibernética",
    instituicao: "CISCO",
    descricao: "Introdução aos princípios de segurança da informação, identificação de ameaças, proteção de redes e dispositivos e estratégias para prevenção de ataques.",
    imagem: "/certificados/ciberseguranca-cisco.png"
  },
  {
    id: 2,
    curso: "Intro to SQL",
    instituicao: "Kaggle",
    descricao: "Fundamentos de SQL para consulta e análise de dados, abordando filtros, agrupamentos, ordenação, subconsultas e junções entre tabelas utilizando Google BigQuery.",
    imagem: "/certificados/intro-to-sql.png"
  },
  {
    id: 3,
    curso: "Imersão Dev Agentes de IA Google",
    instituicao: "Alura",
    descricao: "Desenvolvimento prático de agentes de inteligência artificial, explorando Google Gemini, engenharia de prompts, RAG e LangGraph.",
    imagem: "/certificados/alura-ia.png"
  },
  {
    id: 4,
    curso: "Modelagem de Banco de Dados",
    instituicao: "Fundação Bradesco",
    descricao: "Estudo dos fundamentos de bancos de dados relacionais, incluindo modelagem de entidades e relacionamentos e integridade dos dados.",
    imagem: "/certificados/modelagem-bd.png"
  }
];

const COLUNAS = 2;
const BG = "bg-[#111111]";

/* ----------------------------- ícones ----------------------------- */

function ShieldCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3 4.5 6v5.5c0 4.5 3.1 8.2 7.5 9.5 4.4-1.3 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.4 2.4 4.2-4.6" />
    </svg>
  );
}

function ArrowCircleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" />
      <path d="M14 26 26 14M16.5 14H26v9.5" />
    </svg>
  );
}

/* Cruzinha nas junções da grade */
function GridCrosshair({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 13 13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={`pointer-events-none absolute z-30 size-3 -translate-x-1/2 -translate-y-1/2 text-neutral-600 ${className}`}
    >
      <path d="M6.5 1.5v10M1.5 6.5h10" strokeLinecap="round" />
    </svg>
  );
}

/* ----------------------------- card ----------------------------- */

function CertificadoCard({
  cert,
  idx,
  total,
  reduceMotion,
  onOpen,
}: {
  cert: Certificado;
  idx: number;
  total: number;
  reduceMotion: boolean | null;
  onOpen: () => void;
}) {
  const col = idx % COLUNAS;
  const row = Math.floor(idx / COLUNAS);
  const lastRow = Math.floor((total - 1) / COLUNAS);
  const isLastCol = col === COLUNAS - 1;
  const isBottomRow = row === lastRow;
  const isLastItem = idx === total - 1;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: MouseEvent<HTMLButtonElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlightCinza = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(255, 228, 209, 0.08), transparent 80%)`;
  const spotlightBranco = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 75%)`;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      aria-haspopup="dialog"
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: reduceMotion ? 0 : 0.05 * idx,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={`group relative flex min-h-[230px] flex-col justify-between border-t border-neutral-800/90 p-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70 sm:p-10 ${
        !isLastCol ? "md:border-r" : ""
      }`}
    >
      {/* brilho que acompanha o mouse */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          aria-hidden="true"
          className="absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightCinza }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBranco }}
        />
      </div>

      {/* cruzes nas junções */}
      <GridCrosshair className="left-0 top-0" />
      {isLastCol && (
        <GridCrosshair className="left-full top-0 hidden md:block" />
      )}
      {isBottomRow && (
        <GridCrosshair
          className={`left-0 top-full ${isLastItem ? "" : "hidden md:block"}`}
        />
      )}
      {isBottomRow && isLastCol && (
        <GridCrosshair className="left-full top-full hidden md:block" />
      )}

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <ShieldCheckIcon className="size-8 shrink-0 text-neutral-200 transition-colors duration-200" />
          <h3 className="text-xl font-medium tracking-tight text-neutral-100 transition-colors duration-200 group-hover:text-white sm:text-2xl">
            {cert.curso}
          </h3>
        </div>
        <p className="mt-2 text-lg text-neutral-500 sm:text-xl">
          {cert.instituicao}
        </p>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-neutral-400 transition-colors duration-200 group-hover:text-neutral-300 sm:text-base">
          {cert.descricao}
        </p>
      </div>

      <span className="relative z-10 mt-8 flex items-center justify-end gap-3 text-lg text-neutral-100 sm:text-xl">
        Ver certificado
        <ArrowCircleIcon className="size-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </motion.button>
  );
}

/* ----------------------------- modal ----------------------------- */

function CertificadoModal({
  certificado,
  onClose,
}: {
  certificado: Certificado;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowAnterior;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificado: ${certificado.curso}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-10"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="relative flex max-h-full w-full max-w-5xl flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 text-white">
          <div>
            <h3 className="text-xl font-medium md:text-2xl">
              {certificado.curso}
            </h3>
            <p className="text-sm text-neutral-400 md:text-base">
              {certificado.instituicao}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar certificado"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 overflow-auto border border-neutral-800 bg-[#111111]">
          <img
            src={certificado.imagem}
            alt={`Certificado do curso ${certificado.curso}, ${certificado.instituicao}`}
            className="mx-auto block h-auto max-h-[75vh] w-auto max-w-full object-contain"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ----------------------------- seção ----------------------------- */

export default function Certificados() {
  const [selecionado, setSelecionado] = useState<Certificado | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="certificados"
      aria-labelledby="certificados-titulo"
      className={`relative w-full overflow-hidden border-y border-neutral-800/90 ${BG} px-4 font-['Outfit'] text-white sm:px-6 lg:px-8`}
    >
      <div className="relative mx-auto max-w-6xl border-x border-neutral-800/90">
        <GridCrosshair className="left-0 top-0" />
        <GridCrosshair className="left-full top-0" />

        <div className="px-8 pb-12 pt-20 sm:px-10 md:pt-28">
          <h2
            id="certificados-titulo"
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            Certificados
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 md:grid-cols-2">
          {certificados.map((cert, idx) => (
            <CertificadoCard
              key={cert.id}
              cert={cert}
              idx={idx}
              total={certificados.length}
              reduceMotion={reduceMotion}
              onOpen={() => setSelecionado(cert)}
            />
          ))}
        </div>
      </div>

      {selecionado && (
        <CertificadoModal
          certificado={selecionado}
          onClose={() => setSelecionado(null)}
        />
      )}
    </section>
  );
}

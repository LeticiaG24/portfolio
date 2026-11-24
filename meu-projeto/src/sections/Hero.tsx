import { useEffect, useRef } from "react";
import leftHand from "../assets/left-hand.png";
import rightHand from "../assets/right-hand.png";

/**
 * Fontes (adicione no <head> do index.html):
 * <link rel="preconnect" href="https://fonts.googleapis.com" />
 * <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
 * <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Outfit:wght@300;400&display=swap" rel="stylesheet" />
 */

// Quanto cada mão gira (em graus) do começo ao fim da rolagem
const MAX_ROTATION = 18;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null); // recebe a posição do mouse (--mx / --my)
  const topHandRef = useRef<HTMLImageElement>(null); // mão do canto superior direito
  const bottomHandRef = useRef<HTMLImageElement>(null); // mão do canto inferior esquerdo

  // Mãos: giram no próprio eixo conforme o scroll
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let target = 0; // progresso real do scroll (0 a 1)
    let current = 0; // progresso suavizado
    let frame: number | null = null;

    const apply = (p: number): void => {
      const angle = p * MAX_ROTATION;
      // sentido anti-horário nas duas: a de cima fecha os dedos para baixo,
      // a de baixo levanta os dedos
      if (topHandRef.current) {
        topHandRef.current.style.transform = `rotate(${-angle}deg)`;
      }
      if (bottomHandRef.current) {
        bottomHandRef.current.style.transform = `rotate(${-angle}deg)`;
      }
    };

    const tick = (): void => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      apply(current);
      frame = current === target ? null : requestAnimationFrame(tick);
    };

    const onScroll = (): void => {
      const el = sectionRef.current;
      if (!el) return;
      const scrollable = el.offsetHeight - window.innerHeight;
      const scrolled = -el.getBoundingClientRect().top;
      target = Math.min(Math.max(scrolled / scrollable, 0), 1);
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  // Fundo: brilho e grade de pontos seguem o cursor
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const stage = stageRef.current;
    if (!stage) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let frame: number | null = null;

    const tick = (): void => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      stage.style.setProperty("--mx", `${x}px`);
      stage.style.setProperty("--my", `${y}px`);
      const settled =
        Math.abs(targetX - x) < 0.3 && Math.abs(targetY - y) < 0.3;
      frame = settled ? null : requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent): void => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Seção alta: dá "espaço de rolagem" para as mãos girarem
    <section
      ref={sectionRef}
      className="relative h-[200vh] bg-[#0d0d0d] motion-reduce:h-screen"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* Fundo: brilho suave que segue o cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle 380px at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.08), transparent 70%)",
          }}
        />

        {/* Fundo: grade de pontos que só aparece perto do cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1.5px)",
            backgroundSize: "28px 28px",
            WebkitMaskImage:
              "radial-gradient(circle 220px at var(--mx, 50%) var(--my, 50%), black, transparent)",
            maskImage:
              "radial-gradient(circle 220px at var(--mx, 50%) var(--my, 50%), black, transparent)",
          }}
        />

        {/* Mão superior direita: pivô perto da borda cortada (lado do "braço") */}
        <img
          ref={topHandRef}
          src={rightHand}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{ transformOrigin: "88% 50%" }}
          className="pointer-events-none absolute right-[-8%] top-[3%] w-[64vw] max-w-[620px] select-none will-change-transform sm:right-[-2%] sm:top-[2%] sm:w-[40vw]"
        />

        {/* Mão inferior esquerda */}
        <img
          ref={bottomHandRef}
          src={leftHand}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{ transformOrigin: "12% 50%" }}
          className="pointer-events-none absolute bottom-[3%] left-[-8%] w-[70vw] max-w-[700px] select-none will-change-transform sm:bottom-[2%] sm:left-[-2%] sm:w-[40vw]"
        />

        {/* Conteúdo central */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center text-white">
          <p className="font-['Outfit',sans-serif] text-xl font-light tracking-wide sm:text-2xl">
            Full Stack Developer
          </p>

          <h1 className="mt-1 font-['Instrument_Serif',serif] text-[clamp(3.5rem,12vw,9rem)] leading-[0.95] tracking-tight">
            Letícia Furtado
          </h1>

          <p className="mt-6 max-w-md font-['Outfit',sans-serif] text-sm font-light leading-relaxed text-white/90 sm:text-base">
            Estudante de Análise e Desenvolvimento de Sistemas na Fatec e
            escolhi a área de tecnologia pelo meu interesse em resolver
            problemas de lógica e transformar ideias em soluções por meio da
            programação.
          </p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export type Term = { from: number; to: number; name: string };

// No servidor (pré-renderização) o useLayoutEffect só gera aviso; lá vale o layout de rolagem nativa.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Linha do tempo dos presidentes em rolagem horizontal.
 *
 * Telas largas (≥ 1024px): a seção fica fixa na tela e a rolagem vertical da página desliza os mandatos
 * para o lado. Celular, tablet, "reduzir movimento" e o HTML pré-renderizado: uma fileira que o visitante
 * arrasta com o dedo (scroll-snap), sem prender a página.
 */
const PresidentsTimeline = ({ terms }: { terms: Term[] }) => {
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Quanto a fileira precisa andar: largura total dos cards menos a largura visível.
  useIsoLayoutEffect(() => {
    if (!pinned || !trackRef.current) return;
    const track = trackRef.current;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.4 });
  const x = useTransform(smooth, (p) => -p * distance);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  const last = terms.length - 1;
  const cards = terms.map((t, i) => <TermCard key={t.from} t={t} index={i} total={terms.length} current={i === last} />);

  if (!pinned) {
    return (
      <div ref={outerRef} className="mt-10 min-[810px]:mt-14">
        <ol
          aria-label="Presidentes do IEPTB-MT por mandato"
          className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] min-[810px]:scroll-px-16 min-[810px]:gap-6 min-[810px]:px-16 [&::-webkit-scrollbar]:hidden"
        >
          {cards}
        </ol>
        <p className="type-small text-center text-[#2a2d33]/55">Arraste para o lado para ver todos os mandatos →</p>
      </div>
    );
  }

  return (
    // Altura = distância horizontal + uma tela: cada pixel rolado para baixo anda um pixel para o lado.
    <div ref={outerRef} className="relative mt-6" style={{ height: `calc(${distance}px + 100svh)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20">
        {/* Com a seção presa, o título já saiu da tela: este rótulo diz o que está passando. */}
        <p className="mb-6 px-16 type-small !font-medium text-[#2a2d33]/60 min-[1200px]:px-[max(64px,calc((100vw-1180px)/2))]">
          Presidentes do IEPTB-MT · {terms[0].from} a {terms[last].to}
        </p>
        <motion.ol
          ref={trackRef}
          aria-label="Presidentes do IEPTB-MT por mandato"
          style={{ x }}
          className="flex w-max gap-6 px-16 will-change-transform min-[1200px]:px-[max(64px,calc((100vw-1180px)/2))]"
        >
          {cards}
        </motion.ol>
        <div className="mx-16 mt-10 flex items-center gap-4">
          <span className="type-small !font-medium tabular-nums text-[#2a2d33]/60">{terms[0].from}</span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#2a2d33]/10">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-[#0061ff]" style={{ width: bar }} />
          </div>
          <span className="type-small !font-medium tabular-nums text-[#0061ff]">{terms[last].to}</span>
        </div>
      </div>
    </div>
  );
};

const TermCard = ({ t, index, total, current }: { t: Term; index: number; total: number; current: boolean }) => (
  <li
    className={`relative flex h-[340px] w-[78vw] max-w-[340px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[28px] p-6 min-[810px]:h-[400px] min-[810px]:w-[360px] min-[810px]:max-w-none min-[810px]:p-8 min-[1024px]:h-[440px] min-[1024px]:w-[380px] ${
      current ? "bg-[#0061ff] text-white" : "bg-[#f3f6fa] text-[#2a2d33]"
    }`}
  >
    <div className="flex items-center justify-between">
      <span className={`type-small tabular-nums ${current ? "text-white/70" : "text-[#2a2d33]/50"}`}>
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      {current && (
        <span className="inline-flex h-6 items-center rounded-full bg-white px-3 type-eyebrow !font-medium text-[#0061ff]">
          Gestão atual
        </span>
      )}
    </div>

    <div>
      <p
        aria-hidden="true"
        className="text-[88px] font-semibold leading-[0.9] tracking-[-0.03em] tabular-nums min-[810px]:text-[112px]"
        style={current ? undefined : { color: "transparent", WebkitTextStroke: "1.5px #0061ff" }}
      >
        {t.from}
      </p>
      <p className={`type-small mt-2 ${current ? "text-white/80" : "text-[#2a2d33]/60"}`}>
        <span className="sr-only">Mandato de </span>
        {t.from} a {t.to}
      </p>
      <p className={`type-card mt-4 ${current ? "text-white" : "text-black"}`}>{t.name}</p>
    </div>
  </li>
);

export default PresidentsTimeline;

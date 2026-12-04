import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "./motion";

export type Term = { from: number; to: number; name: string };

/**
 * Linha do tempo vertical dos presidentes (mesmo formato do site original: linha no centro e cards
 * alternando de lado; no celular, linha à esquerda). Modernizada: a linha se preenche de azul conforme a
 * rolagem, cada marcador acende quando o card chega ao meio da tela e o mandato atual fica em destaque.
 */
const PresidentsTimeline = ({ terms }: { terms: Term[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const last = terms.length - 1;

  return (
    <div ref={ref} className="relative mt-6 pb-8 pt-[62px] min-[810px]:pt-10">
      {/* trilho cinza + preenchimento azul que acompanha a rolagem */}
      <span className="absolute bottom-0 left-[6px] top-0 w-0.5 rounded-full bg-[#2a2d33]/10 min-[810px]:left-1/2 min-[810px]:-translate-x-1/2" />
      <motion.span
        style={{ scaleY: fill }}
        className="absolute bottom-0 left-[6px] top-0 w-0.5 origin-top rounded-full bg-[#0061ff] min-[810px]:left-1/2 min-[810px]:-translate-x-1/2"
      />

      <ol className="space-y-6 min-[810px]:space-y-8">
        {terms.map((t, i) => {
          const right = i % 2 === 1;
          const current = i === last;
          return (
            <li
              key={t.from}
              className="relative min-[810px]:grid min-[810px]:grid-cols-2 min-[810px]:gap-[88px] min-[810px]:px-5"
            >
              {/* marcador: acende em azul quando o card passa do meio da tela */}
              <motion.span
                initial={{ backgroundColor: "#ffffff", scale: 1 }}
                whileInView={{ backgroundColor: "#0061ff", scale: current ? 1.25 : 1 }}
                viewport={{ margin: "0px 0px -50% 0px" }}
                transition={{ duration: 0.35 }}
                className="absolute left-0 top-1/2 z-10 -mt-[7px] h-3.5 w-3.5 rounded-full border-2 border-[#0061ff] ring-4 ring-white min-[810px]:left-1/2 min-[810px]:-ml-[7px]"
              />
              <Reveal blur y={20} className={`ml-8 min-[810px]:ml-0 ${right ? "min-[810px]:col-start-2" : ""}`}>
                <div
                  className={`rounded-[22px] p-5 transition-all duration-300 min-[810px]:p-7 ${
                    current
                      ? "bg-[#0061ff] text-white shadow-[0_18px_40px_-12px_rgba(0,97,255,0.55)]"
                      : "border border-[#2a2d33]/[0.08] bg-white shadow-[0_6px_24px_-10px_rgba(42,45,51,0.18)] hover:-translate-y-0.5 hover:border-[#0061ff]/30 hover:shadow-[0_14px_34px_-12px_rgba(0,97,255,0.28)]"
                  } ${right ? "" : "min-[810px]:text-right"}`}
                >
                  <div className={`flex items-center gap-3 ${right ? "" : "min-[810px]:flex-row-reverse"}`}>
                    <span
                      aria-hidden="true"
                      className="text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums min-[810px]:text-[56px]"
                      style={current ? undefined : { color: "transparent", WebkitTextStroke: "1.25px #0061ff" }}
                    >
                      {t.from}
                    </span>
                    {current && (
                      <span className="inline-flex h-6 items-center rounded-full bg-white px-3 type-eyebrow !font-medium text-[#0061ff]">
                        Gestão atual
                      </span>
                    )}
                  </div>
                  <p className={`type-small mt-3 !font-medium ${current ? "text-white/80" : "text-[#666]"}`}>
                    {t.from} a {t.to}
                  </p>
                  <p className={`type-card mt-1 ${current ? "text-white" : "text-black"}`}>{t.name}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default PresidentsTimeline;

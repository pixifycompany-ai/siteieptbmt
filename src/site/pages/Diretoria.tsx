import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";
import { SEO } from "../seo";
import SiteLayout from "../components/SiteLayout";
import { Reveal } from "../components/motion";
import { img, srcSet } from "../data";

/** `extra`: segundo cargo exibido no card aberto (variante "Closed 2" do Framer). */
type Member = { name: string; role: string; office: string; extra?: string; photo: string; position?: string };

const DIRETORIA: Member[] = [
  { name: "Wellington Ribeiro Campos", role: "Presidente", office: "Tabelião do 2º Ofício de Itiquira/MT", photo: "Pv3Hm52MF3lS2X5Sp3L5a93Y", position: "50.8% 26%" },
  { name: "Ricardo Fabricio Seganfredo", role: "Vice-Presidente", office: "Tabelião do 2º Ofício de Pontes e Lacerda/MT", photo: "LsFhPszEKRtGgOZsaUhRI8GAeo" },
  { name: "Mauro Pereira da Silva", role: "Secretário-Geral", office: "Tabelião do 2º Ofício de Tangará da Serra/MT", photo: "I6rb8GMBzjULBa2R91LX2pxMvGc" },
  { name: "Marcelo Farias Machado", role: "1º Tesoureiro", office: "Tabelião do 2º Ofício de Jaciara/MT", photo: "gtLtLmNOcE9u6esgHgN0mZv6d8k" },
  { name: "Edivaldo Mauricio Semensato", role: "2º Tesoureiro", office: "Tabelião do 2º Ofício de Tabaporã/MT", extra: "Presidente CNB/MT", photo: "kLPQ2Vzn9NMKSsSjLtKx25Zdp0" },
  { name: "Bianca de Oliveira Borges", role: "1ª Secretária", office: "Tabeliã do 2º Ofício de Colniza/MT", photo: "YxBWy0ZEnVDLnVzZOVzJt2oFY" },
  { name: "Ingrid Gil Sales Barreto", role: "2ª Secretária", office: "Tabeliã do 2º Ofício de Nobres/MT", photo: "aS14Ggj7OTPHcQ9nATHu6gVl3uE" },
];

const CONSELHO: Member[] = [
  { name: "Velenice Dias de Almeida", role: "1º Titular", office: "Tabeliã do 2º Ofício de Primavera do Leste/MT", extra: "Presidente ANOREG/MT", photo: "XBoD8gMZgXAi7IfyqeG2ybpBbvs" },
  { name: "Dirceu da Silva", role: "2º Titular", office: "Tabelião do 2º Ofício de Nova Monte Verde/MT", photo: "AP6pqJAtGDu5fCwPOgrqlncFFfk" },
  { name: "Rubismara Rodrigues Sales", role: "3º Titular", office: "Tabeliã do 2º Ofício de Rosário Oeste/MT", photo: "diretoria-rubismara-sales" },
  { name: "Jaime Secundino Hipólito Neto", role: "1º Suplente", office: "Tabelião do 2º Ofício de Feliz Natal/MT", photo: "diretoria-jaime-hipolito" },
  { name: "Cristina Cruz Bergamaschi", role: "2º Suplente", office: "Tabeliã do 2º Ofício de Canarana/MT", photo: "diretoria-cristina-bergamaschi" },
  { name: "Vanessa Silva Tiago Fujii", role: "3º Suplente", office: "Tabeliã do 2º Ofício de Nortelândia/MT", photo: "abBslLoh1BYJAS8BscQ1JtrPtA" },
];

// Desfoque progressivo na base da foto: 8 camadas de backdrop-blur crescente (igual ao Framer).
const BLUR_LAYERS = [0.0390625, 0.078125, 0.15625, 0.3125, 0.625, 1.25, 2.5, 5];

const ProgressiveBlur = () => (
  <div className="pointer-events-none absolute inset-x-0 top-[10px] h-[274px]">
    {BLUR_LAYERS.map((b, i) => {
      const s = i * 12.5;
      const mask = `linear-gradient(rgba(0,0,0,0) ${s}%, #000 ${s + 12.5}%, #000 ${s + 25}%, rgba(0,0,0,0) ${s + 37.5}%)`;
      return (
        <div
          key={b}
          className="absolute inset-0 rounded-[34px]"
          style={{ backdropFilter: `blur(${b}px)`, WebkitBackdropFilter: `blur(${b}px)`, maskImage: mask, WebkitMaskImage: mask }}
        />
      );
    })}
  </div>
);

/** `priority`: fotos da primeira fileira (acima da dobra) carregam de imediato. */
const MemberCard = ({ m, priority = false }: { m: Member; priority?: boolean }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
      className="flex w-full flex-col gap-[14px] min-[680px]:w-[300px] rounded-[44px_44px_34px_34px] bg-white p-2.5"
    >
      <div className="relative h-[260px] overflow-hidden rounded-[34px] shadow-[0_0.8px_0.8px_-0.5px_rgba(0,0,0,0.08),0_2.4px_2.4px_-1px_rgba(0,0,0,0.08),0_6.4px_6.4px_-1.5px_rgba(0,0,0,0.09),0_20px_20px_-2px_rgba(0,0,0,0.12)]">
        <img
          src={img(m.photo, 640)}
          srcSet={srcSet(m.photo)}
          sizes="(min-width: 680px) 280px, 100vw"
          alt={m.name}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: m.position ?? "50% 50%" }}
        />
        <ProgressiveBlur />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="type-card text-white">{m.name}</h3>
          <p className="type-small text-white/70">{m.role}</p>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="office"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            className="type-small overflow-hidden rounded-2xl bg-[#2a2d33] text-center text-[#eff2f5]"
          >
            <div className="space-y-1 p-3">
              <p>{m.office}</p>
              {m.extra && <p>{m.extra}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? `Recolher informações de ${m.name}` : `Ver cartório de ${m.name}`}
        className="mx-auto flex h-6 w-[180px] items-center justify-center rounded-[14px] text-[#2a2d33] backdrop-blur-[5px]"
      >
        <CaretDown size={24} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </motion.div>
  );
};

/** `page`: título principal da página (h1, estilo hero); os demais são títulos de seção (h2). */
const Header = ({
  badge,
  title,
  delay = 0,
  immediate = false,
  page = false,
}: {
  badge: string;
  title: string;
  delay?: number;
  immediate?: boolean;
  page?: boolean;
}) => (
  <div className="flex flex-col items-center border-b border-[#2a2d33]/10 pb-4">
    <Reveal y={10} delay={delay} immediate={immediate} transition={{ type: "spring", bounce: 0, duration: 0.6 }}>
      <span className="inline-flex h-6 items-center rounded-full bg-[#2a2d33] px-4 type-eyebrow text-[#eff2f5] min-[810px]:h-[26px]">
        {badge}
      </span>
    </Reveal>
    <Reveal y={10} delay={delay + 0.2} immediate={immediate} transition={{ type: "spring", bounce: 0, duration: 0.6 }}>
      {page ? (
        <h1 className="type-hero mt-3 text-center text-[#0061ff]">{title}</h1>
      ) : (
        <h2 className="type-title mt-3 text-center text-[#0061ff]">{title}</h2>
      )}
    </Reveal>
  </div>
);

/**
 * `rows`: quantos cards vão em cada fileira (ex.: [3, 2, 2] deixa os tesoureiros juntos e as secretárias juntas).
 * Sem `rows`, os cards seguem em fileiras de 3. Fileiras incompletas ficam centralizadas.
 */
const Grid = ({
  members,
  rows,
  delay = 0,
  immediate = false,
}: {
  members: Member[];
  rows?: number[];
  delay?: number;
  immediate?: boolean;
}) => {
  const groups: Member[][] = [];
  let start = 0;
  for (const n of rows ?? [members.length]) {
    groups.push(members.slice(start, start + n));
    start += n;
  }
  return (
    <Reveal y={10} delay={delay} immediate={immediate} transition={{ type: "spring", bounce: 0, duration: 0.6 }}>
      <div className="mx-auto mt-8 flex w-full flex-col gap-8 min-[680px]:max-w-[632px] min-[1000px]:max-w-[964px]">
        {groups.map((g, gi) => (
          <div key={gi} className="flex flex-wrap items-start justify-center gap-8">
            {g.map((m) => (
              <MemberCard key={m.name} m={m} priority={immediate && members.indexOf(m) < 3} />
            ))}
          </div>
        ))}
      </div>
    </Reveal>
  );
};

const Diretoria = () => (
  <SiteLayout {...SEO["/diretoria"]}>
    <section className="px-6 pb-16 pt-[53px] min-[810px]:px-[72px] min-[810px]:pt-16 min-[1200px]:pt-[110px]">
      <Header badge="Gestão 2027/2028" title="Diretoria" immediate page />
      {/* Presidência e Secretaria-Geral · tesoureiros · secretárias */}
      <Grid members={DIRETORIA} rows={[3, 2, 2]} delay={0.4} immediate />
      <div className="mt-16">
        <Header badge="Titulares e Suplentes" title="Conselho Fiscal" />
        <Grid members={CONSELHO} delay={0.4} />
      </div>
    </section>
  </SiteLayout>
);

export default Diretoria;

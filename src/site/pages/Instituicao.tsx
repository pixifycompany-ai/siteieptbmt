import type { ReactNode } from "react";
import { Eye, Mountains, Target } from "@phosphor-icons/react";
import { SEO } from "../seo";
import SiteLayout from "../components/SiteLayout";
import { BlurText, Reveal } from "../components/motion";
import PresidentsTimeline, { type Term } from "../components/PresidentsTimeline";

const PHILOSOPHY: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Missão",
    text: "Promover a integração e fortalecimento dos integrantes da especialidade de tabelionato de protesto no Estado de Mato Grosso, defendendo seus interesses, primando pela segurança jurídica e pelo aperfeiçoamento constante de suas normas de serviço.",
    icon: <Target size={24} />,
  },
  {
    title: "Visão",
    text: "Ser referência dentre as seccionais estaduais em promover a qualificação e o aperfeiçoamento dos serviços de protesto de títulos e outros documentos de dívida, bem como a integração dos tabeliães de protesto.",
    icon: <Eye size={24} />,
  },
  {
    title: "Valores",
    text: "Ética, Qualidade no atendimento e Segurança Jurídica.",
    icon: <Mountains size={24} />,
  },
];

// Um item por mandato (como no site original, inclusive os mandatos seguidos de Velenice e de Wellington).
const PRESIDENTS: Term[] = [
  { from: 2005, to: 2007, name: "Paulo Henrique Felipetto Malta" },
  { from: 2008, to: 2010, name: "Juliano Duailibi Baungart" },
  { from: 2011, to: 2012, name: "Velenice Dias de Almeida" },
  { from: 2013, to: 2014, name: "Velenice Dias de Almeida" },
  { from: 2015, to: 2016, name: "Velenice Dias de Almeida" },
  { from: 2017, to: 2018, name: "Velenice Dias de Almeida" },
  { from: 2019, to: 2020, name: "Velenice Dias de Almeida" },
  { from: 2021, to: 2022, name: "Niuara Ribeiro Roberto Borges" },
  { from: 2023, to: 2024, name: "Wellington Ribeiro Campos" },
  { from: 2025, to: 2026, name: "Wellington Ribeiro Campos" },
  { from: 2027, to: 2028, name: "Wellington Ribeiro Campos" },
];

const paragraph = "type-lead text-balance whitespace-pre-wrap text-[#2a2d33]/80";
const strong = "font-normal";

const Instituicao = () => (
  <SiteLayout {...SEO["/instituicao"]} background="#ffffff">
    {/* Sobre Nós */}
    <section className="px-4 pb-[51px] pt-20 min-[810px]:px-16 min-[810px]:pb-20 min-[1200px]:pb-28">
      <div className="border-b border-[#2a2d33]/10">
        <h1 className="type-hero pb-3 text-[#0061ff] min-[810px]:pb-4">
          <BlurText text="Sobre Nós" immediate />
        </h1>
      </div>
      <Reveal immediate delay={0.15} className="mt-5 max-w-[1181px] space-y-5 min-[810px]:mt-8 min-[810px]:space-y-6">
        <p className={paragraph}>
          O Instituto de Estudos de Protesto de Títulos do Brasil Seção Mato Grosso - IEPTB/MT é uma entidade civil, sem
          fins lucrativos, que representa os cartórios de protesto de títulos e documentos de dívida do Estado do Mato
          Grosso.
        </p>
        <p className={paragraph}>
          O <span className={strong}>IEPTB-MT</span> foi criado em 15/09/2005, tendo como incentivador e primeiro
          presidente o tabelião de protesto da Comarca de Lucas do Rio Verde-MT,{" "}
          <span className={strong}>Paulo Henrique Felipetto Malta</span>.
        </p>
        <p className={paragraph}>
          O <span className={strong}>IEPTB-MT</span> tem por finalidade, dentre outros: congregar os tabeliães de
          protesto de Mato Grosso, promovendo a união em defesa de direitos, prerrogativas e interesses legítimos; estudar
          e pesquisar os procedimentos e normas jurídicas referentes ao protesto de títulos e outros documentos de dívida,
          propugnando pelo desenvolvimento, difusão e aperfeiçoamento das técnicas utilizadas.
        </p>
      </Reveal>
    </section>

    {/* Missão, Visão e Valores */}
    <section className="bg-[#0061ff] px-4 pb-11 pt-16 min-[810px]:px-16 min-[810px]:pb-16">
      <div className="space-y-8">
        {PHILOSOPHY.map((item) => (
          <Reveal
            key={item.title}
            className="flex items-center gap-8 border-b border-[#eff2f5]/30 pb-8 min-[810px]:pb-11"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#eff2f5] text-[#eff2f5]">
              {item.icon}
            </span>
            <div className="max-w-[1181px]">
              <h2 className="type-title text-white">{item.title}</h2>
              <p className="type-body mt-2 text-balance text-white/95">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Presidentes — rolagem horizontal (content-visibility desligado: a seção prende a tela ao rolar) */}
    <section className="pb-16 pt-8 min-[810px]:pt-16 min-[1200px]:pb-24 min-[1200px]:pt-[90px]" style={{ contentVisibility: "visible" }}>
      <div className="px-6 min-[810px]:px-16">
        <h2 className="type-title text-balance px-4 text-center text-[#0061ff] min-[810px]:px-0">
          <BlurText text="Presidentes que marcaram nossa história" />
        </h2>
        <Reveal>
          <p className="type-lead mx-auto mt-6 max-w-[980px] text-balance text-center text-[#2a2d33]/80 min-[810px]:mt-8">
            Do início da nossa jornada até os dias atuais, cada presidente do IEPTB-MT contribuiu para consolidar
            <br />o serviço de protesto como pilar essencial da segurança jurídica e da confiança nas relações
            comerciais em Mato Grosso.
          </p>
        </Reveal>
      </div>
      <PresidentsTimeline terms={PRESIDENTS} />
    </section>
  </SiteLayout>
);

export default Instituicao;

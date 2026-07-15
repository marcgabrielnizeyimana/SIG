import { Target, Eye, ShieldCheck, Heart, UserCheck, Sparkles, Layers } from "lucide-react";
import { CORE_VALUES } from "../data";
import { motion } from "motion/react";

interface AboutProps {
  setCurrentPage: (page: string) => void;
}

// Premium animation variants for modern scroll-triggered entries
const sectionVariants = {
  hidden: { opacity: 0.35, filter: "blur(10px)", y: 40 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1], // cinematic ease-out curves
      when: "beforeChildren",
      staggerChildren: 0.12,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

const leftSlideVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
  },
};

const rightSlideVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
  },
};

export function About({ setCurrentPage }: AboutProps) {
  const icons = [ShieldCheck, UserCheck, Target, Heart, Sparkles];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans overflow-x-hidden" id="sig-about-page">
      {/* Visual Header Banner */}
      <section 
        className="relative py-28 px-4 sm:px-6 lg:px-8 text-center bg-cover bg-center text-white" 
        id="about-heading-banner"
        style={{ backgroundImage: "url('/capa-empresa.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/65 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-4 relative z-10"
        >
          <span className="text-xs font-bold text-blue-400 font-mono tracking-widest uppercase block">Sobre a SIG, SA</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Nós Gerimos a Complexidade Operacional Por Si
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Uma abordagem moderna, integrada e confiável para desburocratizar a coordenação de serviços diários em Moçambique.
          </p>
        </motion.div>
      </section>

      {/* Corporate Position / Manifesto */}
      <motion.section
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        id="about-manifesto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <motion.div variants={leftSlideVariants} className="lg:col-span-7 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">Parceiro Estratégico Corporativo</h2>
          <p className="text-sm leading-relaxed text-slate-600 font-light">
            A SIG, SA surgiu em Moçambique com o propósito claro de redefinir o setor de <strong>Gestão Operacional</strong>. Entendemos que pequenas e médias empresas, organizações não-governamentais (ONGs), e profissionais liberais enfrentam gargalos imensos a coordenar múltiplos fornecedores informais de transporte, oficinas, pessoal de limpeza, e prestadores de segurança técnica.
          </p>
          <blockquote className="border-l-4 border-blue-600 pl-4 py-2 my-4 italic text-slate-700 text-sm bg-blue-50/50 rounded-r-lg">
            “Atuamos de forma centralizada. Você não precisa de lidar com cinco interlocutores diferentes e cinco contas avulsas. A SIG assume a responsabilidade, audita e entrega tudo pronto.”
          </blockquote>
          <p className="text-sm leading-relaxed text-slate-600 font-light">
            A nossa metodologia assenta em quatro pilares fundamentais: <strong>Conveniência</strong> de ter um único focal manager; <strong>Organização</strong> através de fluxogramas estruturados; <strong>Transparência</strong> em cotações sem margens ocultas; e <strong>Eficiência</strong> com prazos respeitados com rigor.
          </p>
        </motion.div>

        {/* Brand Card Display */}
        <motion.div
          variants={rightSlideVariants}
          className="lg:col-span-5 bg-slate-900 border border-slate-800 p-8 rounded-2xl relative shadow-xl text-white"
          id="about-pilar-box"
        >
          <div className="absolute top-4 right-4 text-emerald-450/10 text-emerald-400/10 blur-sm">
            <Layers className="w-24 h-24 rotate-12" />
          </div>
          
          <h3 className="text-lg font-bold text-white mb-4 relative z-10 font-display">O Nosso Compromisso Ético</h3>
          <ul className="space-y-4 relative z-10 text-xs sm:text-sm">
            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">1</span>
              <div>
                <strong className="text-white">Isenção Comercial:</strong> Não possuímos acordos de exclusividade enviesados. Procuramos sempre a melhor opção financeira e técnica do mercado para si.
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/20 text-green-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">2</span>
              <div>
                <strong className="text-white">Auditoria Técnica Rigorosa:</strong> Antes de lhe apresentar uma fatura de oficina ou reparadora, os nossos consultores especializados verificam fisicamente o desgaste e a real necessidade dos serviços.
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <span className="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">3</span>
              <div>
                <strong className="text-white">Rede de Fornecimento Internacional:</strong> Interligação expressa com distribuidores industriais e parceiros de excelência fora do país para fornecimento internacional ágil.
              </div>
            </li>
          </ul>
        </motion.div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section
        className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-b border-slate-200"
        id="about-mission-vision"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 font-sans">
          
          {/* Missao */}
          <motion.div variants={leftSlideVariants} className="bg-slate-50 border border-slate-200 p-8 rounded-xl space-y-4 hover:border-blue-400 hover:shadow-sm transition duration-300">
            <div className="bg-blue-50 p-2.5 rounded-lg w-fit text-blue-600">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display text-slate-900">Nossa Missão</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
              {CORE_VALUES.missao}
            </p>
          </motion.div>

          {/* Visao */}
          <motion.div variants={rightSlideVariants} className="bg-slate-50 border border-slate-200 p-8 rounded-xl space-y-4 hover:border-blue-400 hover:shadow-sm transition duration-300">
            <div className="bg-green-50 p-2.5 rounded-lg w-fit text-green-600">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display text-slate-900">Nossa Visão</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
              {CORE_VALUES.visao}
            </p>
          </motion.div>

        </div>
      </motion.section>

      {/* Core Values Section */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        id="about-values"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="text-center space-y-3 mb-12">
          <motion.span variants={childVariants} className="text-xs font-bold text-blue-600 font-mono tracking-widest uppercase">Os Nossos Alicerces</motion.span>
          <motion.h2 variants={childVariants} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display">Os Valores da SIG</motion.h2>
        </div>

        <motion.div variants={childVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="values-grid">
          {CORE_VALUES.valores.map((val, i) => {
            const IconComponent = icons[i % icons.length];
            
            // Alternating entrance for visual layout balance
            let itemVar: any = childVariants;
            if (i === 0) itemVar = leftSlideVariants;
            if (i === 4) itemVar = rightSlideVariants;

            return (
              <motion.div 
                key={i}
                variants={itemVar}
                className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-sm transition duration-305 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="bg-blue-50/55 p-2 rounded-lg w-fit text-blue-600 mb-4">
                    <IconComponent className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-2 font-display">{val.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{val.text}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Bottom CTA for Services - Premium Dark Section before Footer */}
      <motion.section
        className="bg-slate-900 py-16 text-center text-white"
        id="about-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-3xl mx-auto space-y-6 px-4">
          <motion.h3 variants={childVariants} className="text-2xl font-extrabold tracking-tight">Pronto para desburocratizar a sua operação?</motion.h3>
          <motion.p variants={childVariants} className="text-slate-300 text-sm max-w-sm mx-auto font-light leading-relaxed">
            Deixe que a SIG assuma o controlo técnico. Nós gerimos a complexidade técnica e logística por si de ponta-a-ponta.
          </motion.p>
          <motion.div variants={childVariants} className="pt-4 flex justify-center items-center">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-service-selector"))}
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
            >
              SOLICITAR SERVIÇO
            </button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

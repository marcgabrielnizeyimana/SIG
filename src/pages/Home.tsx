import React, { useState, useEffect } from "react";
import { ArrowRight, CheckCircle, ShieldAlert, Layers, Car, Briefcase, Shield, Clock, HelpCircle, PhoneCall, PlusCircle, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeProps {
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

export function Home({ setCurrentPage }: HomeProps) {
  const pillars = [
    {
      id: "auto_concierge",
      icon: Car,
      title: "Care Auto",
      desc: "Gestão, facilitação e manutenção de frotas e viaturas. Desde a aquisição internacional de peças até à coordenação de reparações complexas.",
      bgClass: "bg-blue-50",
      iconColor: "text-blue-600",
      accentBorder: "hover:border-blue-450 hover:border-blue-400",
      tags: ["Revisão Preventiva", "Peças Internacionais"]
    },
    {
      id: "procurement",
      icon: Briefcase,
      title: "Fornecimento e Logística",
      desc: "Pesquisa corporativa de fornecedores, compras assistidas, consolidação inteligente de cargas e soluções de transporte internacional.",
      bgClass: "bg-green-50",
      iconColor: "text-green-600",
      accentBorder: "hover:border-green-450 hover:border-green-400",
      tags: ["Cotações Rápidas", "Transporte Especial"]
    },
    {
      id: "property_mgmt",
      icon: Shield,
      title: "Gestão de Imóveis e Espaços",
      desc: "Solução 'tudo-em-um'. Coordenamos limpeza profunda, vigilância monitorada, pagamentos locais e manutenção geral física para escritórios e imóveis.",
      bgClass: "bg-purple-50",
      iconColor: "text-purple-600",
      accentBorder: "hover:border-purple-450 hover:border-purple-400",
      tags: ["Manutenção Geral", "Controlo Operacional"]
    },
    {
      id: "business_hub",
      icon: Layers,
      title: "Day Offices e Business Hub",
      desc: "Estações de trabalho flexíveis, escritórios equipados e salas de reunião corporativas climatizadas por hora, dia ou subscrição mensal.",
      bgClass: "bg-amber-50",
      iconColor: "text-amber-600",
      accentBorder: "hover:border-amber-450 hover:border-amber-400",
      tags: ["Reserva por Hora", "Internet Premium"]
    }
  ];

  const valueProps = [
    { title: "Conveniência Máxima", desc: "Um ponto de contacto exclusivo para gerir todas as suas dores operacionais e logística de frotas e infraestruturas." },
    { title: "Transparência Financeira", desc: "Tratamos de cotações diretas, faturas sem margens camufladas e apresentamos relatórios de auditoria." },
    { title: "Importação Global Simplificada", desc: "Acesso rápido a peças sobressalentes, equipamentos e materiais de qualquer origem, com gestão integral do processo de importação, acompanhamento logístico e desembaraço aduaneiro eficiente." },
    { title: "Rigidez Contra Erros", desc: "Supervisão técnica contínua. Nós auditamos o mecânico, o eletricista e os prestadores de serviços para que o trabalho seja exato." }
  ];

  return (
    <div className="bg-slate-50 border-none select-none font-sans overflow-x-hidden" id="sig-homepage">
      
      {/* 1. HERO SECTION WITH SINGLE BACKGROUND IMAGE */}
      <section className="relative bg-black text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[480px] flex items-center justify-center" id="hero-banner">
        {/* Full-screen Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/capa-empresa.jpg"
            alt="SIG Hero Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Subtle overlay to ensure superb text readability, removing previous blue accents */}
          <div className="absolute inset-0 bg-slate-950/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="space-y-6"
          >
            <h2 className="text-blue-400 font-bold uppercase tracking-[0.2em] text-xs">
              Gestão Operacional Integrada
            </h2>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Nós gerimos a <span className="text-blue-400">complexidade</span> por si.
            </h1>
            
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
              Soluções práticas e coordenadas para empresas e profissionais focarem no essencial, enquanto nós cuidamos de toda a operação logística e técnica.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("open-service-selector"))}
                className="px-8 py-3.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2"
                id="hero-btn-solicitar"
              >
                <PlusCircle className="w-4 h-4" />
                <span>SOLICITAR SERVIÇO</span>
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("nossos-servicos-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-3.5 rounded-full bg-slate-800 hover:bg-slate-750 text-white font-bold text-sm transition flex items-center justify-center space-x-2"
                id="hero-btn-conhecer"
              >
                <span>Conhecer os Serviços</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. QUEM SOMOS SECTION (SLEEK LIGHT) */}
      <motion.section
        className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-quem-somos"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h2 variants={childVariants} className="text-xs font-bold text-blue-600 tracking-widest uppercase font-mono">A Nossa Empresa</motion.h2>
          <motion.h3 variants={childVariants} className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Soluções Integradas sob Rigorosa Supervisão
          </motion.h3>
          <motion.p variants={childVariants} className="text-slate-600 text-base sm:text-lg leading-relaxed font-light">
            A SIG é uma empresa moçambicana de serviços e facilitação de processos cotidianos, focada em gerir a complexidade operacional de marcas, ONGs, expatriados e particulares. 
          </motion.p>
          <motion.div variants={childVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 text-left" id="quem-somos-highlights">
            <motion.div variants={leftSlideVariants} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-250">
              <span className="text-blue-600 font-bold text-sm block mb-1">A Nossa Abordagem</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                Não somos uma oficina mecânica tradicional nem uma agência de limpeza genérica. Atuamos como o seu <strong>Gestor e Auditor Confiável</strong>. Supervisionamos e inspecionamos todos os serviços executados por técnicos e parceiros homologados, assegurando orçamentos fiéis e o mais alto nível de entrega operacional.
              </p>
            </motion.div>
            <motion.div variants={rightSlideVariants} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-250">
              <span className="text-green-600 font-bold text-sm block mb-1">Parcerias Internacionais & Fornecimento</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                Possuímos articulações estabelecidas e céleres no mercado local moçambicano e com redes de fornecimento e parceiros industriais internacionais estratégicos. Isso nos permite realizar o fornecimento veloz de peças de automóvel originais, geradores robustos ou materiais adstritos que muitas vezes se encontram esgotados localmente.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 3. O PROBLEMA QUE RESOLVEMOS (SLEEK LIGHT WELL-SPACED) */}
      <motion.section
        className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-problemas"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div variants={leftSlideVariants} className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold text-emerald-600 font-mono uppercase tracking-widest block">O Problema & A Solução</span>
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight text-slate-900">
              Cansado de lidar com oficinas informais, fornecedores atrasados e dores burocráticas?
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Muitas empresas e ONGs gastam horas preciosas de trabalho produtivo a gerir faturas de consumo de água e luz, inspecionar se a viatura foi devidamente reparada, ou a ligar para despachantes de fronteira para saber o estado de materiais aduaneiros sobressalentes.
            </p>
            <div className="pt-2 flex items-center space-x-3 text-blue-600">
              <HelpCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-bold font-mono tracking-wide">A SIG centraliza e auditiza tudo.</span>
            </div>
          </motion.div>

          <motion.div variants={rightSlideVariants} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" id="problemas-solucoes-grid">
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div className="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Falta de Auditoria Técnica</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Oficinas inflacionam orçamentos. A SIG audita e valida cada peça faturada, inspecionando o serviço fisicamente.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div className="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Logística Transfronteiriça</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Embaraço em Alfândegas internacionais. Nós tratamos de compras assistidas, consolidação e transporte legalizado.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div className="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Imóveis sem Prontidão</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Ar-condicionado falhando, segurança instável. Integrados num único contrato com gestor direto dedicado.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div className="bg-emerald-100/50 p-2.5 rounded-lg text-emerald-600 border border-emerald-200">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Resolução Chave-na-Mão</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Uma única fatura consolidada e relatórios mensais claros sobre todas as operações do seu dia-a-dia.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 4. NOSSOS SERVIÇOS (FOUR PILLARS) MATCHING THE DESIGN HTML PRECISELY */}
      <motion.section
        className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="nossos-servicos-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <motion.div variants={childVariants} className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs">Os Quatro Pilares</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Serviços Operacionais Integrados</h3>
            <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed">
              Desenhamos fluxos de trabalho eficientes para apoiar ONGs, empresas corporativas e particulares com dedicação técnica.
            </p>
          </motion.div>

          <motion.div variants={childVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="four-pillars-cards">
            {pillars.map((p, index) => {
              // Alternate slide in from outside based on index
              let itemVar: any = childVariants;
              if (index === 0) itemVar = leftSlideVariants;
              if (index === 3) itemVar = rightSlideVariants;

              return (
                <motion.div
                  key={p.id}
                  variants={itemVar}
                  onClick={() => setCurrentPage(p.id)}
                  className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-all duration-300 cursor-pointer group relative ${p.accentBorder}`}
                >
                  <div className={`w-12 h-12 ${p.bgClass} rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105`}>
                    <p.icon className={`w-6 h-6 ${p.iconColor}`} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6 font-light">{p.desc}</p>
                  
                  {/* Specific bullets in the container footer */}
                  <ul className="text-[11px] text-slate-600 space-y-1.5 mt-auto pt-4 border-t border-slate-100">
                    {p.tags.map((tag, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-wider space-x-1 mt-4 group-hover:translate-x-1 transition-transform">
                    <span>Solicitar</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* 5. COMO FUNCIONA (SLEEK WORKFLOW WITH LIGHT BG) */}
      <motion.section
        className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-como-funciona"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <motion.div variants={childVariants} className="text-center space-y-3">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Workflow SIG</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Como Funciona o Nosso Acompanhamento</h2>
          </motion.div>

          <motion.div variants={childVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="workflow-steps-grid">
            <motion.div variants={leftSlideVariants} className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span className="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">01</span>
              <div className="text-blue-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">1. Entre em Contacto</div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Entre em contacto connosco e descreva a sua necessidade. Seja para a sua viatura, para fornecimento de peças e materiais, ou para tarefas operacionais que pretende delegar.
              </p>
            </motion.div>

            <motion.div variants={childVariants} className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span className="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">02</span>
              <div className="text-green-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">2. Avaliação & Planeamento</div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Analisamos cuidadosamente o seu pedido, identificamos as melhores soluções e selecionamos os parceiros ou fornecedores mais adequados. Em seguida, definimos um plano de ação eficiente, transparente e ajustado às suas necessidades.
              </p>
            </motion.div>

            <motion.div variants={childVariants} className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span className="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">03</span>
              <div className="text-purple-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">3. Execução Controlada</div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Coordenamos todas as etapas do processo junto dos parceiros e fornecedores envolvidos. A execução é acompanhada de perto para garantir qualidade, cumprimento dos prazos e total transparência.
              </p>
            </motion.div>

            <motion.div variants={rightSlideVariants} className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span className="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">04</span>
              <div className="text-amber-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">4. Entrega & Relatório</div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Concluído o serviço, efetuamos a entrega conforme o acordado e apresentamos um resumo das atividades realizadas. Garantimos uma experiência organizada, transparente e sem surpresas, mantendo-o informado durante todo o processo.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 6. PORQUE TRABALHAR CONNOSCO */}
      <motion.section
        className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-porque-nos"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="md:flex md:items-end md:justify-between">
            <motion.div variants={leftSlideVariants} className="max-w-xl">
              <span className="text-xs font-bold text-blue-600 font-mono tracking-widest uppercase block mb-2">Valores Corporativos</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Porquê Confiar as Suas Operações à SIG?</h2>
            </motion.div>
            <motion.p variants={rightSlideVariants} className="mt-4 md:mt-0 max-w-lg text-sm text-slate-500 leading-relaxed font-light">
              Garantimos profissionalismo, transparência técnica e um serviço de excelência para simplificar a gestão das suas operações, com soluções fiáveis, eficientes e orientadas para resultados.
            </motion.p>
          </div>

          <motion.div variants={childVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="porque-nos-grid">
            {valueProps.map((p, i) => {
              let itemVar: any = childVariants;
              if (i === 0) itemVar = leftSlideVariants;
              if (i === 3) itemVar = rightSlideVariants;

              return (
                <motion.div key={i} variants={itemVar} className="bg-white p-6 rounded-xl border border-slate-200 text-left hover:border-blue-400 hover:shadow-sm transition duration-200">
                  <CheckCircle className="w-5 h-5 text-emerald-600 mb-3" />
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{p.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{p.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* 7. CONTACTO RÁPIDO & CTA BANNER - EXTREMELY POLISHED DEEP CHARCOAL CRUNCH FROM THE THEME COLORING */}
      <motion.section
        className="bg-slate-900 py-16 px-6 sm:px-12 text-center text-white"
        id="cta-homepage-banner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.h2 variants={childVariants} className="text-3xl font-extrabold tracking-tight">Precisa de assistência logística ou automóvel hoje?</motion.h2>
          <motion.p variants={childVariants} className="text-slate-350 text-slate-300 text-base font-light max-w-xl mx-auto leading-relaxed">
            Não perca mais tempo valioso a negociar com oficinas ou a consolidar cotações sozinho. Deixe a complexidade técnica connosco de forma confiável.
          </motion.p>
          <motion.div variants={childVariants} className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <a
              href="https://wa.me/258829445678?text=Ol%C3%A1%2C%20SIG.%20Gostaria%20de%20solicitar%20informa%C3%A7%C3%A3o%20sobre%20os%20vossos%20servi%C3%A7os."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-lg shadow-emerald-500/20 uppercase tracking-tight flex items-center justify-center space-x-2"
              id="cta-home-btn-form"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+258878798922"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-800 text-slate-100 font-bold text-sm border border-slate-705 border-slate-700 hover:bg-slate-750 transition flex items-center justify-center space-x-2 uppercase tracking-tight"
              id="cta-home-btn-call"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Ligar +258 87 879 8922</span>
            </a>
          </motion.div>
        </div>
      </motion.section>

    </div>
  );
}

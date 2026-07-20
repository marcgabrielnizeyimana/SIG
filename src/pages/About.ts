import { CORE_VALUES } from "../data";

export function getAboutHtml(): string {
  const valoresHtml = CORE_VALUES.valores.map((val, i) => {
    // Array of icons to alternate or show
    const icons = ["shield", "user-check", "target", "heart", "sparkles"];
    const iconName = icons[i % icons.length];
    
    return `
      <div class="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-sm transition duration-300 text-left flex flex-col justify-between">
        <div>
          <div class="bg-blue-50 p-2 rounded-lg w-fit text-blue-600 mb-4">
            <i data-lucide="${iconName}" class="w-5 h-5"></i>
          </div>
          <h4 class="font-bold text-slate-900 text-sm mb-2 font-display">${val.title}</h4>
          <p class="text-xs text-slate-500 leading-relaxed font-light">${val.text}</p>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="bg-slate-50 min-h-screen text-slate-800 font-sans overflow-x-hidden" id="sig-about-page">
      <!-- Visual Header Banner -->
      <section 
        class="relative py-28 px-4 sm:px-6 lg:px-8 text-center bg-cover bg-center text-white" 
        id="about-heading-banner"
        style="background-image: url('/assets/images/capa-empresa.png')"
      >
        <div class="absolute inset-0 bg-slate-950/65 pointer-events-none"></div>
        <div class="max-w-3xl mx-auto space-y-4 relative z-10">
          <span class="text-xs font-bold text-blue-400 font-mono tracking-widest uppercase block">Sobre a SIG, SA</span>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display">
            Nós Gerimos a Complexidade Operacional Por Si
          </h1>
          <p class="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Uma abordagem moderna, integrada e confiável para desburocratizar a coordenação de serviços diários em Moçambique.
          </p>
        </div>
      </section>

      <!-- Corporate Position / Manifesto -->
      <section
        class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        id="about-manifesto"
      >
        <div class="lg:col-span-7 space-y-5">
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display">Parceiro Estratégico Corporativo</h2>
          <p class="text-sm leading-relaxed text-slate-600 font-light">
            A SIG, SA surgiu em Moçambique com o propósito claro de redefinir o setor de <strong>Gestão Operacional</strong>. Entendemos que pequenas e médias empresas, organizações não-governamentais (ONGs), e profissionais liberais enfrentam gargalos imensos a coordenar múltiplos fornecedores informais de transporte, oficinas, pessoal de limpeza, e prestadores de segurança técnica.
          </p>
          <blockquote class="border-l-4 border-blue-600 pl-4 py-2 my-4 italic text-slate-700 text-sm bg-blue-50/50 rounded-r-lg">
            “Atuamos de forma centralizada. Você não precisa de lidar com cinco interlocutores diferentes e cinco contas avulsas. A SIG assume a responsabilidade, audita e entrega tudo pronto.”
          </blockquote>
          <p class="text-sm leading-relaxed text-slate-600 font-light">
            A nossa metodologia assenta em quatro pilares fundamentais: <strong>Conveniência</strong> de ter um único focal manager; <strong>Organização</strong> através de fluxogramas estruturados; <strong>Transparência</strong> em cotações sem margens ocultas; e <strong>Eficiência</strong> com prazos respeitados com rigor.
          </p>
        </div>

        <!-- Brand Card Display -->
        <div
          class="lg:col-span-5 bg-slate-900 border border-slate-800 p-8 rounded-2xl relative shadow-xl text-white overflow-hidden"
          id="about-pilar-box"
        >
          <div class="absolute top-4 right-4 text-slate-850/30 blur-sm pointer-events-none">
            <i data-lucide="layers" class="w-24 h-24 rotate-12 text-slate-800 opacity-20"></i>
          </div>
          
          <h3 class="text-lg font-bold text-white mb-4 relative z-10 font-display">O Nosso Compromisso Ético</h3>
          <ul class="space-y-4 relative z-10 text-xs sm:text-sm">
            <li class="flex items-start space-x-3">
              <span class="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">1</span>
              <div class="font-light text-slate-300">
                <strong class="text-white font-bold font-sans">Isenção Comercial:</strong> Não possuímos acordos de exclusividade enviesados. Procuramos sempre a melhor opção financeira e técnica do mercado para si.
              </div>
            </li>
            <li class="flex items-start space-x-3">
              <span class="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/20 text-green-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">2</span>
              <div class="font-light text-slate-300">
                <strong class="text-white font-bold font-sans">Auditoria Técnica Rigorosa:</strong> Antes de lhe apresentar uma fatura de oficina ou reparadora, os nossos consultores especializados verificam fisicamente o desgaste e a real necessidade dos serviços.
              </div>
            </li>
            <li class="flex items-start space-x-3">
              <span class="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold font-mono text-xs flex-shrink-0 mt-0.5">3</span>
              <div class="font-light text-slate-300">
                <strong class="text-white font-bold font-sans">Rede de Fornecimento Internacional:</strong> Interligação expressa com distribuidores industriais e parceiros de excelência fora do país para fornecimento internacional ágil.
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- Mission & Vision Section -->
      <section
        class="bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-b border-slate-200"
        id="about-mission-vision"
      >
        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 font-sans">
          
          <!-- Missao -->
          <div class="bg-slate-50 border border-slate-200 p-8 rounded-xl space-y-4 hover:border-blue-400 hover:shadow-sm transition duration-300">
            <div class="bg-blue-50 p-2.5 rounded-lg w-fit text-blue-600">
              <i data-lucide="target" class="w-6 h-6"></i>
            </div>
            <h3 class="text-xl font-bold font-display text-slate-900">Nossa Missão</h3>
            <p class="text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
              ${CORE_VALUES.missao}
            </p>
          </div>

          <!-- Visao -->
          <div class="bg-slate-50 border border-slate-200 p-8 rounded-xl space-y-4 hover:border-blue-400 hover:shadow-sm transition duration-300">
            <div class="bg-green-50 p-2.5 rounded-lg w-fit text-green-600">
              <i data-lucide="eye" class="w-6 h-6"></i>
            </div>
            <h3 class="text-xl font-bold font-display text-slate-900">Nossa Visão</h3>
            <p class="text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
              ${CORE_VALUES.visao}
            </p>
          </div>

        </div>
      </section>

      <!-- Core Values Section -->
      <section
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        id="about-values"
      >
        <div class="text-center space-y-3 mb-12">
          <span class="text-xs font-bold text-blue-600 font-mono tracking-widest uppercase block">Os Nossos Alicerces</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display">Os Valores da SIG</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="values-grid">
          ${valoresHtml}
        </div>
      </section>

      <!-- Bottom CTA for Services - Premium Dark Section before Footer -->
      <section
        class="bg-slate-900 py-16 text-center text-white"
        id="about-cta"
      >
        <div class="max-w-3xl mx-auto space-y-6 px-4">
          <h3 class="text-2xl font-extrabold tracking-tight font-display">Pronto para desburocratizar a sua operação?</h3>
          <p class="text-slate-300 text-sm max-w-sm mx-auto font-light leading-relaxed">
            Deixe que a SIG assuma o controlo técnico. Nós gerimos a complexidade técnica e logística por si de ponta-a-ponta.
          </p>
          <div class="pt-4 flex justify-center items-center">
            <button
              onclick="window.dispatchEvent(new CustomEvent('open-service-selector'))"
              class="px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              SOLICITAR SERVIÇO
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

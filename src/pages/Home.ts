export function getHomeHtml(): string {
  return `
    <div class="bg-slate-50 border-none select-none font-sans overflow-x-hidden" id="sig-homepage">
      
      <!-- 1. HERO SECTION WITH SINGLE BACKGROUND IMAGE -->
      <section class="relative bg-black text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[480px] flex items-center justify-center" id="hero-banner">
        <!-- Full-screen Background -->
        <div class="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/images/capa-empresa.png"
            alt="SIG Hero Background"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <!-- Subtle overlay to ensure superb text readability -->
          <div class="absolute inset-0 bg-slate-950/60 mix-blend-multiply"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30"></div>
        </div>

        <div class="max-w-4xl mx-auto relative z-10 text-center">
          <div class="space-y-6">
            <h2 class="text-blue-400 font-bold uppercase tracking-[0.2em] text-xs">
              Gestão Operacional Integrada
            </h2>
            
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Nós gerimos a <span class="text-blue-400">complexidade</span> por si.
            </h1>
            
            <p class="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
              Soluções práticas e coordenadas para empresas e profissionais focarem no essencial, enquanto nós cuidamos de toda a operação logística e técnica.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <button
                class="px-8 py-3.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 cursor-pointer"
                id="hero-btn-solicitar"
                onclick="window.dispatchEvent(new CustomEvent('open-service-selector'))"
              >
                <i data-lucide="plus-circle" class="w-4 h-4"></i>
                <span>SOLICITAR SERVIÇO</span>
              </button>
              <button
                class="px-8 py-3.5 rounded-full bg-slate-800 hover:bg-slate-750 text-white font-bold text-sm transition flex items-center justify-center space-x-2 cursor-pointer"
                id="hero-btn-conhecer"
                onclick="document.getElementById('nossos-servicos-section')?.scrollIntoView({ behavior: 'smooth' })"
              >
                <span>Conhecer os Serviços</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. QUEM SOMOS SECTION (SLEEK LIGHT) -->
      <section
        class="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-quem-somos"
      >
        <div class="max-w-4xl mx-auto text-center space-y-6">
          <h2 class="text-xs font-bold text-blue-600 tracking-widest uppercase font-mono">A Nossa Empresa</h2>
          <h3 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
            Soluções Integradas sob Rigorosa Supervisão
          </h3>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed font-light">
            A SIG é uma empresa moçambicana de serviços e facilitação de processos cotidianos, focada em gerir a complexidade operacional de marcas, ONGs, expatriados e particulares. 
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 text-left" id="quem-somos-highlights">
            <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-250">
              <span class="text-blue-600 font-bold text-sm block mb-1">A Nossa Abordagem</span>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Não somos uma oficina mecânica tradicional nem uma agência de limpeza genérica. Atuamos como o seu <strong>Gestor e Auditor Confiável</strong>. Supervisionamos e inspecionamos todos os serviços executados por técnicos e parceiros homologados, assegurando orçamentos fiéis e o mais alto nível de entrega operacional.
              </p>
            </div>
            <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-250">
              <span class="text-green-600 font-bold text-sm block mb-1">Parcerias Internacionais & Fornecimento</span>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Possuímos articulações estabelecidas e céleres no mercado local moçambicano e com redes de fornecimento e parceiros industriais internacionais estratégicos. Isso nos permite realizar o fornecimento veloz de peças de automóvel originais, geradores robustos ou materiais adstritos que muitas vezes se encontram esgotados localmente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. O PROBLEMA QUE RESOLVEMOS (SLEEK LIGHT WELL-SPACED) -->
      <section
        class="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-problemas"
      >
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 space-y-5">
            <span class="text-xs font-bold text-emerald-600 font-mono uppercase tracking-widest block font-display">O Problema & A Solução</span>
            <h2 class="text-3xl font-extrabold tracking-tight leading-tight text-slate-900 font-display">
              Cansado de lidar com oficinas informais, fornecedores atrasados e dores burocráticas?
            </h2>
            <p class="text-slate-600 text-sm leading-relaxed font-light">
              Muitas empresas e ONGs gastam horas preciosas de trabalho produtivo a gerir faturas de consumo de água e luz, inspecionar se a viatura foi devidamente reparada, ou a ligar para despachantes de fronteira para saber o estado de materiais aduaneiros sobressalentes.
            </p>
            <div class="pt-2 flex items-center space-x-3 text-blue-600">
              <i data-lucide="help-circle" class="w-5 h-5 flex-shrink-0"></i>
              <span class="text-sm font-bold font-mono tracking-wide">A SIG centraliza e auditiza tudo.</span>
            </div>
          </div>

          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" id="problemas-solucoes-grid">
            <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div class="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <i data-lucide="shield-alert" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Falta de Auditoria Técnica</h4>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed font-light">Oficinas inflacionam orçamentos. A SIG audita e valida cada peça faturada, inspecionando o serviço fisicamente.</p>
              </div>
            </div>

            <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div class="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <i data-lucide="shield-alert" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Logística Transfronteiriça</h4>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed font-light">Embaraço em Alfândegas internacionais. Nós tratamos de compras assistidas, consolidação e transporte legalizado.</p>
              </div>
            </div>

            <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div class="bg-red-100/50 p-2.5 rounded-lg text-red-500 border border-red-200">
                <i data-lucide="shield-alert" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Imóveis sem Prontidão</h4>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed font-light">Ar-condicionado falhando, segurança instável. Integrados num único contrato com gestor direto dedicado.</p>
              </div>
            </div>

            <div class="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start space-x-4 hover:border-blue-400 transition-colors">
              <div class="bg-emerald-100/50 p-2.5 rounded-lg text-emerald-600 border border-emerald-200">
                <i data-lucide="check-circle" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Resolução Chave-na-Mão</h4>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed font-light">Uma única fatura consolidada e relatórios mensais claros sobre todas as operações do seu dia-a-dia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. NOSSOS SERVIÇOS (FOUR PILLARS) -->
      <section
        class="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="nossos-servicos-section"
      >
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="text-center max-w-2xl mx-auto space-y-4">
            <h2 class="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs">Os Quatro Pilares</h2>
            <h3 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display">Serviços Operacionais Integrados</h3>
            <p class="text-slate-500 text-sm sm:text-base font-light leading-relaxed">
              Desenhamos fluxos de trabalho eficientes para apoiar ONGs, empresas corporativas e particulares com dedicação técnica.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="four-pillars-cards">
            <!-- Pillar 1 -->
            <div
              data-page="auto_concierge"
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md hover:border-blue-400 transition-all duration-300 cursor-pointer group relative"
            >
              <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                <i data-lucide="car" class="w-6 h-6 text-blue-600"></i>
              </div>
              
              <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors font-display">Care Auto</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-6 font-light">Gestão, facilitação e manutenção de frotas e viaturas. Desde a aquisição internacional de peças até à coordenação de reparações complexas.</p>
              
              <ul class="text-[11px] text-slate-600 space-y-1.5 mt-auto pt-4 border-t border-slate-100">
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Revisão Preventiva
                </li>
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Peças Internacionais
                </li>
              </ul>

              <div class="flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-wider space-x-1 mt-4 group-hover:translate-x-1 transition-transform">
                <span>Solicitar</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </div>
            </div>

            <!-- Pillar 2 -->
            <div
              data-page="procurement"
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md hover:border-green-400 transition-all duration-300 cursor-pointer group relative"
            >
              <div class="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                <i data-lucide="briefcase" class="w-6 h-6 text-green-600"></i>
              </div>
              
              <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-green-600 transition-colors font-display">Fornecimento e Logística</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-6 font-light">Pesquisa corporativa de fornecedores, compras assistidas, consolidação inteligente de cargas e soluções de transporte internacional.</p>
              
              <ul class="text-[11px] text-slate-600 space-y-1.5 mt-auto pt-4 border-t border-slate-100">
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Cotações Rápidas
                </li>
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Transporte Especial
                </li>
              </ul>

              <div class="flex items-center text-[10px] font-bold text-green-600 uppercase tracking-wider space-x-1 mt-4 group-hover:translate-x-1 transition-transform">
                <span>Solicitar</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </div>
            </div>

            <!-- Pillar 3 -->
            <div
              data-page="property_mgmt"
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md hover:border-purple-400 transition-all duration-300 cursor-pointer group relative"
            >
              <div class="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                <i data-lucide="shield" class="w-6 h-6 text-purple-600"></i>
              </div>
              
              <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-purple-600 transition-colors font-display">Gestão de Imóveis</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-6 font-light">Solução 'tudo-em-um'. Coordenamos limpeza profunda, vigilância monitorada, pagamentos locais e manutenção geral física para escritórios e imóveis.</p>
              
              <ul class="text-[11px] text-slate-600 space-y-1.5 mt-auto pt-4 border-t border-slate-100">
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  Manutenção Geral
                </li>
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  Controlo Operacional
                </li>
              </ul>

              <div class="flex items-center text-[10px] font-bold text-purple-600 uppercase tracking-wider space-x-1 mt-4 group-hover:translate-x-1 transition-transform">
                <span>Solicitar</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </div>
            </div>

            <!-- Pillar 4 -->
            <div
              data-page="business_hub"
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:shadow-md hover:border-amber-400 transition-all duration-300 cursor-pointer group relative"
            >
              <div class="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                <i data-lucide="layers" class="w-6 h-6 text-amber-600"></i>
              </div>
              
              <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors font-display">Business Hub</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-6 font-light">Estações de trabalho flexíveis, escritórios equipados e salas de reunião corporativas climatizadas por hora, dia ou subscrição mensal.</p>
              
              <ul class="text-[11px] text-slate-600 space-y-1.5 mt-auto pt-4 border-t border-slate-100">
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  Reserva por Hora
                </li>
                <li class="flex items-center gap-2 font-light">
                  <span class="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  Internet Premium
                </li>
              </ul>

              <div class="flex items-center text-[10px] font-bold text-amber-600 uppercase tracking-wider space-x-1 mt-4 group-hover:translate-x-1 transition-transform">
                <span>Solicitar</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. COMO FUNCIONA (SLEEK WORKFLOW WITH LIGHT BG) -->
      <section
        class="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-como-funciona"
      >
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="text-center space-y-3">
            <span class="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Workflow SIG</span>
            <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Como Funciona o Nosso Acompanhamento</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="workflow-steps-grid">
            <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span class="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">01</span>
              <div class="text-blue-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">1. Entre em Contacto</div>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Entre em contacto connosco e descreva a sua necessidade. Seja para a sua viatura, para fornecimento de peças e materiais, ou para tarefas operacionais que pretende delegar.
              </p>
            </div>

            <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span class="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">02</span>
              <div class="text-green-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">2. Avaliação & Planeamento</div>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Analisamos cuidadosamente o seu pedido, identificamos as melhores soluções e selecionamos os parceiros ou fornecedores mais adequados. Em seguida, definimos um plano de ação eficiente, transparente e ajustado às suas necessidades.
              </p>
            </div>

            <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span class="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">03</span>
              <div class="text-purple-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">3. Execução Controlada</div>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Coordenamos todas as etapas do processo junto dos parceiros e fornecedores envolvidos. A execução é acompanhada de perto para garantir qualidade, cumprimento dos prazos e total transparência.
              </p>
            </div>

            <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left relative hover:border-blue-400 transition-colors">
              <span class="absolute top-4 right-4 text-3xl font-bold font-mono text-slate-200">04</span>
              <div class="text-amber-600 font-bold text-xs uppercase tracking-wider mb-2 font-mono">4. Entrega & Relatório</div>
              <p class="text-xs text-slate-500 leading-relaxed font-light">
                Concluído o serviço, efetuamos a entrega conforme o acordado e apresentamos um resumo das atividades realizadas. Garantimos uma experiência organizada, transparente e sem surpresas, mantendo-o informado durante todo o processo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. PORQUE TRABALHAR CONNOSCO -->
      <section
        class="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200"
        id="section-porque-nos"
      >
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="md:flex md:items-end md:justify-between">
            <div class="max-w-xl">
              <span class="text-xs font-bold text-blue-600 font-mono tracking-widest uppercase block mb-2">Valores Corporativos</span>
              <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Porquê Confiar as Suas Operações à SIG?</h2>
            </div>
            <p class="mt-4 md:mt-0 max-w-lg text-sm text-slate-500 leading-relaxed font-light">
              Garantimos profissionalismo, transparência técnica e um serviço de excelência para simplificar a gestão das suas operações, com soluções fiáveis, eficientes e orientadas para resultados.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="porque-nos-grid">
            <div class="bg-white p-6 rounded-xl border border-slate-200 text-left hover:border-blue-400 hover:shadow-sm transition duration-200">
              <i data-lucide="check-circle" class="w-5 h-5 text-emerald-600 mb-3"></i>
              <h4 class="font-bold text-slate-900 text-sm mb-1 font-display">Conveniência Máxima</h4>
              <p class="text-xs text-slate-500 leading-relaxed font-light">Um ponto de contacto exclusivo para gerir todas as suas dores operacionais e logística de frotas e infraestruturas.</p>
            </div>

            <div class="bg-white p-6 rounded-xl border border-slate-200 text-left hover:border-blue-400 hover:shadow-sm transition duration-200">
              <i data-lucide="check-circle" class="w-5 h-5 text-emerald-600 mb-3"></i>
              <h4 class="font-bold text-slate-900 text-sm mb-1 font-display">Transparência Financeira</h4>
              <p class="text-xs text-slate-500 leading-relaxed font-light">Tratamos de cotações diretas, faturas sem margens camufladas e apresentamos relatórios de auditoria.</p>
            </div>

            <div class="bg-white p-6 rounded-xl border border-slate-200 text-left hover:border-blue-400 hover:shadow-sm transition duration-200">
              <i data-lucide="check-circle" class="w-5 h-5 text-emerald-600 mb-3"></i>
              <h4 class="font-bold text-slate-900 text-sm mb-1 font-display">Importação Global</h4>
              <p class="text-xs text-slate-500 leading-relaxed font-light">Acesso rápido a peças sobressalentes, equipamentos e materiais de qualquer origem, com gestão integral de importação.</p>
            </div>

            <div class="bg-white p-6 rounded-xl border border-slate-200 text-left hover:border-blue-400 hover:shadow-sm transition duration-200">
              <i data-lucide="check-circle" class="w-5 h-5 text-emerald-600 mb-3"></i>
              <h4 class="font-bold text-slate-900 text-sm mb-1 font-display">Rigidez Contra Erros</h4>
              <p class="text-xs text-slate-500 leading-relaxed font-light">Supervisão técnica contínua. Nós auditamos o mecânico, o eletricista e os parceiros para que o trabalho seja exato.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. CONTACTO RÁPIDO & CTA BANNER -->
      <section
        class="bg-slate-900 py-16 px-6 sm:px-12 text-center text-white"
        id="cta-homepage-banner"
      >
        <div class="max-w-3xl mx-auto space-y-6">
          <h2 class="text-3xl font-extrabold tracking-tight font-display">Precisa de assistência logística ou automóvel hoje?</h2>
          <p class="text-slate-300 text-base font-light max-w-xl mx-auto leading-relaxed">
            Não perca mais tempo valioso a negociar com oficinas ou a consolidar cotações sozinho. Deixe a complexidade técnica connosco de forma confiável.
          </p>
          <div class="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <a
              href="https://wa.me/258829445678?text=Ol%C3%A1%2C%20SIG.%20Gostaria%20de%20solicitar%20informa%C3%A7%C3%A3o%20sobre%20os%20vossos%20servi%C3%A7os."
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-lg shadow-emerald-500/20 uppercase tracking-tight flex items-center justify-center space-x-2"
              id="cta-home-btn-form"
            >
              <i data-lucide="message-circle" class="w-4 h-4 text-white"></i>
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+258878798922"
              class="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-800 text-slate-100 font-bold text-sm border border-slate-700 hover:bg-slate-750 transition flex items-center justify-center space-x-2 uppercase tracking-tight"
              id="cta-home-btn-call"
            >
              <i data-lucide="phone-call" class="w-4 h-4 text-blue-400"></i>
              <span>Ligar +258 87 879 8922</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  `;
}

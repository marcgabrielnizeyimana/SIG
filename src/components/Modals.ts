export function getModalsHtml(): string {
  return `
    <!-- Global Service Selector Modal -->
    <div id="service-selector-overlay" class="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans hidden">
      <div id="service-selector-modal" class="bg-white border border-slate-150 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden text-left scale-95 opacity-0 transition-all duration-300">
        <!-- Ambient gradients -->
        <div class="absolute top-0 right-0 w-40 h-40 bg-blue-600/5 blur-3xl pointer-events-none rounded-full"></div>
        <div class="absolute bottom-0 left-0 w-40 h-40 bg-indigo-600/5 blur-3xl pointer-events-none rounded-full"></div>

        <button id="close-service-selector" class="absolute top-5 right-5 text-slate-450 hover:text-slate-900 transition p-1.5 rounded-full hover:bg-slate-55 cursor-pointer border border-slate-100 bg-white shadow-sm">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <div class="mb-6">
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Selecione o Serviço Desejado
          </h3>
          <p class="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed font-light">
            Escolha uma das especialidades da SIG, SA para ser direcionado à secção certa e prosseguir com a sua solicitação.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button data-select-service="auto_concierge" class="flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 group cursor-pointer hover:shadow-md bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100 hover:border-blue-300">
            <div class="p-3 rounded-lg bg-white shadow-sm mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
              <i data-lucide="car" class="w-6 h-6 text-blue-600"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-950 uppercase tracking-wider mb-1.5">Care Auto</h4>
            <p class="text-slate-600 text-xs font-light leading-relaxed">
              Gestão técnica de frotas, manutenção preventiva e assistência rodoviária.
            </p>
          </button>

          <button data-select-service="procurement" class="flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 group cursor-pointer hover:shadow-md bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-300">
            <div class="p-3 rounded-lg bg-white shadow-sm mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
              <i data-lucide="briefcase" class="w-6 h-6 text-emerald-600"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-950 uppercase tracking-wider mb-1.5">Procurement e Logística</h4>
            <p class="text-slate-600 text-xs font-light leading-relaxed">
              Importações corporativas, compras assistidas de qualquer origem e entrega segura.
            </p>
          </button>

          <button data-select-service="property_mgmt" class="flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 group cursor-pointer hover:shadow-md bg-violet-50 text-violet-600 border-violet-100 hover:bg-violet-100 hover:border-violet-300">
            <div class="p-3 rounded-lg bg-white shadow-sm mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
              <i data-lucide="shield" class="w-6 h-6 text-violet-600"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-950 uppercase tracking-wider mb-1.5">Gestão de Imóveis</h4>
            <p class="text-slate-600 text-xs font-light leading-relaxed">
              Manutenção predial integrada, higienização profissional e auditorias.
            </p>
          </button>

          <button data-select-service="business_hub" class="flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 group cursor-pointer hover:shadow-md bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100 hover:border-amber-300">
            <div class="p-3 rounded-lg bg-white shadow-sm mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
              <i data-lucide="layers" class="w-6 h-6 text-amber-600"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-950 uppercase tracking-wider mb-1.5">Business Hub</h4>
            <p class="text-slate-600 text-xs font-light leading-relaxed">
              Escritórios virtuais, internet de alta velocidade e salas de reunião equipadas.
            </p>
          </button>
        </div>

        <div class="mt-6 border-t border-slate-100 pt-4 flex justify-end">
          <button id="cancel-service-selector" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition cursor-pointer">
            Cancelar
          </button>
        </div>
      </div>
    </div>

    <!-- Global Legal modal -->
    <div id="legal-modal-overlay" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm hidden">
      <div id="legal-modal-container" class="relative w-full max-w-4xl max-h-[88vh] flex flex-col bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 overflow-hidden scale-95 opacity-0 transition-all duration-300">
        <!-- Header -->
        <div class="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <i data-lucide="file-text" id="legal-header-icon" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 id="legal-modal-title" class="text-lg sm:text-xl font-bold font-display text-white">
                Termos de Uso
              </h2>
              <p class="text-xs text-slate-400 font-mono">
                Última atualização: 2 de julho de 2026
              </p>
            </div>
          </div>

          <button id="close-legal-modal" class="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer" aria-label="Fechar">
            <i data-lucide="x" class="w-6 h-6"></i>
          </button>
        </div>

        <!-- Scrollable Content -->
        <div id="legal-modal-body" class="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm sm:text-base leading-relaxed text-slate-300 font-sans">
          <!-- Populated dynamically via Javascript -->
        </div>

        <!-- Footer of Modal -->
        <div class="px-6 py-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between sticky bottom-0 z-20">
          <span class="text-xs text-slate-500 font-mono hidden sm:inline">
            SIG, SA • Moçambique
          </span>
          <button id="confirm-legal-modal" class="w-full sm:w-auto px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center space-x-2">
            <i data-lucide="check" class="w-4 h-4"></i>
            <span>Compreendi e Fechar</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div id="success-modal-overlay" class="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans hidden">
      <div id="success-modal" class="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden text-left scale-95 opacity-0 transition-all duration-300">
        <!-- Subtle decorative grid background -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl pointer-events-none rounded-full"></div>
        <div class="absolute bottom-0 left-0 w-32 h-32 bg-emerald-600/5 blur-3xl pointer-events-none rounded-full"></div>

        <button id="close-success-modal" class="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition p-1 rounded-full hover:bg-slate-55 cursor-pointer" aria-label="Close">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <div class="flex flex-col items-center text-center">
          <div class="bg-emerald-50 border border-emerald-100 p-4 rounded-full mb-6">
            <i data-lucide="check-circle" class="w-12 h-12 text-emerald-600"></i>
          </div>

          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pedido Submetido com Sucesso!
          </h3>
          
          <p class="text-slate-600 text-sm mt-3 leading-relaxed font-light">
            Olá, <strong id="success-client-name" class="text-slate-900 font-bold">Rui Tembe</strong>. Recebemos as informações com sucesso no sistema interno da SIG, SA.
          </p>

          <!-- Tracking ID Ticket Block -->
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 w-full my-6 flex flex-col items-center justify-center relative">
            <span class="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-mono">Código de Rastreamento (Ticket)</span>
            <span id="success-ticket-id" class="text-xl sm:text-2xl font-mono font-extrabold text-blue-600 tracking-wider mt-1">SIG-2026-XXXX</span>
            <div class="w-full border-t border-slate-200 my-2.5"></div>
            <div class="flex items-center space-x-2 text-xs text-slate-600">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-emerald-600"></i>
              <span class="font-light">Resposta estratégica garantida em menos de 12 horas úteis</span>
            </div>
          </div>

          <div class="text-left bg-slate-50 border border-slate-100 rounded-xl p-4 w-full text-xs text-slate-700 leading-relaxed mb-6 space-y-2">
            <span class="font-bold text-slate-800 block uppercase font-mono tracking-wider text-[10px]">Próximos Passos Operacionais da SIG:</span>
            <p class="font-light">1. <strong class="text-blue-600 font-bold">Auditoria Preliminar:</strong> O nosso gestor de conta analisará as especificações e o diagnóstico técnico do pedido.</p>
            <p class="font-light">2. <strong class="text-emerald-700 font-bold">Análise Inteligente:</strong> O motor de IA (Gemini) formula cotações estimadas e sugere parceiros idóneos.</p>
            <p class="font-light">3. <strong class="text-blue-600 font-bold">Contacto Directo:</strong> Ligaremos de imediato para alinhar detalhes de coleta ou cotação final.</p>
          </div>

          <!-- Action Navigation -->
          <div class="w-full">
            <button id="btn-conclude-success" class="w-full py-3.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 cursor-pointer shadow-lg shadow-blue-500/20">
              Concluir e Voltar ao Site
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function openServiceSelectorModal() {
  const overlay = document.getElementById("service-selector-overlay");
  const modal = document.getElementById("service-selector-modal");
  if (overlay && modal) {
    overlay.classList.remove("hidden");
    setTimeout(() => {
      modal.classList.remove("scale-95", "opacity-0");
    }, 10);
  }
}

export function closeServiceSelectorModal() {
  const overlay = document.getElementById("service-selector-overlay");
  const modal = document.getElementById("service-selector-modal");
  if (overlay && modal) {
    modal.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 300);
  }
}

export function openLegalModal(type: "terms" | "privacy") {
  const overlay = document.getElementById("legal-modal-overlay");
  const modal = document.getElementById("legal-modal-container");
  const title = document.getElementById("legal-modal-title");
  const body = document.getElementById("legal-modal-body");
  const icon = document.getElementById("legal-header-icon");

  if (!overlay || !modal || !title || !body) return;

  if (type === "terms") {
    title.innerText = "Termos de Uso";
    if (icon) icon.setAttribute("data-lucide", "file-text");
    body.innerHTML = `
      <p class="text-slate-200 font-medium">
        Bem-vindo ao website da SIG, SA – Serviços Integrados de Gestão Operacional. Ao aceder e utilizar este website, o utilizador concorda com os presentes Termos de Uso. Caso não concorde com qualquer disposição destes termos, deverá interromper a utilização do website.
      </p>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">1. Sobre a SIG</h3>
        <p>
          A SIG é uma empresa moçambicana especializada na gestão operacional integrada, coordenação de serviços e facilitação de soluções para empresas, organizações e particulares.
        </p>
        <p>
          O nosso compromisso é simplificar processos operacionais, coordenando fornecedores e parceiros qualificados para prestar serviços de forma eficiente, transparente e profissional.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">2. Finalidade do Website</h3>
        <p>Este website tem como objetivo:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>apresentar institucionalmente a SIG;</li>
          <li>divulgar os serviços prestados;</li>
          <li>permitir pedidos de informação e propostas comerciais;</li>
          <li>facilitar o contacto entre clientes e a SIG;</li>
          <li>disponibilizar formulários para solicitação de serviços;</li>
          <li>servir de plataforma de comunicação institucional.</li>
        </ul>
        <p class="pt-1 text-slate-400 italic">
          O website não constitui uma plataforma de contratação automática de serviços.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">3. Natureza dos Serviços</h3>
        <p>
          A SIG atua como empresa de gestão operacional, coordenação e facilitação de serviços.
        </p>
        <p>
          Salvo indicação expressa em contrário, a SIG não executa diretamente serviços técnicos especializados, recorrendo, quando necessário, a parceiros, fornecedores ou prestadores devidamente qualificados.
        </p>
        <p>
          No caso do serviço Care Auto, a SIG não é uma oficina mecânica nem presta serviços de reparação automóvel diretamente, atuando como coordenadora do processo junto de oficinas e técnicos parceiros.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">4. Pedidos de Serviço</h3>
        <p>
          O envio de formulários através do website representa apenas um pedido de contacto ou manifestação de interesse.
        </p>
        <p>
          A submissão de um formulário não cria qualquer obrigação contratual entre a SIG e o utilizador.
        </p>
        <p>
          A prestação de qualquer serviço dependerá de avaliação, disponibilidade, aceitação da proposta comercial e eventual celebração de contrato.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">5. Responsabilidades do Utilizador</h3>
        <p>Ao utilizar o website, o utilizador compromete-se a:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>fornecer informações verdadeiras e atualizadas;</li>
          <li>utilizar o website de forma lícita;</li>
          <li>não praticar atos que comprometam a segurança do website;</li>
          <li>não introduzir vírus, malware ou qualquer código malicioso;</li>
          <li>não utilizar o website para fins ilícitos ou fraudulentos.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">6. Propriedade Intelectual</h3>
        <p>
          Todo o conteúdo deste website, incluindo textos, imagens, logótipos, ícones, elementos gráficos, marcas, design, software e demais materiais, pertence à SIG ou é utilizado mediante autorização.
        </p>
        <p>
          É proibida a reprodução, distribuição ou utilização destes conteúdos sem autorização prévia e escrita da SIG.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">7. Ligações para Terceiros</h3>
        <p>
          O website poderá conter ligações para websites de terceiros, incluindo parceiros, fornecedores e redes sociais.
        </p>
        <p>
          A SIG não é responsável pelo conteúdo, políticas ou práticas desses websites.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">8. Limitação de Responsabilidade</h3>
        <p>A SIG envida todos os esforços para manter as informações atualizadas e corretas.</p>
        <p>Todavia, não garante que:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>todas as informações estejam permanentemente atualizadas;</li>
          <li>o website esteja continuamente disponível;</li>
          <li>o website esteja totalmente livre de erros técnicos.</li>
        </ul>
        <p class="pt-1">
          A utilização das informações disponibilizadas é da responsabilidade do utilizador.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">9. Alterações</h3>
        <p>
          A SIG poderá alterar estes Termos de Uso a qualquer momento.
        </p>
        <p>
          A versão mais recente estará sempre disponível neste website.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">10. Lei Aplicável</h3>
        <p>
          Os presentes Termos de Uso são regidos pelas leis da República de Moçambique.
        </p>
        <p>
          Quaisquer litígios serão submetidos aos tribunais competentes da República de Moçambique, salvo disposição legal em contrário.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">11. Contactos</h3>
        <p>
          Para qualquer questão relacionada com estes Termos de Uso, poderá contactar a SIG através dos canais oficiais disponibilizados na página de Contactos do website.
        </p>
      </section>
    `;
  } else {
    title.innerText = "Política de Privacidade";
    if (icon) icon.setAttribute("data-lucide", "shield");
    body.innerHTML = `
      <p class="text-slate-200 font-medium">
        A SIG, SA – Serviços Integrados de Gestão Operacional, respeita a privacidade dos seus clientes, parceiros e visitantes.
      </p>
      <p>
        Esta Política de Privacidade explica como recolhemos, utilizamos, armazenamos e protegemos os dados pessoais obtidos através do website.
      </p>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">1. Dados Recolhidos</h3>
        <p>Dependendo do formulário utilizado, poderemos recolher:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>nome;</li>
          <li>telefone;</li>
          <li>endereço de email;</li>
          <li>cidade;</li>
          <li>empresa ou organização;</li>
          <li>tipo de cliente;</li>
          <li>informações relativas à solicitação de serviço;</li>
          <li>dados sobre viaturas;</li>
          <li>informações relativas a imóveis ou espaços;</li>
          <li>documentos enviados pelo utilizador;</li>
          <li>fotografias anexadas;</li>
          <li>qualquer outra informação fornecida voluntariamente.</li>
        </ul>
        <p class="pt-2">Também poderão ser recolhidos dados técnicos, como:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>endereço IP;</li>
          <li>tipo de navegador;</li>
          <li>sistema operativo;</li>
          <li>páginas visitadas;</li>
          <li>data e hora de acesso;</li>
          <li>cookies e tecnologias semelhantes.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">2. Finalidade da Recolha</h3>
        <p>Os dados recolhidos são utilizados para:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>responder a pedidos de informação;</li>
          <li>preparar propostas comerciais;</li>
          <li>prestar serviços solicitados;</li>
          <li>contactar clientes;</li>
          <li>melhorar os serviços da SIG;</li>
          <li>gerir comunicações;</li>
          <li>cumprir obrigações legais;</li>
          <li>prevenir fraude e utilização indevida do website;</li>
          <li>realizar análises estatísticas sobre a utilização do website.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">3. Base de Tratamento</h3>
        <p>Os dados são tratados com base em:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>consentimento do utilizador;</li>
          <li>execução de diligências pré-contratuais;</li>
          <li>cumprimento de obrigações legais;</li>
          <li>interesse legítimo da SIG na gestão da relação com clientes e parceiros.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">4. Partilha de Dados</h3>
        <p>A SIG poderá partilhar dados pessoais apenas quando necessário para a prestação dos serviços, incluindo com:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>oficinas parceiras;</li>
          <li>fornecedores;</li>
          <li>empresas de logística;</li>
          <li>empresas de manutenção;</li>
          <li>prestadores de serviços tecnológicos;</li>
          <li>empresas de alojamento do website;</li>
          <li>plataformas de gestão de formulários;</li>
          <li>autoridades públicas quando exigido por lei.</li>
        </ul>
        <p class="pt-1">
          A SIG procura garantir que todos os parceiros tratam os dados com níveis adequados de segurança e confidencialidade.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">5. Conservação dos Dados</h3>
        <p>
          Os dados pessoais serão conservados apenas pelo período necessário para cumprir as finalidades para as quais foram recolhidos ou pelo prazo exigido por lei.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">6. Segurança</h3>
        <p>A SIG adota medidas técnicas e organizacionais adequadas para proteger os dados pessoais contra:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>acesso não autorizado;</li>
          <li>perda;</li>
          <li>destruição;</li>
          <li>alteração;</li>
          <li>divulgação indevida.</li>
        </ul>
        <p class="pt-1">
          Apesar dos esforços de segurança, nenhuma transmissão pela Internet pode ser considerada absolutamente segura.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">7. Cookies</h3>
        <p>O website poderá utilizar cookies para:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>melhorar a experiência do utilizador;</li>
          <li>memorizar preferências;</li>
          <li>medir estatísticas de utilização;</li>
          <li>otimizar o desempenho do website.</li>
        </ul>
        <p class="pt-1">
          O utilizador poderá gerir ou desativar cookies nas definições do seu navegador.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">8. Google Analytics e Ferramentas Semelhantes</h3>
        <p>
          O website poderá utilizar ferramentas analíticas para compreender a utilização do website e melhorar os serviços disponibilizados.
        </p>
        <p>
          Estas ferramentas podem recolher informações estatísticas de forma automática.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">9. Direitos do Titular dos Dados</h3>
        <p>O utilizador poderá, nos termos da legislação aplicável:</p>
        <ul class="list-disc pl-6 space-y-1 text-slate-300">
          <li>solicitar acesso aos seus dados pessoais;</li>
          <li>solicitar a correção de dados incorretos;</li>
          <li>solicitar a eliminação dos seus dados quando legalmente aplicável;</li>
          <li>retirar o consentimento previamente concedido;</li>
          <li>solicitar limitação do tratamento;</li>
          <li>apresentar reclamação junto das autoridades competentes.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">10. Comunicações</h3>
        <p>
          Ao submeter um formulário, o utilizador autoriza a SIG a contactá-lo através de telefone, email, WhatsApp ou outros meios adequados relativamente ao pedido efetuado.
        </p>
        <p>
          A SIG não enviará comunicações promocionais sem fundamento legal ou consentimento, quando este seja exigido.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">11. Alterações à Política de Privacidade</h3>
        <p>
          Esta Política poderá ser alterada periodicamente.
        </p>
        <p>
          A versão mais recente estará sempre disponível neste website.
        </p>
      </section>

      <section class="space-y-2">
        <h3 class="text-base font-bold text-white font-display">12. Contactos</h3>
        <p>
          Para exercer qualquer direito relacionado com os seus dados pessoais ou esclarecer dúvidas sobre esta Política de Privacidade, o utilizador poderá contactar a SIG através dos contactos oficiais disponibilizados no website.
        </p>
      </section>
    `;
  }

  // Reload lucide icons in modal
  if (window.hasOwnProperty("lucide")) {
    try {
      (window as any).lucide.createIcons();
    } catch (e) {}
  }

  overlay.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("scale-95", "opacity-0");
  }, 10);
}

export function closeLegalModal() {
  const overlay = document.getElementById("legal-modal-overlay");
  const modal = document.getElementById("legal-modal-container");
  if (overlay && modal) {
    modal.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 300);
  }
}

export function openSuccessModal(orderId: string, clientName: string) {
  const overlay = document.getElementById("success-modal-overlay");
  const modal = document.getElementById("success-modal");
  const clientNameEl = document.getElementById("success-client-name");
  const ticketIdEl = document.getElementById("success-ticket-id");

  if (!overlay || !modal) return;

  if (clientNameEl) clientNameEl.innerText = clientName;
  if (ticketIdEl) ticketIdEl.innerText = orderId;

  overlay.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("scale-95", "opacity-0");
  }, 10);
}

export function closeSuccessModal() {
  const overlay = document.getElementById("success-modal-overlay");
  const modal = document.getElementById("success-modal");
  if (overlay && modal) {
    modal.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 300);
  }
}

export function setupModals(onSelectService: (pageId: string) => void) {
  // Service selector events
  const closeServiceBtn = document.getElementById("close-service-selector");
  const cancelServiceBtn = document.getElementById("cancel-service-selector");
  const serviceOverlay = document.getElementById("service-selector-overlay");

  const closeService = () => {
    closeServiceSelectorModal();
  };

  if (closeServiceBtn) closeServiceBtn.addEventListener("click", closeService);
  if (cancelServiceBtn) cancelServiceBtn.addEventListener("click", closeService);
  if (serviceOverlay) {
    serviceOverlay.addEventListener("click", (e) => {
      if (e.target === serviceOverlay) {
        closeService();
      }
    });
  }

  const selectorButtons = document.querySelectorAll("[data-select-service]");
  selectorButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const target = e.currentTarget as HTMLElement;
      const serviceId = target.getAttribute("data-select-service");
      if (serviceId) {
        closeService();
        onSelectService(serviceId);
      }
    });
  });

  // Legal modal events
  const closeLegalBtn = document.getElementById("close-legal-modal");
  const confirmLegalBtn = document.getElementById("confirm-legal-modal");
  const legalOverlay = document.getElementById("legal-modal-overlay");

  const closeLegal = () => {
    closeLegalModal();
  };

  if (closeLegalBtn) closeLegalBtn.addEventListener("click", closeLegal);
  if (confirmLegalBtn) confirmLegalBtn.addEventListener("click", closeLegal);
  if (legalOverlay) {
    legalOverlay.addEventListener("click", (e) => {
      if (e.target === legalOverlay) {
        closeLegal();
      }
    });
  }

  // Success modal events
  const closeSuccessBtn = document.getElementById("close-success-modal");
  const concludeSuccessBtn = document.getElementById("btn-conclude-success");
  const successOverlay = document.getElementById("success-modal-overlay");

  const closeSuccess = () => {
    closeSuccessModal();
  };

  if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeSuccess);
  if (concludeSuccessBtn) concludeSuccessBtn.addEventListener("click", closeSuccess);
  if (successOverlay) {
    successOverlay.addEventListener("click", (e) => {
      if (e.target === successOverlay) {
        closeSuccess();
      }
    });
  }

  // Global triggers
  window.addEventListener("open-service-selector", () => {
    openServiceSelectorModal();
  });
  window.addEventListener("open-legal-modal", (e: Event) => {
    const customEvent = e as CustomEvent<"terms" | "privacy">;
    if (customEvent.detail) {
      openLegalModal(customEvent.detail);
    }
  });
}

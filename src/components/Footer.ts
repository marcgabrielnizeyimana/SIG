export function getFooterHtml(): string {
  const currentYear = new Date().getFullYear();

  return `
    <footer class="bg-slate-900 text-slate-300 font-sans border-t border-slate-850" id="sig-footer">
      <!-- Top Banner: Corporate Value -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-800/60">
        <div class="md:flex md:items-center md:justify-between">
          <div class="max-w-xl">
            <h2 class="text-xl font-bold tracking-tight text-white font-display sm:text-2xl">
              “Nós gerimos a complexidade por si.”
            </h2>
            <p class="mt-2 text-sm text-slate-400">
              Liberte a sua equipa corporativa de burocracias e processos logísticos morosos. 
              A SIG coordena frotas, compras regionais, imóveis e instalações físicas de forma integrada.
            </p>
          </div>
          <div class="mt-6 md:mt-0 flex gap-4">
            <button
              id="footer-btn-contact"
              data-footer-nav="contact"
              class="text-xs font-bold uppercase tracking-wider px-5 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition cursor-pointer"
            >
              Fale Connosco
            </button>
            <button
              id="footer-btn-service"
              class="text-xs font-bold uppercase tracking-wider px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              Solicitar Serviço
            </button>
          </div>
        </div>
      </div>

      <!-- Main Grid Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Company Intro & Domains -->
        <div class="space-y-4 font-sans" id="footer-comp-info">
          <div class="flex items-center space-x-3">
            <img
              src="/assets/images/logo_oficial.png"
              alt="SIG Logo Oficial"
              class="object-contain rounded-xl shadow-sm bg-white select-none flex-shrink-0 w-12 h-12"
              referrerpolicy="no-referrer"
            />
            <div class="flex flex-col">
              <span class="font-extrabold text-2xl tracking-tighter text-white font-display leading-none">
                SIG
              </span>
              <span class="text-[10px] font-bold text-blue-400 uppercase tracking-wider mt-1">
                Serviços Integrados de Gestão Operacional
              </span>
            </div>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed">
            SIG — Serviços Integrados de Gestão Operacional. Empresa moçambicana orientada para soluções integradas em facilitação profissional, procurement regional e gestão integrada de frotas e imóveis.
          </p>
        </div>

        <!-- Pillars Links -->
        <div class="space-y-4" id="footer-pillars-links">
          <h3 class="text-white font-bold text-xs tracking-widest uppercase font-display">Pilares Operacionais</h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <button data-footer-nav="auto_concierge" class="hover:text-blue-400 transition text-left flex items-center cursor-pointer">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Care Auto
              </button>
            </li>
            <li>
              <button data-footer-nav="procurement" class="hover:text-blue-400 transition text-left flex items-center cursor-pointer">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Procurement & Logística
              </button>
            </li>
            <li>
              <button data-footer-nav="property_mgmt" class="hover:text-blue-400 transition text-left flex items-center cursor-pointer">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Gestão de Imóveis
              </button>
            </li>
            <li>
              <button data-footer-nav="business_hub" class="hover:text-blue-400 transition text-left flex items-center cursor-pointer">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Day Offices & Hub
              </button>
            </li>
          </ul>
        </div>

        <!-- Institutional Directory -->
        <div class="space-y-4" id="footer-emails">
          <h3 class="text-white font-bold text-xs tracking-widest uppercase font-display">Contactos Directos</h3>
          <div class="space-y-3 text-xs font-mono">
            <div class="flex items-center space-x-2 text-slate-300">
              <i data-lucide="mail" class="w-4 h-4 text-blue-400 flex-shrink-0"></i>
              <span>Geral: <a href="mailto:info@opssig.com" class="hover:text-white underline font-semibold text-white">info@opssig.com</a></span>
            </div>
            <div class="flex items-center space-x-2 text-slate-300">
              <i data-lucide="mail" class="w-4 h-4 text-blue-400 flex-shrink-0"></i>
              <span>Care Auto: <a href="mailto:careauto@opssig.com" class="hover:text-white underline font-semibold text-white">careauto@opssig.com</a></span>
            </div>
          </div>
        </div>

        <!-- Sede / Localizacao -->
        <div class="space-y-4" id="footer-location-office">
          <h3 class="text-white font-bold text-xs tracking-widest uppercase font-display">Central de Operações</h3>
          <ul class="space-y-3 text-xs leading-relaxed text-slate-400 font-sans font-normal">
            <li class="flex items-start space-x-2">
              <i data-lucide="map-pin" class="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5"></i>
              <span>
                Caniço Mall, 008, Rua Gare de Mercadorias, Polana Caniço A, Maputo
              </span>
            </li>
            <li class="flex flex-col space-y-1">
              <div class="flex items-center space-x-2">
                <i data-lucide="phone" class="w-4 h-4 text-blue-400 flex-shrink-0"></i>
                <span>Chamadas: <a href="tel:+258878798922" class="text-white hover:underline font-mono">+258 87 879 8922</a></span>
              </div>
              <div class="flex items-center space-x-2">
                <i data-lucide="message-circle" class="w-4 h-4 text-emerald-400 flex-shrink-0"></i>
                <span>WhatsApp: <a href="https://wa.me/258829445678" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline font-mono">+258 82 944 5678</a></span>
              </div>
            </li>
            <li class="flex items-center space-x-2">
              <i data-lucide="clock" class="w-4 h-4 text-blue-400 flex-shrink-0"></i>
              <span>
                Seg a Sex: 07:30 - 17:30
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Social Media Row at Bottom of Page in Official Colors -->
      <div class="bg-slate-900 border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span class="text-xs font-bold text-white uppercase tracking-wider block font-display">Conecte-se às Nossas Redes Sociais</span>
            <p class="text-xs text-slate-400 mt-1">Acompanhe as nossas novidades, operações e facilitação institucional em tempo real.</p>
          </div>
          <div class="flex items-center space-x-3.5">
            <a
              href="https://www.facebook.com/profile.php?id=61590807086338"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold transition shadow-md shadow-[#1877F2]/25"
              title="SIG no Facebook"
            >
              <i data-lucide="facebook" class="w-4 h-4 fill-current"></i>
              <span>Facebook</span>
            </a>

            <a
              href="https://www.instagram.com/sig.oficial0?igsh=ZTV6NWo3MDd0NDZz"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white text-xs font-bold transition shadow-md shadow-[#dc2743]/25"
              title="SIG no Instagram"
            >
              <i data-lucide="instagram" class="w-4 h-4"></i>
              <span>Instagram</span>
            </a>

            <a
              href="https://www.linkedin.com/company/sigmz"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold transition shadow-md shadow-[#0A66C2]/25"
              title="SIG no LinkedIn"
            >
              <i data-lucide="linkedin" class="w-4 h-4 fill-current"></i>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright -->
      <div class="bg-slate-950 py-6 border-t border-slate-900 text-center text-xs text-slate-500" id="footer-bottom">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:flex md:items-center md:justify-between gap-4">
          <p>© ${currentYear} SIG, SA. Todos os direitos reservados. Moçambique.</p>
          
          <div class="flex items-center justify-center space-x-6 my-3 md:my-0 text-slate-400 font-medium">
            <button
              id="footer-btn-terms"
              class="hover:text-blue-400 hover:underline transition cursor-pointer"
            >
              Termos de Uso
            </button>
            <span>•</span>
            <button
              id="footer-btn-privacy"
              class="hover:text-blue-400 hover:underline transition cursor-pointer"
            >
              Política de Privacidade
            </button>
          </div>

          <p class="text-[10px] tracking-widest uppercase font-semibold text-slate-600">
            Conveniência • Organização • Transparência • Eficiência
          </p>
        </div>
      </div>
    </footer>
  `;
}

export function setupFooter(onNavigate: (pageId: string) => void, onOpenLegal: (type: "terms" | "privacy") => void, onOpenService: () => void) {
  // Navigation
  const navButtons = document.querySelectorAll("[data-footer-nav]");
  navButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const target = e.currentTarget as HTMLElement;
      const pageId = target.getAttribute("data-footer-nav");
      if (pageId) {
        onNavigate(pageId);
      }
    });
  });

  // Service Selector
  const serviceBtn = document.getElementById("footer-btn-service");
  if (serviceBtn) {
    serviceBtn.addEventListener("click", () => {
      onOpenService();
    });
  }

  // Legal Modals
  const termsBtn = document.getElementById("footer-btn-terms");
  const privacyBtn = document.getElementById("footer-btn-privacy");

  if (termsBtn) {
    termsBtn.addEventListener("click", () => {
      onOpenLegal("terms");
    });
  }

  if (privacyBtn) {
    privacyBtn.addEventListener("click", () => {
      onOpenLegal("privacy");
    });
  }
}

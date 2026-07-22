import { SERVICES_DATA } from "../data";

export function getAutoConciergeHtml(): string {
  const data = SERVICES_DATA.auto_concierge;
  
  const CAROUSEL_IMAGES = [
    {
      src: "/assets/images/auto-concierge-slide-1.png",
      alt: "SIG Care Auto - Gestão Integrada de Sinistros e Assistência Automóvel"
    },
    {
      src: "/assets/images/auto-concierge-slide-2.png",
      alt: "SIG Care Auto - Logística, Transporte e Entrega de Viaturas em Maputo"
    },
    {
      src: "/assets/images/auto-concierge-slide-3.png",
      alt: "SIG Care Auto - Manutenção Preventiva e Apoio Técnico de Veículos"
    },
    {
      src: "/assets/images/auto-concierge-slide-4.png",
      alt: "SIG Care Auto - Reboque e Assistência Rodoviária de Viaturas 24 horas"
    },
    {
      src: "/assets/images/auto-concierge-slide-5.png",
      alt: "SIG Care Auto - Inspeção, Auditoria e Supervisão de Oficinas Mecânicas"
    }
  ];

  const carouselSlides = CAROUSEL_IMAGES.map((item, index) => {
    return `
      <img
        src="${item.src}"
        alt="${item.alt}"
        class="carousel-slide absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${index === 0 ? "" : "opacity-0"}"
        referrerpolicy="no-referrer"
      />
    `;
  }).join("");

  const carouselIndicators = CAROUSEL_IMAGES.map((_, index) => {
    return `
      <button
        data-slide-idx="${index}"
        class="carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
          index === 0 
            ? "bg-blue-500 w-4" 
            : "bg-white/50 hover:bg-white"
        }"
        aria-label="Ir para slide ${index + 1}"
      ></button>
    `;
  }).join("");

  const featuresHtml = data.features.map(feat => {
    return `
      <div class="flex items-start space-x-2 text-xs sm:text-sm">
        <i data-lucide="check" class="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0"></i>
        <span class="text-slate-700 leading-relaxed font-light">${feat}</span>
      </div>
    `;
  }).join("");

  return `
    <div class="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="auto-concierge-page">
      <!-- 1. Header Banner -->
      <section 
        class="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="auto-banner"
        style="background-image: url('/assets/images/capa-care-auto.png')"
      >
        <div class="absolute inset-0 bg-slate-950/65 pointer-events-none"></div>
        <div class="max-w-4xl mx-auto space-y-4 relative z-10">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display">
            Care Auto SIG
          </h1>
          <p class="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            ${data.tagline}
          </p>
        </div>
      </section>

      <!-- 1.1 New Photo-inspired Hero Section with Mechanical Assembly Simulation -->
      <section class="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-hidden" id="auto-photo-hero">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6 text-left">
            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              O teu carro tem um problema.<br />
              <span class="text-blue-600">O teu tempo não.</span>
            </h2>
            <p class="text-sm sm:text-base lg:text-lg text-slate-600 font-light leading-relaxed max-w-xl font-sans">
              Gerir oficinas, procurar peças, acompanhar reparações — isso consome tempo e energia que devia estar noutro sítio. A SIG Care Auto trata de tudo isso por ti de forma supervisionada e com auditoria técnica rigorosa.
            </p>
            <div class="pt-2">
              <button
                id="btn-open-auto-modal-hero"
                class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
              >
                <span>SUBMETER PEDIDO</span>
                <div class="group-hover:rotate-180 transition-transform duration-500">
                  <i data-lucide="wrench" class="w-4 h-4 text-white"></i>
                </div>
              </button>
            </div>
          </div>

          <div class="lg:col-span-5 relative">
            <!-- Assembly Simulation Interactive Frame -->
            <div class="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-100 bg-slate-950">
              <!-- Slideshow wrapper -->
              <div class="w-full h-full relative" id="auto-carousel-wrapper">
                ${carouselSlides}
              </div>

              <!-- Carousel Navigation Indicators -->
              <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-25 flex space-x-2 bg-slate-900/60 backdrop-blur-sm px-3 py-1.5 rounded-full pointer-events-auto">
                ${carouselIndicators}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Educational / Audit Position -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8" id="auto-details">
        <div class="space-y-6 text-center">
          <span class="text-xs uppercase font-bold tracking-widest font-mono text-blue-600 block">Como funciona o nosso serviço</span>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug font-display">
            Nós não somos uma oficina mecânica.
          </h3>
          
          <div class="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl text-xs sm:text-sm text-slate-700 shadow-sm leading-relaxed text-left space-y-2 max-w-2xl mx-auto">
            <div class="flex items-center space-x-2 text-amber-600 font-bold">
              <i data-lucide="alert-triangle" class="w-5 h-5 flex-shrink-0"></i>
              <span class="font-display">Nota de Posicionamento Importante</span>
            </div>
            <p class="font-light">
              A SIG actua estritamente como a sua <strong>Gestora e Facilitadora Logística Auto</strong>. Não operamos calhas ou elevadores mecânicos próprios. Em vez disso, coordenamos, auditamos e inspecionamos o trabalho de oficinas parceiras referenciadas e de técnicos certificados em Maputo e através de parceiros e redes de fornecimento internacionais.
            </p>
          </div>

          <p class="text-slate-600 text-sm leading-relaxed font-light max-w-2xl mx-auto">
            ${data.description}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-4">
            ${featuresHtml}
          </div>

          <div class="pt-8 text-center">
            <button
              id="btn-open-auto-modal-footer"
              class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
            >
              <span>Submeter Pedido</span>
              <div class="group-hover:rotate-180 transition-transform duration-500">
                <i data-lucide="wrench" class="w-4 h-4 text-white"></i>
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- Form Popup Modal -->
      <div 
        id="auto-modal-overlay" 
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto hidden"
      >
        <div 
          id="auto-modal-container"
          class="bg-white rounded-3xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl scale-95 opacity-0 transition-all duration-300"
        >
          <!-- Close button -->
          <button 
            type="button"
            id="btn-close-auto-modal"
            class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
          >
            <span class="sr-only">Fechar</span>
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>

          <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
            <i data-lucide="car" class="w-5 h-5 text-blue-600"></i>
            <span>Solicitar Serviço Automóvel</span>
          </h3>

          <div id="auto-error-alert" class="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2 shadow-sm hidden">
            <i data-lucide="alert-triangle" class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"></i>
            <span id="auto-error-text">Ocorreu um erro.</span>
          </div>

          <form id="auto-concierge-form" class="space-y-5 text-xs sm:text-sm font-sans">
            
            <!-- Client Info Group -->
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">1. Dados do Requerente</h4>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Nome Completo / Empresa *</label>
                  <input
                    type="text"
                    name="clientName"
                    placeholder="Ex: Rui Tembe"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Contacto Telefónico (WhatsApp) *</label>
                  <input
                    type="tel"
                    name="clientPhone"
                    placeholder="Ex: +258 84 123 4567"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Email Profissional *</label>
                  <input
                    type="email"
                    name="clientEmail"
                    placeholder="Ex: rui@empresa.co.mz"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Cidade *</label>
                  <select
                    name="clientCity"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="Maputo">Maputo</option>
                    <option value="Matola">Matola</option>
                    <option value="Beira">Beira</option>
                    <option value="Nampula">Nampula</option>
                    <option value="Outra">Outra</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1.5">Tipo de Cliente</label>
                <div class="flex flex-wrap gap-4 pt-1">
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="particular"
                      checked
                      class="text-blue-600 border-slate-300 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">Particular</span>
                  </label>
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="empresa"
                      class="text-blue-600 border-slate-300 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">Empresa</span>
                  </label>
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="ong"
                      class="text-blue-600 border-slate-300 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">ONG</span>
                  </label>
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="outro"
                      class="text-blue-600 border-slate-300 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">Outro</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Vehicle parameters group -->
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">2. Especificações da Viatura</h4>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Marca da Viatura *</label>
                  <input
                    type="text"
                    name="vehicleMake"
                    placeholder="Ex: Toyota, Ford, Nissan"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Modelo *</label>
                  <input
                    type="text"
                    name="vehicleModel"
                    placeholder="Ex: Hilux D4D, Ranger, Patrol"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Ano de Fabrico</label>
                  <input
                    type="text"
                    name="vehicleYear"
                    placeholder="Ex: 2021"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Quilometragem (Aprox.)</label>
                  <input
                    type="text"
                    name="vehicleMileage"
                    placeholder="Ex: 85.000 km"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Serviço Pretendido</label>
                  <select
                    name="preferredService"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="diagnóstico">Diagnóstico Técnico Detalhado</option>
                    <option value="reparacao_e_revisao">Reparação Corretiva & Revisão Anual</option>
                    <option value="peças_rsa">Fornecimento e Importação de Peças (Internacional)</option>
                    <option value="manutencao_preventiva">Manutenção Preventiva de Frotas</option>
                    <option value="avaliacao_pre_compra">Avaliação e Inspeção Pré-compra</option>
                    <option value="outro">Outro Serviço Especializado</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Urgência Logística</label>
                  <select
                    name="urgency"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="baixa">Baixa (Planeamento com Tempo)</option>
                    <option value="media" selected>Média (A resolver esta semana)</option>
                    <option value="alta">Alta (Viatura imobilizada com urgência)</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1.5">A viatura pode circular com segurança?</label>
                <div class="flex flex-wrap gap-4 pt-1">
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="canCirculate"
                      value="true"
                      checked
                      class="text-blue-600 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">Sim (Valet pode conduzir para diagnóstico)</span>
                  </label>
                  <label class="inline-flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="canCirculate"
                      value="false"
                      class="text-blue-600 focus:ring-0 cursor-pointer"
                    />
                    <span class="font-medium">Não (Requer Reboque)</span>
                  </label>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Descrição do Problema / Peças a Adquirir *</label>
                <textarea
                  rows="3"
                  name="issueDescription"
                  placeholder="Indique ruídos, sintomas, histórico recente ou os números das peças originais se os possuir."
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                  required
                ></textarea>
              </div>
            </div>

            <!-- Consent check -->
            <div class="flex items-start space-x-2.5 pb-2">
              <input
                type="checkbox"
                name="consent"
                id="auto-consent"
                class="mt-1 h-4 w-4 text-blue-600 border-slate-300 focus:ring-0 rounded bg-slate-50 cursor-pointer"
                required
              />
              <label htmlFor="auto-consent" class="text-[11px] sm:text-xs text-slate-500 select-none leading-relaxed cursor-pointer font-light">
                Autorizo explicitamente a SIG, SA a processar estes dados operacionais e a partilhá-los estritamente com os parceiros técnicos avaliados com o intuito de estruturar a minha cotação de serviços.
              </label>
            </div>

            <button
              type="submit"
              id="auto-submit-btn"
              class="w-full py-3.5 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
            >
              <span>Submeter</span>
            </button>

          </form>
        </div>
      </div>
    </div>
  `;
}

export function setupAutoConcierge(onSuccess: (data: { orderId: string; clientName: string }) => void) {
  // Carousel functionality
  const slides = document.querySelectorAll(".carousel-slide");
  const indicators = document.querySelectorAll(".carousel-indicator");
  let currentSlide = 0;
  let carouselInterval: any = null;

  const showSlide = (idx: number) => {
    slides.forEach((slide, index) => {
      if (index === idx) {
        slide.classList.remove("opacity-0");
      } else {
        slide.classList.add("opacity-0");
      }
    });

    indicators.forEach((ind, index) => {
      if (index === idx) {
        ind.className = "carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-blue-500 w-4";
      } else {
        ind.className = "carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-white/50 hover:bg-white";
      }
    });

    currentSlide = idx;
  };

  const startCarousel = () => {
    if (carouselInterval) clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
      if (slides.length === 0) return;
      const next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }, 4500);
  };

  if (slides.length > 0) {
    startCarousel();
    indicators.forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-slide-idx") || "0", 10);
        showSlide(idx);
        startCarousel(); // reset timer on manual click
      });
    });
  }

  // Modal display functionality
  const openHeroBtn = document.getElementById("btn-open-auto-modal-hero");
  const openFooterBtn = document.getElementById("btn-open-auto-modal-footer");
  const closeBtn = document.getElementById("btn-close-auto-modal");
  const overlay = document.getElementById("auto-modal-overlay");
  const container = document.getElementById("auto-modal-container");

  const openModal = () => {
    if (overlay && container) {
      overlay.classList.remove("hidden");
      setTimeout(() => {
        container.classList.remove("scale-95", "opacity-0");
      }, 10);
    }
  };

  const closeModal = () => {
    if (overlay && container) {
      container.classList.add("scale-95", "opacity-0");
      setTimeout(() => {
        overlay.classList.add("hidden");
      }, 300);
    }
  };

  if (openHeroBtn) openHeroBtn.addEventListener("click", openModal);
  if (openFooterBtn) openFooterBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal();
      }
    });
  }

  // Form submission
  const form = document.getElementById("auto-concierge-form") as HTMLFormElement;
  const submitBtn = document.getElementById("auto-submit-btn");
  const errorAlert = document.getElementById("auto-error-alert");
  const errorText = document.getElementById("auto-error-text");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorAlert) errorAlert.classList.add("hidden");
      
      const formData = new FormData(form);
      const payload: any = {};
      formData.forEach((value, key) => {
        if (key === "canCirculate") {
          payload[key] = value === "true";
        } else {
          payload[key] = value;
        }
      });
      
      // Explicitly check consent
      const consentChecked = (document.getElementById("auto-consent") as HTMLInputElement)?.checked;
      if (!consentChecked) {
        if (errorAlert && errorText) {
          errorText.innerText = "É necessário consentir o contacto operacional da SIG para submeter o seu pedido.";
          errorAlert.classList.remove("hidden");
        }
        return;
      }

      payload.type = "auto_concierge";

      if (submitBtn) {
        submitBtn.setAttribute("disabled", "true");
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>A Processar e Analisar...</span>
        `;
      }

      try {
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const resData = await response.json();

        if (response.ok && resData.success) {
          form.reset();
          closeModal();
          onSuccess({
            orderId: resData.orderId,
            clientName: payload.clientName
          });
        } else {
          if (errorAlert && errorText) {
            errorText.innerText = resData.error || "Ocorreu um erro ao submeter o seu pedido. Tente novamente.";
            errorAlert.classList.remove("hidden");
          }
        }
      } catch (err) {
        console.error("Auto Concierge submission failed:", err);
        if (errorAlert && errorText) {
          errorText.innerText = "Não foi possível contactar o servidor local da SIG. Por favor, verifique a sua ligação.";
          errorAlert.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.removeAttribute("disabled");
          submitBtn.innerHTML = "<span>Submeter</span>";
        }
      }
    });
  }

  // Global trigger
  window.addEventListener("open-auto-concierge-modal", () => {
    openModal();
  });
}

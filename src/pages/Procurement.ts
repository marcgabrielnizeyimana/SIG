import { SERVICES_DATA } from "../data";

export function getProcurementHtml(): string {
  const data = SERVICES_DATA.procurement;

  const CAROUSEL_IMAGES = [
    {
      src: "/assets/images/procurement-slide-1.png",
      alt: "SIG Procurement - Fornecimento Global, Cotações e Importação de Peças"
    },
    {
      src: "/assets/images/procurement-slide-2.png",
      alt: "SIG Procurement - Otimização de Processos de Compra e Abastecimento de Empresas"
    },
    {
      src: "/assets/images/procurement-slide-3.png",
      alt: "SIG Procurement - Desembaraço Aduaneiro e Logística de Peças em Moçambique"
    },
    {
      src: "/assets/images/procurement-slide-4.png",
      alt: "SIG Procurement - Cadeia de Abastecimento Transparente e Rápida de Peças Industriais"
    },
    {
      src: "/assets/images/procurement-slide-5.png",
      alt: "SIG Procurement - Distribuição Integrada e Entrega Direta de Peças Mecânicas"
    }
  ];

  const carouselSlides = CAROUSEL_IMAGES.map((item, index) => {
    return `
      <img
        src="${item.src}"
        alt="${item.alt}"
        class="proc-carousel-slide absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${index === 0 ? "" : "opacity-0"}"
        referrerpolicy="no-referrer"
      />
    `;
  }).join("");

  const carouselIndicators = CAROUSEL_IMAGES.map((_, index) => {
    return `
      <button
        data-proc-slide-idx="${index}"
        class="proc-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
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
    <div class="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="procurement-pillar-page">
      <!-- Header Banner -->
      <section 
        class="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="procurement-banner"
        style="background-image: url('/assets/images/capa-empresa.png')"
      >
        <div class="absolute inset-0 bg-slate-950/65 pointer-events-none"></div>
        <div class="max-w-4xl mx-auto space-y-4 relative z-10">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display">
            Fornecimento e Logística Integrada
          </h1>
          <p class="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            ${data.tagline}
          </p>
        </div>
      </section>

      <!-- 1.1 New Photo-inspired Hero Section with Cargo Assembly & Transit Animation -->
      <section class="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-hidden" id="procurement-photo-hero">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6 text-left">
            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              A tua empresa precisa de peças.<br />
              <span class="text-blue-600">A tua operação não pode parar.</span>
            </h2>
            <p class="text-sm sm:text-base lg:text-lg text-slate-600 font-light leading-relaxed max-w-xl font-sans">
              Fornecimento global, cotações complexas e desembaraço aduaneiro moroso — importamos de qualquer origem com total transparência e entrega rápida diretamente nas tuas mãos.
            </p>
            <div class="pt-2">
              <button
                id="btn-open-proc-modal-hero"
                class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
              >
                <span>SUBMETER PEDIDO</span>
                <div class="group-hover:translate-x-1 transition-transform">
                  <i data-lucide="truck" class="w-4 h-4 text-white"></i>
                </div>
              </button>
            </div>
          </div>

          <div class="lg:col-span-5 relative">
            <!-- Sourcing Assembly Frame -->
            <div class="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-100 bg-slate-950">
              <!-- Slideshow wrapper -->
              <div class="w-full h-full relative" id="proc-carousel-wrapper">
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

      <!-- Sourcing details visual block -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-center" id="procurement-details">
        <div class="space-y-6">
          <span class="text-xs uppercase font-bold tracking-widest font-mono text-blue-600 block">Eficiência nas Importações</span>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug font-display">
            Consolidação de Encomendas & Hub de Fornecimento
          </h3>
          <p class="text-slate-600 text-sm leading-relaxed font-light max-w-2xl mx-auto">
            ${data.description}
          </p>

          <div class="bg-white p-6 rounded-xl border border-slate-200 text-xs sm:text-sm leading-relaxed text-left space-y-3 shadow-sm max-w-2xl mx-auto font-sans">
            <span class="font-bold text-slate-800 block text-sm">Canais Internacionais e Transfronteiriços:</span>
            <p class="text-slate-600 font-light">
              Muitos equipamentos técnicos especializados, geradores, bombas de sucção e materiais informáticos industriais são de difícil acesso ou extremamente sobrevalorizados em Moçambique. A SIG opera compras assistidas diretamente em showrooms autorizados no estrangeiro, retém e consolida volumes em armazéns de trânsito estratégicos, minimizando assim custos aduaneiros e prazos de transporte.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-4">
            ${featuresHtml}
          </div>

          <div class="pt-8 text-center">
            <button
              id="btn-open-proc-modal-footer"
              class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
            >
              <span>Submeter Pedido</span>
              <div class="group-hover:translate-x-1 transition-transform">
                <i data-lucide="truck" class="w-4 h-4 text-white"></i>
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- Form Popup Modal -->
      <div 
        id="proc-modal-overlay" 
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto hidden"
      >
        <div 
          id="proc-modal-container"
          class="bg-white rounded-3xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl scale-95 opacity-0 transition-all duration-300"
        >
          <!-- Close button -->
          <button 
            type="button"
            id="btn-close-proc-modal"
            class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
          >
            <span class="sr-only">Fechar</span>
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>

          <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
            <i data-lucide="briefcase" class="w-5 h-5 text-blue-600"></i>
            <span>Pedido de Fornecimento & Cotação</span>
          </h3>

          <div id="proc-error-alert" class="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2 hidden">
            <i data-lucide="alert-triangle" class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"></i>
            <span id="proc-error-text">Ocorreu um erro.</span>
          </div>

          <form id="procurement-form" class="space-y-5 text-xs sm:text-sm font-sans">
            
            <!-- Requester Details -->
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">1. Identificação Operacional</h4>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Nome de Contacto / Titular *</label>
                  <input
                    type="text"
                    name="clientName"
                    placeholder="Ex: Marta Chauque"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Empresa / ONG (Se aplicável)</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Ex: Save the Animals"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Telemóvel (WhatsApp) *</label>
                  <input
                    type="tel"
                    name="clientPhone"
                    placeholder="Ex: +258 87 999 1010"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Email Corporativo *</label>
                  <input
                    type="email"
                    name="clientEmail"
                    placeholder="Ex: marta@chauque.co.mz"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Cidade de Destino final *</label>
                  <select
                    name="clientCity"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="Maputo">Maputo</option>
                    <option value="Beira">Beira (Sofala)</option>
                    <option value="Matola">Matola</option>
                    <option value="Nampula">Nampula</option>
                    <option value="Nacala">Nacala</option>
                    <option value="Tete">Tete</option>
                    <option value="Pemba">Pemba (Cabo Delgado)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Entidade</label>
                  <select
                    name="clientType"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="empresa">Empresa Consorciada (PME / S.A.)</option>
                    <option value="ong">Organização Não-Governamental (ONG)</option>
                    <option value="particular">Particular / Profissional Independente</option>
                    <option value="outro">Outro Modelo</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Fornecimento Details -->
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">2. Especificação do Produto</h4>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Produto ou Material Pretendido *</label>
                  <input
                    type="text"
                    name="productDescription"
                    placeholder="Ex: Geradores Inversores 5KVA, Peças Hidráulicas"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Quantidade Desejada *</label>
                  <input
                    type="text"
                    name="quantity"
                    placeholder="Ex: 3 unidades, 50 metros"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Origem Preferida de Fornecimento</label>
                  <select
                    name="preferredCountry"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="Internacional" selected>Internacional (Parcerias Globais)</option>
                    <option value="Moçambique">Moçambique (Mercado Nacional)</option>
                    <option value="Outro">Outra Origem Específica</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Prazo Estimado de Entrega *</label>
                  <input
                    type="text"
                    name="desiredDeadline"
                    placeholder="Ex: Até 15 de Junho"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Orçamento Estimado (Opcional, em MZN ou USD)</label>
                <input
                  type="text"
                  name="estimatedBudget"
                  placeholder="Ex: 4.500 USD"
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Especificações Técnicas / Observações</label>
                <textarea
                  rows="3"
                  name="observations"
                  placeholder="Detalhar as marcas preferidas, códigos de referência, voltagem necessária, e se necessita de transporte com seguro ativo."
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                ></textarea>
              </div>
            </div>

            <!-- Consent and terms -->
            <div class="flex items-start space-x-2.5 pb-2">
              <input
                type="checkbox"
                name="consent"
                id="proc-consent"
                class="mt-1 h-4 w-4 text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                required
              />
              <label htmlFor="proc-consent" class="text-[11px] sm:text-xs text-slate-500 leading-relaxed select-none cursor-pointer font-light font-sans">
                Confirmo que as quantidades e especificações aqui prestadas são verídicas e autorizo a SIG, SA a processar cotações internacionais em meu nome.
              </label>
            </div>

            <button
              type="submit"
              id="proc-submit-btn"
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

export function setupProcurement(onSuccess: (data: { orderId: string; clientName: string }) => void) {
  // Carousel functionality
  const slides = document.querySelectorAll(".proc-carousel-slide");
  const indicators = document.querySelectorAll(".proc-carousel-indicator");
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
        ind.className = "proc-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-blue-500 w-4";
      } else {
        ind.className = "proc-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-white/50 hover:bg-white";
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
        const idx = parseInt(btn.getAttribute("data-proc-slide-idx") || "0", 10);
        showSlide(idx);
        startCarousel(); // reset timer on manual click
      });
    });
  }

  // Modal display functionality
  const openHeroBtn = document.getElementById("btn-open-proc-modal-hero");
  const openFooterBtn = document.getElementById("btn-open-proc-modal-footer");
  const closeBtn = document.getElementById("btn-close-proc-modal");
  const overlay = document.getElementById("proc-modal-overlay");
  const container = document.getElementById("proc-modal-container");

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
  const form = document.getElementById("procurement-form") as HTMLFormElement;
  const submitBtn = document.getElementById("proc-submit-btn");
  const errorAlert = document.getElementById("proc-error-alert");
  const errorText = document.getElementById("proc-error-text");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorAlert) errorAlert.classList.add("hidden");
      
      const formData = new FormData(form);
      const payload: any = {};
      formData.forEach((value, key) => {
        payload[key] = value;
      });
      
      // Explicitly check consent
      const consentChecked = (document.getElementById("proc-consent") as HTMLInputElement)?.checked;
      if (!consentChecked) {
        if (errorAlert && errorText) {
          errorText.innerText = "É necessário consentir o processamento logístico da SIG para avançar.";
          errorAlert.classList.remove("hidden");
        }
        return;
      }

      payload.type = "procurement";

      if (submitBtn) {
        submitBtn.setAttribute("disabled", "true");
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>A Procurar Fornecedores...</span>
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
        console.error("Procurement submission failed:", err);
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
  window.addEventListener("open-procurement-modal", () => {
    openModal();
  });
}

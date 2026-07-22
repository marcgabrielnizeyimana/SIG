import { SERVICES_DATA } from "../data";

export function getBusinessHubHtml(): string {
  const data = SERVICES_DATA.business_hub;

  const CAROUSEL_IMAGES = [
    {
      src: "/assets/images/business-hub-slide-1.png",
      alt: "SIG Business Hub - Escritórios Virtuais de Prestígio em Maputo"
    },
    {
      src: "/assets/images/business-hub-slide-2.png",
      alt: "SIG Business Hub - Espaços de Coworking e Salas de Reunião Equipadas"
    },
    {
      src: "/assets/images/business-hub-slide-3.png",
      alt: "SIG Business Hub - Day Offices e Domiciliação de Empresas"
    },
    {
      src: "/assets/images/business-hub-slide-4.png",
      alt: "SIG Business Hub - Soluções Flexíveis de Escritório e Apoio Operacional"
    }
  ];

  const carouselSlides = CAROUSEL_IMAGES.map((item, index) => {
    return `
      <img
        src="${item.src}"
        alt="${item.alt}"
        class="hub-carousel-slide absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${index === 0 ? "" : "opacity-0"}"
        referrerpolicy="no-referrer"
      />
    `;
  }).join("");

  const carouselIndicators = CAROUSEL_IMAGES.map((_, index) => {
    return `
      <button
        data-hub-slide-idx="${index}"
        class="hub-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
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

  const availableExtras = [
    { id: "impressao", label: "Acesso a Centro de Impressão" },
    { id: "videoconferencia", label: "Kit de Videoconferência HD" },
    { id: "cafe_premium", label: "Espresso & Lounge de Cafetaria" },
    { id: "secretariado", label: "Apoio de Secretaria / Receção" },
    { id: "parqueamento", label: "Parqueamento Privado com Vigilância" },
  ];

  const extrasChecklistHtml = availableExtras.map(ext => {
    return `
      <label class="flex items-center space-x-2 text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="additionalServices"
          value="${ext.id}"
          class="hub-extra-checkbox text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
        />
        <span class="font-medium">${ext.label}</span>
      </label>
    `;
  }).join("");

  return `
    <div class="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="business-hub-page">
      <!-- Header Banner -->
      <section 
        class="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="hub-banner"
        style="background-image: url('/assets/images/capa-empresa.png')"
      >
        <div class="absolute inset-0 bg-slate-950/65 pointer-events-none"></div>
        <div class="max-w-4xl mx-auto space-y-4 relative z-10">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display">
            Day Offices e Business Hub
          </h1>
          <p class="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed font-sans">
            ${data.tagline}
          </p>
        </div>
      </section>

      <!-- 1.1 New Photo-inspired Hero Section with Connectivity Network Assembly -->
      <section class="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-hidden" id="hub-photo-hero">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 space-y-6 text-left">
            <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              O teu dia-a-dia exige flexibilidade.<br />
              <span class="text-blue-600">O teu negócio exige prestígio.</span>
            </h2>
            <p class="text-sm sm:text-base lg:text-lg text-slate-600 font-light leading-relaxed max-w-xl font-sans">
              Escritórios virtuais, estações de trabalho flexíveis com internet de alta velocidade e salas de reunião equipadas — foca-te no teu crescimento enquanto nós cuidamos de toda a estrutura operacional.
            </p>
            <div class="pt-2">
              <button
                id="btn-open-hub-modal-hero"
                class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
              >
                <span>SUBMETER PEDIDO</span>
                <div class="group-hover:scale-110 transition-transform">
                  <i data-lucide="layers" class="w-4 h-4 text-white"></i>
                </div>
              </button>
            </div>
          </div>

          <div class="lg:col-span-5 relative">
            <!-- Network Assembly Frame -->
            <div class="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-100 bg-slate-950">
              <!-- Slideshow wrapper -->
              <div class="w-full h-full relative" id="hub-carousel-wrapper">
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

      <!-- Main Details and Form -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-center" id="hub-panels">
        <div class="space-y-6">
          <span class="text-xs uppercase font-bold tracking-widest font-mono text-blue-600 block">Eficiência Espacial</span>
          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug font-display">
            Lugar de Produtividade plug-and-play
          </h3>
          <p class="text-slate-600 text-sm leading-relaxed font-light max-w-2xl mx-auto">
            ${data.description}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto font-sans" id="hub-amenities-bullets">
            <div class="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <i data-lucide="wifi" class="w-5 h-5 text-blue-600 mx-auto mb-2"></i>
              <span class="font-bold text-slate-800 block text-xs">Fibra Estável</span>
              <p class="text-[10px] text-slate-500 mt-1 leading-normal font-light">Alta velocidade ininterrupta.</p>
            </div>
            <div class="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <i data-lucide="coffee" class="w-5 h-5 text-emerald-600 mx-auto mb-2"></i>
              <span class="font-bold text-slate-800 block text-xs">Coffee Lounge</span>
              <p class="text-[10px] text-slate-500 mt-1 leading-normal font-light">Networking e relaxamento.</p>
            </div>
            <div class="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <i data-lucide="printer" class="w-5 h-5 text-purple-600 mx-auto mb-2"></i>
              <span class="font-bold text-slate-800 block text-xs">Impressão</span>
              <p class="text-[10px] text-slate-500 mt-1 leading-normal font-light">Materiais e cópias rápidas.</p>
            </div>
          </div>

          <div class="space-y-3.5 pt-4 border-t border-slate-200 font-sans max-w-2xl mx-auto text-left">
            <p class="text-xs uppercase font-bold font-mono tracking-wider text-slate-800">Estruturas e Conveniências Disponíveis:</p>
            ${featuresHtml}
          </div>

          <div class="pt-8 text-center">
            <button
              id="btn-open-hub-modal-footer"
              class="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
            >
              <span>Submeter Pedido</span>
              <div class="group-hover:scale-110 transition-transform">
                <i data-lucide="wifi" class="w-4 h-4 text-white"></i>
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- Form Popup Modal -->
      <div 
        id="hub-modal-overlay" 
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto hidden"
      >
        <div 
          id="hub-modal-container"
          class="bg-white rounded-3xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl scale-95 opacity-0 transition-all duration-300"
        >
          <!-- Close button -->
          <button 
            type="button"
            id="btn-close-hub-modal"
            class="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
          >
            <span class="sr-only">Fechar</span>
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>

          <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
            <i data-lucide="layers" class="w-5 h-5 text-blue-600"></i>
            <span>Reservar Espaço / Informações</span>
          </h3>

          <div id="hub-error-alert" class="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2 hidden">
            <i data-lucide="alert-triangle" class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"></i>
            <span id="hub-error-text">Ocorreu um erro.</span>
          </div>

          <form id="hub-form" class="space-y-5 text-xs sm:text-sm font-sans">
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">1. Dados do Utilizador</h4>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    name="clientName"
                    placeholder="Ex: Rui Tembe"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Telemóvel (WhatsApp) *</label>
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
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Email de Preferência *</label>
                  <input
                    type="email"
                    name="clientEmail"
                    placeholder="Ex: rui.tembe@gmail.com"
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
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Perfil</label>
                <select
                  name="clientType"
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                >
                  <option value="particular" selected>Particular / Consultor Independente</option>
                  <option value="empresa">Empresa Corporativa</option>
                  <option value="ong">ONG / Agência das Nações Unidas</option>
                </select>
              </div>
            </div>

            <!-- Reservation parameters -->
            <div class="border-b border-slate-100 pb-4 mb-4 space-y-4">
              <h4 class="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">2. Dados do Agendamento</h4>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1 flex items-center space-x-1">
                    <i data-lucide="calendar" class="w-3.5 h-3.5 text-blue-600 mr-1"></i>
                    <span>Data Pretendida *</span>
                  </label>
                  <input
                    type="date"
                    name="requestedDate"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1 flex items-center space-x-1">
                    <i data-lucide="users" class="w-3.5 h-3.5 text-blue-600 mr-1"></i>
                    <span>Número de Pessoas</span>
                  </label>
                  <select
                    name="numberOfPeople"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="1 pessoa">Invidual (1 pessoa)</option>
                    <option value="2-4 pessoas" selected>Pequena Equipa (2 a 4 pessoas)</option>
                    <option value="5-8 pessoas">Conselho / Reunião (5 a 8 pessoas)</option>
                    <option value="9-15 pessoas">Corp Executive (9 a 15 pessoas)</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Estrutura Solicitada</label>
                  <select
                    name="spaceType"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="estacao_trabalho" selected>Estação Flexível (Hot Desk)</option>
                    <option value="sala_reuniao">Sala de Reuniões Climatizada</option>
                    <option value="escritorio_privado">Escritório Corporativo Privado</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Período de Ocupação</label>
                  <select
                    name="duration"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="horas">Apenas algumas horas</option>
                    <option value="dia" selected>Diário (1 dia completo)</option>
                    <option value="semana">Semanal (5 dias úteis)</option>
                    <option value="mes">Mensal (Plano de Subscrição)</option>
                  </select>
                </div>
              </div>

              <!-- Checklist extras -->
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-2 font-sans">Serviços Adicionais Pretendidos:</label>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                  ${extrasChecklistHtml}
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Observações ou Equipamentos Necessários</label>
                <textarea
                  rows="2"
                  name="observations"
                  placeholder="Sinalize necessidades de projetor especial, quadro branco interativo ou assessoria de tradutor simultâneo."
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                ></textarea>
              </div>
            </div>

            <!-- Consent and terms -->
            <div class="flex items-start space-x-2.5 pb-2">
              <input
                type="checkbox"
                name="consent"
                id="hub-consent"
                class="mt-1 h-4 w-4 text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                required
              />
              <label htmlFor="hub-consent" class="text-[11px] sm:text-xs text-slate-500 leading-relaxed select-none cursor-pointer font-light">
                Confirmo as especificações de reserva e autorizo a equipa de recepção da SIG a realizar pré-bloqueio.
              </label>
            </div>

            <button
              type="submit"
              id="hub-submit-btn"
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

export function setupBusinessHub(onSuccess: (data: { orderId: string; clientName: string }) => void) {
  // Carousel functionality
  const slides = document.querySelectorAll(".hub-carousel-slide");
  const indicators = document.querySelectorAll(".hub-carousel-indicator");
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
        ind.className = "hub-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-blue-500 w-4";
      } else {
        ind.className = "hub-carousel-indicator w-2 h-2 rounded-full transition-all duration-300 cursor-pointer bg-white/50 hover:bg-white";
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
        const idx = parseInt(btn.getAttribute("data-hub-slide-idx") || "0", 10);
        showSlide(idx);
        startCarousel(); // reset timer on manual click
      });
    });
  }

  // Modal display functionality
  const openHeroBtn = document.getElementById("btn-open-hub-modal-hero");
  const openFooterBtn = document.getElementById("btn-open-hub-modal-footer");
  const closeBtn = document.getElementById("btn-close-hub-modal");
  const overlay = document.getElementById("hub-modal-overlay");
  const container = document.getElementById("hub-modal-container");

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
  const form = document.getElementById("hub-form") as HTMLFormElement;
  const submitBtn = document.getElementById("hub-submit-btn");
  const errorAlert = document.getElementById("hub-error-alert");
  const errorText = document.getElementById("hub-error-text");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorAlert) errorAlert.classList.add("hidden");
      
      const formData = new FormData(form);
      const payload: any = {};
      formData.forEach((value, key) => {
        if (key === "additionalServices") {
          if (!payload.additionalServices) payload.additionalServices = [];
          payload.additionalServices.push(value);
        } else {
          payload[key] = value;
        }
      });
      
      // Explicitly check consent
      const consentChecked = (document.getElementById("hub-consent") as HTMLInputElement)?.checked;
      if (!consentChecked) {
        if (errorAlert && errorText) {
          errorText.innerText = "Debe autorizar a submissão para bloquear o espaço no calendário da SIG.";
          errorAlert.classList.remove("hidden");
        }
        return;
      }

      payload.type = "business_hub";

      if (submitBtn) {
        submitBtn.setAttribute("disabled", "true");
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>A Reservar Calendários...</span>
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
            errorText.innerText = resData.error || "Ocorreu um erro ao processar o agendamento. Tente novamente.";
            errorAlert.classList.remove("hidden");
          }
        }
      } catch (err) {
        console.error("Business Hub booking failed:", err);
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
  window.addEventListener("open-business-hub-modal", () => {
    openModal();
  });
}

export function getContactHtml(): string {
  return `
    <div class="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="contact-page">
      <!-- Header Banner -->
      <section 
        class="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="contact-banner"
        style="background-image: url('/assets/images/capa-contactos.png')"
      >
        <div class="absolute inset-0 bg-slate-950/65 pointer-events-none"></div>
        <div class="max-w-4xl mx-auto space-y-4 relative z-10">
          <span class="text-xs font-bold text-blue-400 font-mono tracking-widest uppercase block">Central de Suporte SIG</span>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-display">
            Fale com os Nossos Especialistas
          </h1>
          <p class="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed font-sans">
            Estamos prontos para solucionar, auditar e agilizar as suas necessidades em Moçambique de forma integrada.
          </p>
        </div>
      </section>

      <!-- Main grids contacts info vs general contact form -->
      <section
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12"
        id="contacts-grid"
      >
        <!-- Info Col -->
        <div class="lg:col-span-5 space-y-8" id="contacts-details-aside">
          <div>
            <span class="text-xs uppercase font-bold tracking-widest font-mono text-blue-600">Escritório Central</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 font-display">Sede de Operações</h3>
            <p class="text-slate-600 text-sm mt-3 leading-relaxed font-light">
              Venha visitar-nos, conheça as nossas salas executivas e desfrute do nosso Business Hub, localizado numa das principais artérias financeiras de Maputo.
            </p>
          </div>

          <div class="space-y-6 font-sans" id="contacts-icons-list">
            <div class="flex items-start space-x-3 text-xs sm:text-sm">
              <div class="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <i data-lucide="map-pin" class="w-5 h-5"></i>
              </div>
              <div>
                <strong class="text-slate-900 block font-bold">Morada Física:</strong>
                <span class="text-slate-600 font-light leading-normal">Caniço Mall, 008, Rua Gare de Mercadorias, Polana Caniço A, Maputo</span>
              </div>
            </div>

            <div class="flex items-start space-x-3 text-xs sm:text-sm">
              <div class="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <i data-lucide="phone" class="w-5 h-5"></i>
              </div>
              <div>
                <strong class="text-slate-900 block font-bold">Linhas de Contacto:</strong>
                <a href="tel:+258878798922" class="text-blue-600 hover:underline block font-mono font-medium">+258 87 879 8922 (Chamadas Normais)</a>
                <a href="https://wa.me/258829445678" target="_blank" rel="noopener noreferrer" class="text-emerald-600 hover:underline block font-mono font-medium">+258 82 944 5678 (WhatsApp)</a>
              </div>
            </div>

            <div class="flex items-start space-x-3 text-xs sm:text-sm">
              <div class="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <i data-lucide="clock" class="w-5 h-5"></i>
              </div>
              <div>
                <strong class="text-slate-900 block font-bold">Horário de Atendimento:</strong>
                <span class="text-slate-600 font-light block">Segunda a Sexta-feira: 07:30h às 17:30h</span>
              </div>
            </div>
          </div>

          <div class="border-t border-slate-200 pt-6 space-y-3 font-sans">
            <span class="text-xs font-bold text-slate-800 block uppercase font-mono tracking-wider">Correios Electrónicos Directos:</span>
            <ul class="text-xs sm:text-sm space-y-2 text-slate-600 font-mono">
              <li>✉ Geral: <a href="mailto:info@opssig.com" class="text-blue-600 hover:underline font-semibold">info@opssig.com</a></li>
              <li>✉ Care Auto: <a href="mailto:careauto@opssig.com" class="text-blue-600 hover:underline font-semibold">careauto@opssig.com</a></li>
            </ul>
          </div>
        </div>

        <!-- Form Col -->
        <div class="lg:col-span-7" id="contacts-form">
          <div class="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-300">
            <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
              <i data-lucide="message-square" class="w-5 h-5 text-blue-600"></i>
              <span>Formulário Geral de Contacto</span>
            </h3>

            <div id="contact-error-alert" class="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2 hidden">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"></i>
              <span id="contact-error-text">Ocorreu um erro.</span>
            </div>

            <form id="general-contact-form" class="space-y-5 text-xs sm:text-sm font-sans">
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Nome Completo / Entidade *</label>
                  <input
                    type="text"
                    name="clientName"
                    placeholder="Ex: Rui Tembe"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Telemóvel de Contacto *</label>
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
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Correio Electrónico *</label>
                  <input
                    type="email"
                    name="clientEmail"
                    placeholder="Ex: rui@empresa.com"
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

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Tipo de Cliente</label>
                  <select
                    name="clientType"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="particular" selected>Particular</option>
                    <option value="empresa">Empresa Corporativa</option>
                    <option value="ong">ONG / Associação</option>
                    <option value="outro">Outro Perfil</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1 font-sans">Serviço de Maior Interesse</label>
                  <select
                    name="serviceOfInterest"
                    class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium font-sans"
                  >
                    <option value="Geral" selected>Generalidades / Outros Assuntos</option>
                    <option value="Care Auto">Pilar 01 • Care Auto & Peças</option>
                    <option value="Fornecimento Logística">Pilar 02 • Fornecimento & Logística</option>
                    <option value="Gestão de Imóveis">Pilar 03 • Gestão de Imóveis & Espaços</option>
                    <option value="Business Hub">Pilar 04 • Day Offices & Hub flexível</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1 font-sans">A Sua Mensagem *</label>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Explique detalhadamente no que a SIG o pode apoiar ou auditar."
                  class="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                  required
                ></textarea>
              </div>

              <!-- consent check -->
              <div class="flex items-start space-x-2.5 pb-2">
                <input
                  type="checkbox"
                  name="consent"
                  id="contact-consent"
                  class="mt-1 h-4 w-4 text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                  required
                />
                <label htmlFor="contact-consent" class="text-[11px] sm:text-xs text-slate-500 leading-relaxed select-none cursor-pointer font-light">
                  Autorizo o tratamento destes dados de contacto estritamente sob a
                  <span
                    class="text-blue-600 hover:underline font-semibold cursor-pointer trigger-privacy-policy"
                  >
                    Política de Privacidade da SIG, SA
                  </span>
                  e
                  <span
                    class="text-blue-600 hover:underline font-semibold cursor-pointer trigger-terms-use"
                  >
                    Termos de Uso
                  </span>
                  para retorno telefónico ou por correio electrónico.
                </label>
              </div>

              <button
                type="submit"
                id="contact-submit-btn"
                class="w-full py-3.5 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
              >
                <span>Submeter Contacto Geral</span>
              </button>

            </form>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupContact(onSuccess: (data: { orderId: string; clientName: string }) => void) {
  // Bind legal triggers inside form label
  const privacyTrigger = document.querySelector(".trigger-privacy-policy");
  const termsTrigger = document.querySelector(".trigger-terms-use");

  if (privacyTrigger) {
    privacyTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-legal-modal", { detail: { type: "privacy" } }));
    });
  }

  if (termsTrigger) {
    termsTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-legal-modal", { detail: { type: "terms" } }));
    });
  }

  // Submit contact
  const form = document.getElementById("general-contact-form") as HTMLFormElement;
  const submitBtn = document.getElementById("contact-submit-btn");
  const errorAlert = document.getElementById("contact-error-alert");
  const errorText = document.getElementById("contact-error-text");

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
      const consentChecked = (document.getElementById("contact-consent") as HTMLInputElement)?.checked;
      if (!consentChecked) {
        if (errorAlert && errorText) {
          errorText.innerText = "É necessário autorizar o contacto.";
          errorAlert.classList.remove("hidden");
        }
        return;
      }

      payload.type = "general";

      if (submitBtn) {
        submitBtn.setAttribute("disabled", "true");
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>A Processar Pedido...</span>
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
          onSuccess({
            orderId: resData.orderId,
            clientName: payload.clientName
          });
        } else {
          if (errorAlert && errorText) {
            errorText.innerText = resData.error || "Ocorreu um erro ao registar o contacto. Tente novamente.";
            errorAlert.classList.remove("hidden");
          }
        }
      } catch (err) {
        console.error("General contact submission error:", err);
        if (errorAlert && errorText) {
          errorText.innerText = "Não foi possível contactar o servidor local da SIG. Por favor, verifique a sua ligação.";
          errorAlert.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.removeAttribute("disabled");
          submitBtn.innerHTML = "<span>Submeter Contacto Geral</span>";
        }
      }
    });
  }
}

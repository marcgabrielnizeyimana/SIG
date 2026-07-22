export function getNavbarHtml(currentPage: string): string {
  const menuItems = [
    { id: "home", label: "Início", icon: "home" },
    { id: "about", label: "A Empresa", icon: "info" },
    { id: "auto_concierge", label: "Care Auto", icon: "car" },
    { id: "procurement", label: "Procurement", icon: "briefcase" },
    { id: "property_mgmt", label: "Gestão Imóvel", icon: "shield" },
    { id: "business_hub", label: "Business Hub", icon: "layers" },
    { id: "contact", label: "Contactos", icon: "mail" },
  ];

  const desktopButtons = menuItems.map(item => {
    const active = currentPage === item.id;
    return `
      <button
        id="nav-link-${item.id}"
        data-page="${item.id}"
        class="nav-btn relative px-4 py-2 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
          active 
            ? "text-blue-600 font-bold" 
            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
        }"
      >
        <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
        <span>${item.label}</span>
        ${active ? '<div class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>' : ''}
      </button>
    `;
  }).join("");

  const mobileButtons = menuItems.map(item => {
    const active = currentPage === item.id;
    return `
      <button
        data-page="${item.id}"
        class="nav-mobile-btn w-full text-left px-4 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center space-x-3 transition-colors cursor-pointer ${
          active
            ? "bg-blue-50 text-blue-600 font-bold"
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        }"
      >
        <i data-lucide="${item.icon}" class="w-4 h-4"></i>
        <span>${item.label}</span>
      </button>
    `;
  }).join("");

  return `
    <nav class="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-slate-900 border-b border-slate-200 shadow-sm" id="sig-navbar">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo Brand -->
          <div 
            class="flex items-center space-x-3 sm:space-x-3.5 cursor-pointer group py-1" 
            id="logo-brand"
            data-page="home"
          >
            <img
              src="/assets/images/logo_oficial.png"
              alt="SIG Logo Oficial"
              class="object-contain rounded-xl shadow-sm bg-white select-none flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 group-hover:scale-105 transition-transform duration-200"
              referrerpolicy="no-referrer"
            />
            <div class="flex flex-col justify-center">
              <span class="font-extrabold text-2xl tracking-tighter text-slate-900 font-display leading-none">
                SIG
              </span>
              <span class="text-[10px] sm:text-xs font-bold text-blue-700 tracking-wide uppercase mt-1">
                Serviços Integrados de Gestão Operacional
              </span>
            </div>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-1" id="nav-desktop-links">
            ${desktopButtons}
          </div>

          <!-- Mobile menu button -->
          <div class="flex lg:hidden" id="nav-mobile-trigger">
            <button
              id="mobile-menu-toggle"
              class="p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <i data-lucide="menu" id="menu-icon-open" class="w-6 h-6"></i>
              <i data-lucide="x" id="menu-icon-close" class="w-6 h-6 hidden"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Panel -->
      <div
        class="lg:hidden bg-white border-b border-slate-200 shadow-md hidden max-h-[calc(100vh-5rem)] overflow-y-auto"
        id="mobile-menu-container"
      >
        <div class="px-2 pt-2 pb-4 space-y-1">
          ${mobileButtons}
        </div>
      </div>
    </nav>
  `;
}

export function setupNavbar(onNavigate: (pageId: string) => void) {
  // Mobile menu toggle
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const menuContainer = document.getElementById("mobile-menu-container");
  const openIcon = document.getElementById("menu-icon-open");
  const closeIcon = document.getElementById("menu-icon-close");

  if (toggleBtn && menuContainer && openIcon && closeIcon) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = menuContainer.classList.contains("hidden");
      if (isHidden) {
        menuContainer.classList.remove("hidden");
        openIcon.classList.add("hidden");
        closeIcon.classList.remove("hidden");
      } else {
        menuContainer.classList.add("hidden");
        openIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  }

  // Navigation handlers
  const navButtons = document.querySelectorAll("[data-page]");
  navButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const target = e.currentTarget as HTMLElement;
      const pageId = target.getAttribute("data-page");
      if (pageId) {
        // Close mobile menu if open
        if (menuContainer) {
          menuContainer.classList.add("hidden");
        }
        if (openIcon && closeIcon) {
          openIcon.classList.remove("hidden");
          closeIcon.classList.add("hidden");
        }
        onNavigate(pageId);
      }
    });
  });
}

export function updateNavbarActiveState(currentPage: string) {
  const menuItems = ["home", "about", "auto_concierge", "procurement", "property_mgmt", "business_hub", "contact"];
  
  menuItems.forEach(id => {
    // Desktop Buttons
    const btn = document.getElementById(`nav-link-${id}`);
    if (btn) {
      if (id === currentPage) {
        btn.className = "nav-btn relative px-4 py-2 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-200 flex items-center space-x-1.5 cursor-pointer text-blue-600 font-bold";
        if (!btn.querySelector(".bg-blue-600")) {
          const indicator = document.createElement("div");
          indicator.className = "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600";
          btn.appendChild(indicator);
        }
      } else {
        btn.className = "nav-btn relative px-4 py-2 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-200 flex items-center space-x-1.5 cursor-pointer text-slate-500 hover:text-slate-900 hover:bg-slate-50";
        const ind = btn.querySelector(".bg-blue-600");
        if (ind) ind.remove();
      }
    }

    // Mobile buttons active states
    const mBtns = document.querySelectorAll(`.nav-mobile-btn[data-page="${id}"]`);
    mBtns.forEach(mBtn => {
      if (id === currentPage) {
        mBtn.className = "nav-mobile-btn w-full text-left px-4 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center space-x-3 transition-colors cursor-pointer bg-blue-50 text-blue-600 font-bold";
      } else {
        mBtn.className = "nav-mobile-btn w-full text-left px-4 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center space-x-3 transition-colors cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900";
      }
    });
  });
}

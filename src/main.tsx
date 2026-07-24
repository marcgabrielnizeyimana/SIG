import { createIcons, Home, Info, Car, Briefcase, Shield, Layers, Mail, Menu, X, Check, Building, AlertTriangle, Calendar, Users, Coffee, Printer, Wifi, MessageSquare, Phone, MapPin, Clock, CheckCircle, Sparkles, Search, Upload, Globe, PlusCircle, ArrowRight, ShieldAlert, PhoneCall, MessageCircle, FileText } from "lucide";
import { getNavbarHtml, setupNavbar, updateNavbarActiveState } from "./components/Navbar";
import { getFooterHtml, setupFooter } from "./components/Footer";
import { getWhatsAppButtonHtml } from "./components/WhatsAppButton";
import { getModalsHtml, setupModals, openSuccessModal, openLegalModal, openServiceSelectorModal } from "./components/Modals";

// Page imports
import { getHomeHtml } from "./pages/Home";
import { getAboutHtml } from "./pages/About";
import { getAutoConciergeHtml, setupAutoConcierge } from "./pages/AutoConcierge";
import { getProcurementHtml, setupProcurement } from "./pages/Procurement";
import { getPropertyMgmtHtml, setupPropertyMgmt } from "./pages/PropertyMgmt";
import { getBusinessHubHtml, setupBusinessHub } from "./pages/BusinessHub";
import { getContactHtml, setupContact } from "./pages/Contact";

import "./index.css";

// Application State
let currentPage = "home";

// Initialize base layout wrapper
const rootEl = document.getElementById("root");
if (rootEl) {
  rootEl.innerHTML = `
    <div id="app-container" class="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      <div id="navbar-slot" class="sticky top-0 z-50 w-full"></div>
      <main id="page-content-slot" class="flex-grow"></main>
      <div id="footer-slot"></div>
      <div id="modals-slot"></div>
      <div id="whatsapp-slot"></div>
    </div>
  `;
}

// Function to load and render page templates
function navigate(pageId: string, pushToHash: boolean = true) {
  currentPage = pageId;

  if (pushToHash) {
    if (pageId === "home") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      window.location.hash = pageId;
    }
  }

  // Scroll to top instantly
  window.scrollTo({ top: 0, behavior: "instant" });

  const contentSlot = document.getElementById("page-content-slot");
  if (!contentSlot) return;

  // Render Page HTML
  switch (pageId) {
    case "home":
      contentSlot.innerHTML = getHomeHtml();
      setupHome();
      break;
    case "about":
      contentSlot.innerHTML = getAboutHtml();
      break;
    case "auto_concierge":
      contentSlot.innerHTML = getAutoConciergeHtml();
      setupAutoConcierge(handleOrderSuccess);
      break;
    case "procurement":
      contentSlot.innerHTML = getProcurementHtml();
      setupProcurement(handleOrderSuccess);
      break;
    case "property_mgmt":
      contentSlot.innerHTML = getPropertyMgmtHtml();
      setupPropertyMgmt(handleOrderSuccess);
      break;
    case "business_hub":
      contentSlot.innerHTML = getBusinessHubHtml();
      setupBusinessHub(handleOrderSuccess);
      break;
    case "contact":
      contentSlot.innerHTML = getContactHtml();
      setupContact(handleOrderSuccess);
      break;
    default:
      contentSlot.innerHTML = getHomeHtml();
      setupHome();
      break;
  }

  // Update navbar visual indicator
  updateNavbarActiveState(pageId);

  // Initialize Lucide Icons for dynamically generated page content
  reinitializeIcons();

  // Run premium page entrance & progressive scroll blur animations
  initPageAnimations();
}

// Initialize Lucide Icons helper
function reinitializeIcons() {
  createIcons({
    icons: {
      Home,
      Info,
      Car,
      Briefcase,
      Shield,
      Layers,
      Mail,
      Menu,
      X,
      Check,
      Building,
      AlertTriangle,
      Calendar,
      Users,
      Coffee,
      Printer,
      Wifi,
      MessageSquare,
      Phone,
      MapPin,
      Clock,
      CheckCircle,
      Sparkles,
      Search,
      Upload,
      Globe,
      PlusCircle,
      ArrowRight,
      ShieldAlert,
      PhoneCall,
      MessageCircle,
      FileText
    }
  });
}

// Premium visual animations & scroll blur manager
function initPageAnimations() {
  const container = document.getElementById("page-content-slot");
  if (!container) return;

  const sections = container.querySelectorAll("section");
  if (sections.length === 0) return;

  sections.forEach((section) => {
    // 1. Prepare headings
    const headings = section.querySelectorAll("h1, h2, h3, h4, .section-header");
    headings.forEach((h) => {
      const el = h as HTMLElement;
      el.classList.add("animate-on-scroll", "slide-down");
    });

    // 2. Prepare paragraphs & descriptions
    const paragraphs = section.querySelectorAll("section > div > p, section p, .section-desc");
    paragraphs.forEach((p) => {
      const el = p as HTMLElement;
      if (el.closest(".grid > div") || el.closest(".card") || el.closest("ul")) return;
      el.classList.add("animate-on-scroll", "slide-up");
      el.style.transitionDelay = "0.08s";
    });

    // 3. Prepare grids, cards, list items, and interactive items
    const gridItems = section.querySelectorAll(".grid > div, .card, ul > li, #quem-somos-highlights > div, #problemas-solucoes-grid > div, #workflow-steps-grid > div, #porque-nos-grid > div");
    gridItems.forEach((item, index) => {
      const el = item as HTMLElement;
      el.classList.add("animate-on-scroll");
      
      // Alternate direction based on layout for rich visual variety
      if (index % 3 === 0) {
        el.classList.add("slide-left");
      } else if (index % 3 === 1) {
        el.classList.add("slide-up");
      } else {
        el.classList.add("slide-right");
      }
      
      // Stagger delays slightly shorter for quick responsiveness
      const staggerDelay = 0.05 + (index * 0.05);
      el.style.transitionDelay = `${staggerDelay}s`;
    });

    // 4. Prepare images and media wrappers
    const mediaElements = section.querySelectorAll("img, .carousel-container, #auto-carousel-wrapper, #prop-carousel-wrapper, #proc-carousel-wrapper, #hub-carousel-wrapper");
    mediaElements.forEach((media) => {
      const el = media as HTMLElement;
      if (
        el.classList.contains("carousel-slide") || 
        el.classList.contains("prop-carousel-slide") || 
        el.classList.contains("proc-carousel-slide") || 
        el.classList.contains("hub-carousel-slide")
      ) {
        return;
      }
      el.classList.add("animate-on-scroll", "zoom-in");
      el.style.transitionDelay = "0.1s";
    });
  });

  // Track currently visible sections for optimized scroll rendering
  const visibleSections = new Set<HTMLElement>();

  // 5. IntersectionObserver for elegant element slide-ins & tracking active sections
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const sectionEl = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        visibleSections.add(sectionEl);
        // Staggered reveal of elements inside the active section
        const animatable = sectionEl.querySelectorAll(".animate-on-scroll:not(.is-visible)");
        animatable.forEach((child) => {
          child.classList.add("is-visible");
        });
      } else {
        visibleSections.delete(sectionEl);
        // Set out-of-view styles once to prevent rendering overhead on scroll
        if (window.innerWidth >= 1024) {
          sectionEl.style.filter = "blur(6px)";
          sectionEl.style.transform = "scale(0.96) translate3d(0,0,0)";
          sectionEl.style.opacity = "0.65";
        } else {
          sectionEl.style.filter = "";
          sectionEl.style.transform = "";
          sectionEl.style.opacity = "";
        }
      }
    });
  }, {
    root: null,
    threshold: 0.01,
    rootMargin: "80px 0px 80px 0px" // Trigger slightly before screen entry for immediate feel
  });

  sections.forEach((section) => {
    observer.observe(section);
  });

  // 6. Progressive scroll blur/unblur calculation
  let isScrolling = false;

  const handleScrollBlur = () => {
    // Completely disable dynamic filter operations on mobile/tablet to avoid GPU/Layout bottlenecks
    if (window.innerWidth < 1024) {
      sections.forEach((section) => {
        const htmlSection = section as HTMLElement;
        if (htmlSection.style.filter || htmlSection.style.transform || htmlSection.style.opacity) {
          htmlSection.style.filter = "";
          htmlSection.style.transform = "";
          htmlSection.style.opacity = "";
        }
      });
      return;
    }

    const viewportHeight = window.innerHeight;
    const viewportCenter = viewportHeight / 2;

    visibleSections.forEach((htmlSection) => {
      const rect = htmlSection.getBoundingClientRect();

      // Calculate distance from center of the viewport to the nearest edge of the section
      let distance = 0;
      if (rect.bottom < viewportCenter) {
        distance = viewportCenter - rect.bottom;
      } else if (rect.top > viewportCenter) {
        distance = rect.top - viewportCenter;
      } else {
        distance = 0; // Section covers viewport center (in focus)
      }

      // Normalize distance (maximum effect reached at 50% of the viewport height)
      const maxDistance = viewportHeight * 0.50;
      const ratio = Math.min(distance / maxDistance, 1);

      // Smooth non-linear curve (quadratic) for crisp central focus
      const curveRatio = Math.pow(ratio, 2);

      const blurAmount = curveRatio * 6.0; // Max 6px blur
      const scaleAmount = 1 - (curveRatio * 0.04); // Down to 96% scale
      const opacityAmount = 1 - (curveRatio * 0.35); // Down to 65% opacity

      // Assign styles dynamically leveraging GPU acceleration
      htmlSection.style.filter = `blur(${blurAmount}px)`;
      htmlSection.style.transform = `scale(${scaleAmount}) translate3d(0,0,0)`;
      htmlSection.style.opacity = `${opacityAmount}`;
    });
  };

  // Optimized animation frame throttling to eliminate layout thrashing
  const throttledScroll = () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        handleScrollBlur();
        isScrolling = false;
      });
      isScrolling = true;
    }
  };

  // Run immediately to configure first view
  handleScrollBlur();

  // Attach optimized passive scroll event listener
  window.addEventListener("scroll", throttledScroll, { passive: true });

  // Store cleanup function on window to clear listeners when navigating between routes
  if ((window as any)._cleanupPageScroll) {
    window.removeEventListener("scroll", (window as any)._cleanupPageScroll);
  }
  (window as any)._cleanupPageScroll = throttledScroll;
}


// Handle Order Success Modals
function handleOrderSuccess(data: { orderId: string; clientName: string }) {
  openSuccessModal(data.orderId, data.clientName);
}

// Set up Home interactive event delegation
function setupHome() {
  // Bind CTA and service card navigation events
  const serviceCards = document.querySelectorAll("#four-pillars-cards [data-page]");
  serviceCards.forEach(card => {
    card.addEventListener("click", (e) => {
      const pageId = (e.currentTarget as HTMLElement).getAttribute("data-page");
      if (pageId) {
        navigate(pageId);
      }
    });
  });
}

// Handle browser Back / Forward (hash change)
function handleHashRoute() {
  const hash = window.location.hash.replace("#", "") || "home";
  const validPages = ["home", "about", "auto_concierge", "procurement", "property_mgmt", "business_hub", "contact"];
  const pageId = validPages.includes(hash) ? hash : "home";
  
  if (pageId !== currentPage) {
    navigate(pageId, false);
  }
}

// Main Bootstrapper
function bootstrap() {
  const navbarSlot = document.getElementById("navbar-slot");
  const footerSlot = document.getElementById("footer-slot");
  const modalsSlot = document.getElementById("modals-slot");
  const whatsappSlot = document.getElementById("whatsapp-slot");

  const initialPage = window.location.hash.replace("#", "") || "home";

  if (navbarSlot) navbarSlot.innerHTML = getNavbarHtml(initialPage);
  if (footerSlot) footerSlot.innerHTML = getFooterHtml();
  if (modalsSlot) modalsSlot.innerHTML = getModalsHtml();
  if (whatsappSlot) whatsappSlot.innerHTML = getWhatsAppButtonHtml();

  // Set up modular component events
  setupNavbar((pageId) => navigate(pageId));
  setupFooter(
    (pageId) => navigate(pageId),
    (type) => openLegalModal(type),
    () => openServiceSelectorModal()
  );
  setupModals((pageId) => navigate(pageId));

  // Initialize first view
  navigate(initialPage, true);

  // Bind hash change listener for flawless native routing
  window.addEventListener("hashchange", handleHashRoute);
}

// Launch the app
bootstrap();

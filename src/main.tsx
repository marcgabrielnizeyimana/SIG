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
      <div id="navbar-slot"></div>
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
    window.location.hash = pageId;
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

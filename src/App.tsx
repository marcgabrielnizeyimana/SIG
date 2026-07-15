import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { FormSuccess } from "./components/FormSuccess";
import { LegalModal, LegalModalType } from "./components/LegalModal";
import { ServiceSelectorModal } from "./components/ServiceSelectorModal";
import { motion, AnimatePresence } from "motion/react";

// Pages
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { AutoConcierge } from "./pages/AutoConcierge";
import { Procurement } from "./pages/Procurement";
import { PropertyMgmt } from "./pages/PropertyMgmt";
import { BusinessHub } from "./pages/BusinessHub";
import { Contact } from "./pages/Contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  
  // Modal states for order completion
  const [ticketData, setTicketData] = useState<{ orderId: string; clientName: string } | null>(null);

  // Listen for open-legal-modal and open-service-selector events
  useEffect(() => {
    const handleOpenLegal = (e: Event) => {
      const customEvent = e as CustomEvent<LegalModalType>;
      setLegalModalType(customEvent.detail);
    };
    const handleOpenService = () => {
      setIsServiceModalOpen(true);
    };
    
    window.addEventListener("open-legal-modal", handleOpenLegal);
    window.addEventListener("open-service-selector", handleOpenService);
    
    return () => {
      window.removeEventListener("open-legal-modal", handleOpenLegal);
      window.removeEventListener("open-service-selector", handleOpenService);
    };
  }, []);

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Handle successful form submission trigger
  const handleSubmissionSuccess = (data: { orderId: string; clientName: string }) => {
    setTicketData(data);
  };

  // Render correct page view
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home setCurrentPage={setCurrentPage} />;
      case "about":
        return <About setCurrentPage={setCurrentPage} />;
      case "auto_concierge":
        return <AutoConcierge onSuccess={handleSubmissionSuccess} />;
      case "procurement":
        return <Procurement onSuccess={handleSubmissionSuccess} />;
      case "property_mgmt":
        return <PropertyMgmt onSuccess={handleSubmissionSuccess} />;
      case "business_hub":
        return <BusinessHub onSuccess={handleSubmissionSuccess} />;
      case "contact":
        return <Contact onSuccess={handleSubmissionSuccess} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans flex flex-col justify-between selection:bg-blue-600 selection:text-white" id="sig-root-app">
      {/* Dynamic Header / Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page Area with Smooth Page Transition Animations */}
      <main className="flex-grow pt-20 overflow-hidden" id="sig-main-view">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      {/* Global Branding Footer */}
      <Footer setCurrentPage={setCurrentPage} onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Direct Operator Contact Floating Action */}
      <WhatsAppButton />

      {/* Persistent Success Dialog Modal */}
      {ticketData && (
        <FormSuccess
          orderId={ticketData.orderId}
          clientName={ticketData.clientName}
          onClose={() => setTicketData(null)}
        />
      )}

      {/* Legal Documents Modal */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />

      {/* Global Service Selector Modal */}
      <ServiceSelectorModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onSelect={(page) => {
          setCurrentPage(page);
          setIsServiceModalOpen(false);
        }}
      />
    </div>
  );
}

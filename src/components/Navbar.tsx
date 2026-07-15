import { useState } from "react";
import { Menu, X, Layers, Briefcase, Car, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SigLogo } from "./SigLogo";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Início" },
    { id: "about", label: "A Empresa" },
    { id: "auto_concierge", label: "Care Auto", icon: Car },
    { id: "procurement", label: "Procurement", icon: Briefcase },
    { id: "property_mgmt", label: "Gestão Imóvel", icon: Shield },
    { id: "business_hub", label: "Business Hub", icon: Layers },
    { id: "contact", label: "Contactos" },
  ];

  const handleNav = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-slate-900 border-b border-slate-200 shadow-sm" id="sig-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div 
            className="flex items-center space-x-3 sm:space-x-3.5 cursor-pointer group py-1" 
            onClick={() => handleNav("home")}
            id="logo-brand"
          >
            <SigLogo className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-2xl tracking-tighter text-slate-900 font-display leading-none">
                SIG
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-blue-700 tracking-wide uppercase mt-1">
                Serviços Integrados de Gestão Operacional
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1" id="nav-desktop-links">
            {menuItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`relative px-4 py-2 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-200 flex items-center space-x-1.5 ${
                    active 
                      ? "text-blue-600 font-bold" 
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.icon && <item.icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                  {active && (
                    <motion.div 
                      layoutId="navTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden" id="nav-mobile-trigger">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-md"
            id="mobile-menu-container"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {menuItems.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`nav-mobile-link w-full text-left px-4 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center space-x-3 transition-colors ${
                      active
                        ? "bg-blue-50 text-blue-600 font-bold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {item.icon && <item.icon className="w-4 h-4" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

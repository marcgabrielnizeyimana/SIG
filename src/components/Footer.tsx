import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { SigLogo } from "./SigLogo";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  onOpenLegal?: (type: "terms" | "privacy") => void;
}

export function Footer({ setCurrentPage, onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 font-sans border-t border-slate-850" id="sig-footer">
      {/* Top Banner: Corporate Value */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-800/60">
        <div className="md:flex md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold tracking-tight text-white font-display sm:text-2xl">
              “Nós gerimos a complexidade por si.”
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Liberte a sua equipa corporativa de burocracias e processos logísticos morosos. 
              A SIG coordena frotas, compras regionais, imóveis e instalações físicas de forma integrada.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <button
              onClick={() => setCurrentPage("contact")}
              className="text-xs font-bold uppercase tracking-wider px-5 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
              id="footer-btn-fale-connosco"
            >
              Fale Connosco
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-service-selector"))}
              className="text-xs font-bold uppercase tracking-wider px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
              id="footer-btn-servicos"
            >
              Solicitar Serviço
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Intro & Domains */}
        <div className="space-y-4 font-sans" id="footer-comp-info">
          <div className="flex items-center space-x-3">
            <SigLogo className="w-12 h-12 flex-shrink-0" />
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tighter text-white font-display leading-none">
                SIG
              </span>
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mt-1">
                Serviços Integrados de Gestão Operacional
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            SIG — Serviços Integrados de Gestão Operacional. Empresa moçambicana orientada para soluções integradas em facilitação profissional, procurement regional e gestão integrada de frotas e imóveis.
          </p>
        </div>

        {/* Pillars Links */}
        <div className="space-y-4" id="footer-pillars-links">
          <h3 className="text-white font-bold text-xs tracking-widest uppercase font-display">Pilares Operacionais</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => setCurrentPage("auto_concierge")} className="hover:text-blue-400 transition text-left flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Care Auto
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage("procurement")} className="hover:text-blue-400 transition text-left flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Procurement & Logística
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage("property_mgmt")} className="hover:text-blue-400 transition text-left flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Gestão de Imóveis
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage("business_hub")} className="hover:text-blue-400 transition text-left flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span> Day Offices & Hub
              </button>
            </li>
          </ul>
        </div>

        {/* Institutional Directory */}
        <div className="space-y-4" id="footer-emails">
          <h3 className="text-white font-bold text-xs tracking-widest uppercase font-display">Contactos Directos</h3>
          <div className="space-y-3 text-xs font-mono">
            <div className="flex items-center space-x-2 text-slate-300">
              <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>Geral: <a href="mailto:info@opssig.com" className="hover:text-white underline font-semibold text-white">info@opssig.com</a></span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>Care Auto: <a href="mailto:careauto@opssig.com" className="hover:text-white underline font-semibold text-white">careauto@opssig.com</a></span>
            </div>
          </div>
        </div>

        {/* Sede / Localizacao */}
        <div className="space-y-4" id="footer-location-office">
          <h3 className="text-white font-bold text-xs tracking-widest uppercase font-display">Central de Operações</h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-400 font-sans font-normal">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>
                Caniço Mall, 008, Rua Gare de Mercadorias, Polana Caniço A, Maputo
              </span>
            </li>
            <li className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Chamadas: <a href="tel:+258878798922" className="text-white hover:underline font-mono">+258 87 879 8922</a></span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>WhatsApp: <a href="https://wa.me/258829445678" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-mono">+258 82 944 5678</a></span>
              </div>
            </li>
            <li className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>
                Seg a Sex: 07:30 - 17:30
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Social Media Row at Bottom of Page in Official Colors */}
      <div className="bg-slate-900 border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-white uppercase tracking-wider block font-display">Conecte-se às Nossas Redes Sociais</span>
            <p className="text-xs text-slate-400 mt-1">Acompanhe as nossas novidades, operações e facilitação institucional em tempo real.</p>
          </div>
          <div className="flex items-center space-x-3.5">
            <a
              href="https://www.facebook.com/profile.php?id=61590807086338"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold transition shadow-md shadow-[#1877F2]/25"
              title="SIG no Facebook"
            >
              <Facebook className="w-4 h-4 fill-current" />
              <span>Facebook</span>
            </a>

            <a
              href="https://www.instagram.com/sig.oficial0?igsh=ZTV6NWo3MDd0NDZz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white text-xs font-bold transition shadow-md shadow-[#dc2743]/25"
              title="SIG no Instagram"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            <a
              href="https://www.linkedin.com/company/sigmz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold transition shadow-md shadow-[#0A66C2]/25"
              title="SIG no LinkedIn"
            >
              <Linkedin className="w-4 h-4 fill-current" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-slate-950 py-6 border-t border-slate-900 text-center text-xs text-slate-500" id="footer-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:flex md:items-center md:justify-between gap-4">
          <p>© {currentYear} SIG, SA. Todos os direitos reservados. Moçambique.</p>
          
          <div className="flex items-center justify-center space-x-6 my-3 md:my-0 text-slate-400 font-medium">
            <button
              onClick={() => onOpenLegal ? onOpenLegal("terms") : window.dispatchEvent(new CustomEvent("open-legal-modal", { detail: "terms" }))}
              className="hover:text-blue-400 hover:underline transition cursor-pointer"
            >
              Termos de Uso
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal ? onOpenLegal("privacy") : window.dispatchEvent(new CustomEvent("open-legal-modal", { detail: "privacy" }))}
              className="hover:text-blue-400 hover:underline transition cursor-pointer"
            >
              Política de Privacidade
            </button>
          </div>

          <p className="text-[10px] tracking-widest uppercase font-semibold text-slate-600">
            Conveniência • Organização • Transparência • Eficiência
          </p>
        </div>
      </div>
    </footer>
  );
}

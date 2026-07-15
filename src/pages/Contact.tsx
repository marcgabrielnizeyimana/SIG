import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, AlertTriangle, MessageSquare, Loader2 } from "lucide-react";
import { ClientType } from "../types";
import { openLegalModal } from "../components/LegalModal";
import { motion } from "motion/react";

interface ContactProps {
  onSuccess: (data: { orderId: string; clientName: string }) => void;
}

// Premium animation variants for modern scroll-triggered entries
const sectionVariants = {
  hidden: { opacity: 0.35, filter: "blur(10px)", y: 40 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1], // cinematic ease-out curves
      when: "beforeChildren",
      staggerChildren: 0.12,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

const leftSlideVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
  },
};

const rightSlideVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.25, 1, 0.5, 1] },
  },
};

export function Contact({ onSuccess }: ContactProps) {
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // States
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientCity, setClientCity] = useState("Maputo");
  const [clientType, setClientType] = useState<ClientType>("particular");

  const [serviceOfInterest, setServiceOfInterest] = useState("Geral / Outros Assuntos");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!clientName || !clientPhone || !clientEmail || !message) {
      setErrorMsg("Por favor, preencha todos os campos assinalados com (*).");
      return;
    }

    if (!consent) {
      setErrorMsg("É necessário autorizar o contacto.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "general",
          clientName,
          clientPhone,
          clientEmail,
          clientCity,
          clientType,
          serviceOfInterest,
          message,
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onSuccess({
          orderId: resData.orderId,
          clientName: clientName
        });
      } else {
        setErrorMsg(resData.error || "Ocorreu um erro ao registar o contacto. Tente novamente.");
      }
    } catch (err) {
      console.error("General contact submission error:", err);
      setErrorMsg("Falha ao comunicar com os servidores da SIG. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="contact-page">
      {/* Header Banner */}
      <section 
        className="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="contact-banner"
        style={{ backgroundImage: "url('/capa-contactos.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/65 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-4 relative z-10"
        >
          <span className="text-xs font-bold text-blue-400 font-mono tracking-widest uppercase block">Central de Suporte SIG</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Fale com os Nossos Especialistas
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Estamos prontos para solucionar, auditar e agilizar as suas necessidades em Moçambique de forma integrada.
          </p>
        </motion.div>
      </section>

      {/* Main grids contacts info vs general contact form */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12"
        id="contacts-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        {/* Info Col */}
        <motion.div variants={leftSlideVariants} className="lg:col-span-5 space-y-8" id="contacts-details-aside font-sans">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest font-mono text-blue-600">Escritório Central</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Sede de Operações</h3>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed font-light">
              Venha visitar-nos, conheça as nossas salas executivas e desfrute do nosso Business Hub, localizado numa das principais artérias financeiras de Maputo.
            </p>
          </div>

          <div className="space-y-6" id="contacts-icons-list">
            <div className="flex items-start space-x-3 text-xs sm:text-sm">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-slate-900 block font-bold">Morada Física:</strong>
                <span className="text-slate-600 font-light leading-normal">Caniço Mall, 008, Rua Gare de Mercadorias, Polana Caniço A, Maputo</span>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-xs sm:text-sm">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-slate-900 block font-bold">Linhas de Contacto:</strong>
                <a href="tel:+258878798922" className="text-blue-600 hover:underline block font-mono font-medium">+258 87 879 8922 (Chamadas Normais)</a>
                <a href="https://wa.me/258829445678" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline block font-mono font-medium">+258 82 944 5678 (WhatsApp)</a>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-xs sm:text-sm">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600 flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-slate-900 block font-bold">Horário de Atendimento:</strong>
                <span className="text-slate-600 font-light block">Segunda a Sexta-feira: 07:30h às 17:30h</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 space-y-3">
            <span className="text-xs font-bold text-slate-800 block uppercase font-mono tracking-wider">Correios Electrónicos Directos:</span>
            <ul className="text-xs sm:text-sm space-y-2 text-slate-600 font-mono">
              <li>✉ Geral: <a href="mailto:info@opssig.com" className="text-blue-600 hover:underline font-semibold">info@opssig.com</a></li>
              <li>✉ Care Auto: <a href="mailto:careauto@opssig.com" className="text-blue-600 hover:underline font-semibold">careauto@opssig.com</a></li>
            </ul>
          </div>
        </motion.div>

        {/* Form Col */}
        <motion.div variants={rightSlideVariants} className="lg:col-span-7" id="contacts-form">
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-300">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <span>Formulário Geral de Contacto</span>
            </h3>

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm font-sans">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Nome Completo / Entidade *</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Rui Tembe"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Telemóvel de Contacto *</label>
                  <input
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="Ex: +258 84 123 4567"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Correio Electrónico *</label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="Ex: rui@empresa.com"
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Cidade *</label>
                  <select
                    value={clientCity}
                    onChange={(e) => setClientCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="Maputo">Maputo</option>
                    <option value="Matola">Matola</option>
                    <option value="Beira">Beira</option>
                    <option value="Nampula">Nampula</option>
                    <option value="Outra">Outra</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Tipo de Cliente</label>
                  <select
                    value={clientType}
                    onChange={(e) => setClientType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="particular">Particular</option>
                    <option value="empresa">Empresa Corporativa</option>
                    <option value="ong">ONG / Associação</option>
                    <option value="outro">Outro Perfil</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Serviço de Maior Interesse</label>
                  <select
                    value={serviceOfInterest}
                    onChange={(e) => setServiceOfInterest(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium font-sans"
                  >
                    <option value="Geral">Generalidades / Outros Assuntos</option>
                    <option value="Care Auto">Pilar 01 • Care Auto & Peças</option>
                    <option value="Fornecimento Logística">Pilar 02 • Fornecimento & Logística</option>
                    <option value="Gestão de Imóveis">Pilar 03 • Gestão de Imóveis & Espaços</option>
                    <option value="Business Hub">Pilar 04 • Day Offices & Hub flexível</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 font-sans">A Sua Mensagem *</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explique detalhadamente no que a SIG o pode apoiar ou auditar."
                  className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                  required
                ></textarea>
              </div>

              {/* consent check */}
              <div className="flex items-start space-x-2.5 pb-2">
                <input
                  type="checkbox"
                  id="consent_contact"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                  required
                />
                <label htmlFor="consent_contact" className="text-[11px] sm:text-xs text-slate-500 leading-relaxed select-none cursor-pointer font-light">
                  Autorizo o processamento destes dados de contacto estritamente sob a{" "}
                  <span
                    onClick={(e) => {
                      e.preventDefault();
                      openLegalModal("privacy");
                    }}
                    className="text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    Política de Privacidade da SIG, SA
                  </span>{" "}
                  e{" "}
                  <span
                    onClick={(e) => {
                      e.preventDefault();
                      openLegalModal("terms");
                    }}
                    className="text-blue-600 hover:underline font-semibold cursor-pointer"
                  >
                    Termos de Uso
                  </span>{" "}
                  para retorno telefónico ou por correio electrónico.
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 disabled:bg-slate-200 disabled:text-slate-400"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                    <span>A Processar Pedido...</span>
                  </>
                ) : (
                  <span>Submeter Contacto Geral</span>
                )}
              </button>

            </form>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}

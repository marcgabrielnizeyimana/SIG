import React, { useState } from "react";
import { Car, Check, AlertTriangle, Loader2, Wrench, Settings } from "lucide-react";
import { SERVICES_DATA } from "../data";
import { ClientType } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface AutoConciergeProps {
  onSuccess: (data: { orderId: string; clientName: string }) => void;
}

const CAROUSEL_IMAGES = [
  "/auto-concierge-slide-1.jpg",
  "/auto-concierge-slide-2.jpg",
  "/auto-concierge-slide-3.jpg",
  "/auto-concierge-slide-4.jpg",
  "/auto-concierge-slide-5.jpg"
];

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

export function AutoConcierge({ onSuccess }: AutoConciergeProps) {
  const data = SERVICES_DATA.auto_concierge;
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 4500); // 4.5 seconds for a smooth, relaxed slideshow
    return () => clearInterval(interval);
  }, []);

  // Form states
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientCity, setClientCity] = useState("Maputo");
  const [clientType, setClientType] = useState<ClientType>("particular");
  
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [vehicleMileage, setVehicleMileage] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [canCirculate, setCanCirculate] = useState<boolean>(true);
  const [urgency, setUrgency] = useState<"baixa" | "media" | "alta">("media");
  const [preferredService, setPreferredService] = useState("diagnóstico");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!clientName || !clientPhone || !clientEmail || !vehicleMake || !vehicleModel || !issueDescription) {
      setErrorMsg("Por favor, preencha todos os campos obrigatórios assinalados com (*).");
      return;
    }

    if (!consent) {
      setErrorMsg("É necessário consentir o contacto operacional da SIG para submeter o seu pedido.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "auto_concierge",
          clientName,
          clientPhone,
          clientEmail,
          clientCity,
          clientType,
          vehicleMake,
          vehicleModel,
          vehicleYear,
          vehicleMileage,
          issueDescription,
          canCirculate,
          urgency,
          preferredService,
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onSuccess({
          orderId: resData.orderId,
          clientName: clientName
        });
      } else {
        setErrorMsg(resData.error || "Ocorreu um erro ao submeter o seu pedido. Tente novamente.");
      }
    } catch (err) {
      console.error("Auto Concierge submission failed:", err);
      setErrorMsg("Não foi possível contactar o servidor local da SIG. Por favor, verifique a sua ligação.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="auto-concierge-page">
      {/* 1. Header Banner */}
      <section 
        className="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="auto-banner"
        style={{ backgroundImage: "url('/capa-care-auto.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/65 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-4 relative z-10"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Care Auto SIG
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            {data.tagline}
          </p>
        </motion.div>
      </section>

      {/* 1.1 New Photo-inspired Hero Section with Mechanical Assembly Simulation */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-hidden" id="auto-photo-hero">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              O teu carro tem um problema.<br />
              <span className="text-blue-600">O teu tempo não.</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-light leading-relaxed max-w-xl">
              Gerir oficinas, procurar peças, acompanhar reparações — isso consome tempo e energia que devia estar noutro sítio. A SIG Care Auto trata de tudo isso por ti de forma supervisionada e com auditoria técnica rigorosa.
            </p>
            <div className="pt-2">
              <motion.button
                onClick={() => setIsModalOpen(true)}
                whileHover="hover"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
              >
                <span>SUBMETER PEDIDO</span>
                <motion.div
                  variants={{
                    hover: { rotate: 360, scale: 1.15 }
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <Wrench className="w-4 h-4 text-white" />
                </motion.div>
              </motion.button>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-5 relative"
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            {/* Assembly Simulation Interactive Frame */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-100 bg-slate-950">
              {/* Slideshow wrapper */}
              <div className="w-full h-full relative">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={currentSlide}
                    src={CAROUSEL_IMAGES[currentSlide]}
                    alt={`SIG Care Auto - Slide ${currentSlide + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              </div>

              {/* Carousel Navigation Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-25 flex space-x-2 bg-slate-900/60 backdrop-blur-sm px-3 py-1.5 rounded-full pointer-events-auto">
                {CAROUSEL_IMAGES.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      index === currentSlide 
                        ? "bg-blue-500 w-4" 
                        : "bg-white/50 hover:bg-white"
                    }`}
                    aria-label={`Ir para slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Educational / Audit Position */}
      <motion.section
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8"
        id="auto-details"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="space-y-6 text-center">
          <span className="text-xs uppercase font-bold tracking-widest font-mono text-blue-600 block">Como funciona o nosso serviço</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Nós não somos uma oficina mecânica.
          </h3>
          
          <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl text-xs sm:text-sm text-slate-700 shadow-sm leading-relaxed text-left space-y-2 max-w-2xl mx-auto">
            <div className="flex items-center space-x-2 text-amber-600 font-bold">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>Nota de Posicionamento Importante</span>
            </div>
            <p className="font-light">
              A SIG actua estritamente como a sua <strong>Gestora e Facilitadora Logística Auto</strong>. Não operamos calhas ou elevadores mecânicos próprios. Em vez disso, coordenamos, auditamos e inspecionamos o trabalho de oficinas parceiras referenciadas e de técnicos certificados em Maputo e através de parceiros e redes de fornecimento internacionais.
            </p>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed font-light max-w-2xl mx-auto">
            {data.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto pt-4">
            {data.features.map((feat, index) => (
              <div key={index} className="flex items-start space-x-2 text-xs sm:text-sm">
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700 leading-relaxed font-light">{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-8 text-center">
            <motion.button
              onClick={() => setIsModalOpen(true)}
              whileHover="hover"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer group"
            >
              <span>Submeter Pedido</span>
              <motion.div
                variants={{
                  hover: { rotate: 360, scale: 1.15 }
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <Wrench className="w-4 h-4 text-white" />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Form Popup Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div 
              className="bg-white rounded-3xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
            
            {/* Close button */}
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
            >
              <span className="sr-only">Fechar</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center space-x-2 font-display">
              <Car className="w-5 h-5 text-blue-600 animate-pulse" />
              <span>Solicitar Serviço Automóvel</span>
            </h3>

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2 shadow-sm animate-fade-in">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm font-sans">
              
              {/* Client Info Group */}
              <div className="border-b border-slate-100 pb-4 mb-4 space-y-4">
                <h4 className="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">1. Dados do Requerente</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Nome Completo / Empresa *</label>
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Contacto Telefónico (WhatsApp) *</label>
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Email Profissional *</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="Ex: rui@empresa.co.mz"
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

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Tipo de Cliente</label>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {(["particular", "empresa", "ong", "outro"] as ClientType[]).map((t) => (
                      <label key={t} className="inline-flex items-center space-x-2 text-xs text-slate-700 capitalize cursor-pointer">
                        <input
                          type="radio"
                          name="clientType"
                          value={t}
                          checked={clientType === t}
                          onChange={() => setClientType(t)}
                          className="text-blue-600 border-slate-300 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-medium">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vehicle parameters group */}
              <div className="border-b border-slate-100 pb-4 mb-4 space-y-4">
                <h4 className="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">2. Especificações da Viatura</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Marca da Viatura *</label>
                    <input
                      type="text"
                      value={vehicleMake}
                      onChange={(e) => setVehicleMake(e.target.value)}
                      placeholder="Ex: Toyota, Ford, Nissan"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Modelo *</label>
                    <input
                      type="text"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      placeholder="Ex: Hilux D4D, Ranger, Patrol"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Ano de Fabrico</label>
                    <input
                      type="text"
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(e.target.value)}
                      placeholder="Ex: 2021"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Quilometragem (Aprox.)</label>
                    <input
                      type="text"
                      value={vehicleMileage}
                      onChange={(e) => setVehicleMileage(e.target.value)}
                      placeholder="Ex: 85.000 km"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Serviço Pretendido</label>
                    <select
                      value={preferredService}
                      onChange={(e) => setPreferredService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    >
                      <option value="diagnóstico">Diagnóstico Técnico Detalhado</option>
                      <option value="reparacao_e_revisao">Reparação Corretiva & Revisão Anual</option>
                      <option value="peças_rsa">Fornecimento e Importação de Peças (Internacional)</option>
                      <option value="manutencao_preventiva">Manutenção Preventiva de Frotas</option>
                      <option value="avaliacao_pre_compra">Avaliação e Inspeção Pré-compra</option>
                      <option value="outro">Outro Serviço Especializado</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Urgência Logística</label>
                    <select
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    >
                      <option value="baixa">Baixa (Planeamento com Tempo)</option>
                      <option value="media">Média (A resolver esta semana)</option>
                      <option value="alta">Alta (Viatura imobilizada com urgência)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">A viatura pode circular com segurança?</label>
                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="inline-flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="canCirculate"
                        checked={canCirculate === true}
                        onChange={() => setCanCirculate(true)}
                        className="text-blue-600 focus:ring-0 cursor-pointer"
                      />
                      <span className="font-medium">Sim (Valet pode conduzir para diagnóstico)</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="canCirculate"
                        checked={canCirculate === false}
                        onChange={() => setCanCirculate(false)}
                        className="text-blue-600 focus:ring-0 cursor-pointer"
                      />
                      <span className="font-medium">Não (Requer Reboque)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Descrição do Problema / Peças a Adquirir *</label>
                  <textarea
                    rows={3}
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    placeholder="Indique ruídos, sintomas, histórico recente ou os números das peças originais se os possuir."
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Consent check */}
              <div className="flex items-start space-x-2.5 pb-2">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 border-slate-300 focus:ring-0 rounded bg-slate-50 cursor-pointer"
                  required
                />
                <label htmlFor="consent" className="text-[11px] sm:text-xs text-slate-500 select-none leading-relaxed cursor-pointer font-light">
                  Autorizo explicitamente a SIG, SA a processar estes dados operacionais e a partilhá-los estritamente com os parceiros técnicos avaliados com o intuito de estruturar a minha cotação de serviços.
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                    <span>A Processar e Analisar...</span>
                  </>
                ) : (
                  <span>Submeter</span>
                )}
              </button>

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </div>
  );
}

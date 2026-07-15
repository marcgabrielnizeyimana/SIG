import React, { useState } from "react";
import { Layers, Check, AlertTriangle, Calendar, Users, Coffee, Printer, Wifi, Loader2 } from "lucide-react";
import { SERVICES_DATA } from "../data";
import { ClientType } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface BusinessHubProps {
  onSuccess: (data: { orderId: string; clientName: string }) => void;
}

const CAROUSEL_IMAGES = [
  "/business-hub-slide-1.jpg",
  "/business-hub-slide-2.jpg",
  "/business-hub-slide-3.jpg",
  "/business-hub-slide-4.jpg"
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

export function BusinessHub({ onSuccess }: BusinessHubProps) {
  const data = SERVICES_DATA.business_hub;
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
  
  const [requestedDate, setRequestedDate] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState("1-2 pessoas");
  const [spaceType, setSpaceType] = useState<"estacao_trabalho" | "sala_reuniao" | "escritorio_privado">("estacao_trabalho");
  const [duration, setDuration] = useState<"horas" | "dia" | "semana" | "mes">("dia");
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [observations, setObservations] = useState("");
  const [consent, setConsent] = useState(false);

  const availableExtras = [
    { id: "impressao", label: "Acesso a Centro de Impressão" },
    { id: "videoconferencia", label: "Kit de Videoconferência HD" },
    { id: "cafe_premium", label: "Espresso & Lounge de Cafetaria" },
    { id: "secretariado", label: "Apoio de Secretaria / Receção" },
    { id: "parqueamento", label: "Parqueamento Privado com Vigilância" },
  ];

  const handleExtraChange = (id: string) => {
    if (additionalServices.includes(id)) {
      setAdditionalServices(additionalServices.filter((s) => s !== id));
    } else {
      setAdditionalServices([...additionalServices, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!clientName || !clientPhone || !clientEmail || !requestedDate) {
      setErrorMsg("Por favor, preencha todos os campos obrigatórios assinalados com (*).");
      return;
    }

    if (!consent) {
      setErrorMsg("Debe autorizar a submissão para bloquear o espaço no calendário da SIG.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "business_hub",
          clientName,
          clientPhone,
          clientEmail,
          clientCity,
          clientType,
          requestedDate,
          numberOfPeople,
          spaceType,
          duration,
          additionalServices,
          observations,
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onSuccess({
          orderId: resData.orderId,
          clientName: clientName
        });
      } else {
        setErrorMsg(resData.error || "Ocorreu um erro ao processar o agendamento. Tente novamente.");
      }
    } catch (err) {
      console.error("Business Hub booking failed:", err);
      setErrorMsg("Ocorreu um erro de ligação ao servidor central. Verifique a rede.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-16 overflow-x-hidden" id="business-hub-page">
      {/* Header Banner */}
      <section 
        className="relative py-28 px-4 sm:px-6 lg:px-8 text-center text-white bg-cover bg-center" 
        id="hub-banner"
        style={{ backgroundImage: "url('/capa-empresa.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/65 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-4 relative z-10"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Day Offices e Business Hub
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed font-sans">
            {data.tagline}
          </p>
        </motion.div>
      </section>

      {/* 1.1 New Photo-inspired Hero Section with Connectivity Network Assembly */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-hidden" id="hub-photo-hero">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              O teu dia-a-dia exige flexibilidade.<br />
              <span className="text-blue-600">O teu negócio exige prestígio.</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-light leading-relaxed max-w-xl">
              Escritórios virtuais, estações de trabalho flexíveis com internet de alta velocidade e salas de reunião equipadas — foca-te no teu crescimento enquanto nós cuidamos de toda a estrutura operacional.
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
                    hover: { scale: [1, 1.25, 1], transition: { repeat: Infinity, duration: 1.2 } }
                  }}
                >
                  <Layers className="w-4 h-4 text-white" />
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
            {/* Network Assembly Frame */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl border border-slate-100 bg-slate-950">
              {/* Slideshow wrapper */}
              <div className="w-full h-full relative">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={currentSlide}
                    src={CAROUSEL_IMAGES[currentSlide]}
                    alt={`SIG Business Hub - Slide ${currentSlide + 1}`}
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
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Details and Form */}
      <motion.section
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-center"
        id="hub-panels"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15, margin: "-12% 0px -12% 0px" }}
        variants={sectionVariants}
      >
        <div className="space-y-6">
          <span className="text-xs uppercase font-bold tracking-widest font-mono text-blue-600 block">Eficiência Espacial</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Lugar de Produtividade plug-and-play
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed font-light max-w-2xl mx-auto">
            {data.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto" id="hub-amenities-bullets">
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <Wifi className="w-5 h-5 text-blue-600 mx-auto mb-2" />
              <span className="font-bold text-slate-800 block text-xs">Fibra Estável</span>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal font-light">Alta velocidade ininterrupta.</p>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <Coffee className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
              <span className="font-bold text-slate-800 block text-xs">Coffee Lounge</span>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal font-light">Networking e relaxamento.</p>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <Printer className="w-5 h-5 text-purple-600 mx-auto mb-2" />
              <span className="font-bold text-slate-800 block text-xs">Impressão</span>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal font-light">Materiais e cópias rápidas.</p>
            </div>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-slate-200 font-sans max-w-2xl mx-auto text-left">
            <p className="text-xs uppercase font-bold font-mono tracking-wider text-slate-800">Estruturas e Conveniências Disponíveis:</p>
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
                  hover: { scale: [1, 1.25, 1], transition: { repeat: Infinity, duration: 1.2 } }
                }}
              >
                <Wifi className="w-4 h-4 text-white" />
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
              <Layers className="w-5 h-5 text-blue-600" />
              <span>Reservar Espaço / Informações</span>
            </h3>

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-lg flex items-start space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm font-sans">
              <div className="border-b border-slate-100 pb-4 mb-4 space-y-4">
                <h4 className="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">1. Dados do Utilizador</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Nome Completo *</label>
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Telemóvel (WhatsApp) *</label>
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
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Email de Preferência *</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="Ex: rui.tembe@gmail.com"
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Cidade *</label>
                    <select
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium font-sans"
                    >
                      <option value="Maputo">Maputo</option>
                      <option value="Matola">Matola</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Tipo de Perfil</label>
                  <select
                    value={clientType}
                    onChange={(e) => setClientType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                  >
                    <option value="particular">Particular / Consultor Independente</option>
                    <option value="empresa">Empresa Corporativa</option>
                    <option value="ong">ONG / Agência das Nações Unidas</option>
                  </select>
                </div>
              </div>

              {/* Reservation parameters */}
              <div className="border-b border-slate-100 pb-4 mb-4 space-y-4">
                <h4 className="text-slate-400 font-bold text-xs uppercase font-mono tracking-wider">2. Dados do Agendamento</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>Data Pretendida *</span>
                    </label>
                    <input
                      type="date"
                      value={requestedDate}
                      onChange={(e) => setRequestedDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-blue-600" />
                      <span>Número de Pessoas</span>
                    </label>
                    <select
                      value={numberOfPeople}
                      onChange={(e) => setNumberOfPeople(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    >
                      <option value="1 pessoa">Invidual (1 pessoa)</option>
                      <option value="2-4 pessoas">Pequena Equipa (2 a 4 pessoas)</option>
                      <option value="5-8 pessoas">Conselho / Reunião (5 a 8 pessoas)</option>
                      <option value="9-15 pessoas">Corp Executive (9 a 15 pessoas)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Estrutura Solicitada</label>
                    <select
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    >
                      <option value="estacao_trabalho">Estação Flexível (Hot Desk)</option>
                      <option value="sala_reuniao">Sala de Reuniões Climatizada</option>
                      <option value="escritorio_privado">Escritório Corporativo Privado</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Período de Ocupação</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium"
                    >
                      <option value="horas">Apenas algumas horas</option>
                      <option value="dia">Diário (1 dia completo)</option>
                      <option value="semana">Semanal (5 dias úteis)</option>
                      <option value="mes">Mensal (Plano de Subscrição)</option>
                    </select>
                  </div>
                </div>

                {/* Checklist extras */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">Serviços Adicionais Pretendidos:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                    {availableExtras.map((ext) => (
                      <label key={ext.id} className="flex items-center space-x-2 text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={additionalServices.includes(ext.id)}
                          onChange={() => handleExtraChange(ext.id)}
                          className="text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                        />
                        <span className="font-medium">{ext.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Observações ou Equipamentos Necessários</label>
                  <textarea
                    rows={2}
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    placeholder="Sinalize necessidades de projetor especial, quadro branco interativo ou assessoria de tradutor simultâneo."
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white text-slate-800 rounded-lg px-3.5 py-2.5 outline-none transition-all text-xs sm:text-sm font-medium placeholder:text-slate-400"
                  ></textarea>
                </div>
              </div>

              {/* Consent and terms */}
              <div className="flex items-start space-x-2.5 pb-2">
                <input
                  type="checkbox"
                  id="consent_hub"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 rounded bg-slate-50 border-slate-300 cursor-pointer"
                  required
                />
                <label htmlFor="consent_hub" className="text-[11px] sm:text-xs text-slate-500 leading-relaxed select-none cursor-pointer font-light">
                  Confirmo as especificações de reserva e autorizo a equipa de recepção da SIG a realizar pré-bloqueio.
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
                    <span>A Reservar Calendários...</span>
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

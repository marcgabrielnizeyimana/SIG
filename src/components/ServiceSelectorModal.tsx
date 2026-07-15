import { Car, Truck, Building, Briefcase, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServiceSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (page: string) => void;
}

export function ServiceSelectorModal({ isOpen, onClose, onSelect }: ServiceSelectorModalProps) {
  const services = [
    {
      id: "auto_concierge",
      title: "Care Auto",
      description: "Gestão técnica de frotas, manutenção preventiva e assistência rodoviária.",
      icon: Car,
      color: "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100 hover:border-blue-300",
      iconColor: "text-blue-600",
    },
    {
      id: "procurement",
      title: "Procurement e Logística",
      description: "Importações corporativas, compras assistidas de qualquer origem e entrega segura.",
      icon: Truck,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-300",
      iconColor: "text-emerald-600",
    },
    {
      id: "property_mgmt",
      title: "Gestão de Imóveis",
      description: "Manutenção predial integrada, higienização profissional e auditorias.",
      icon: Building,
      color: "bg-violet-50 text-violet-600 border-violet-100 hover:bg-violet-100 hover:border-violet-300",
      iconColor: "text-violet-600",
    },
    {
      id: "business_hub",
      title: "Business Hub",
      description: "Escritórios virtuais, internet de alta velocidade e salas de reunião equipadas.",
      icon: Briefcase,
      color: "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100 hover:border-amber-300",
      iconColor: "text-amber-600",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans" 
          id="service-selector-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white border border-slate-150 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden text-left"
            id="service-selector-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient gradients */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/5 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-600/5 blur-3xl pointer-events-none rounded-full" />

            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-slate-450 hover:text-slate-900 transition p-1.5 rounded-full hover:bg-slate-55 cursor-pointer border border-slate-100 bg-white shadow-sm"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Selecione o Serviço Desejado
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed font-light">
                Escolha uma das especialidades da SIG, SA para ser direcionado à secção certa e prosseguir com a sua solicitação.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => onSelect(service.id)}
                    className={`flex flex-col items-start p-5 rounded-xl border text-left transition-all duration-300 group cursor-pointer hover:shadow-md ${service.color}`}
                  >
                    <div className="p-3 rounded-lg bg-white shadow-sm mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
                      <Icon className={`w-6 h-6 ${service.iconColor}`} />
                    </div>
                    <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-1.5">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 text-xs font-light leading-relaxed">
                      {service.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
              >
                Cancelar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

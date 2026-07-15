import { CheckCircle, X, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface FormSuccessProps {
  orderId: string;
  clientName: string;
  onClose: () => void;
  goToAdmin?: () => void;
  title?: string;
  message?: string;
}

export function FormSuccess({ orderId, clientName, onClose, title }: FormSuccessProps) {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans animate-fade-in" id="form-success-overlay">
      <motion.div
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden text-left"
        id="form-success-modal"
      >
        {/* Subtle decorative grid background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-600/5 blur-3xl pointer-events-none rounded-full" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition p-1 rounded-full hover:bg-slate-50 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          {/* Animated checkmark circle */}
          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-full mb-6">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {title || "Pedido Submetido com Sucesso!"}
          </h3>
          
          <p className="text-slate-600 text-sm mt-3 leading-relaxed font-light">
            Olá, <strong className="text-slate-900 font-bold">{clientName}</strong>. Recebemos as informações com sucesso no sistema interno da SIG, SA.
          </p>

          {/* Tracking ID Ticket Block */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 w-full my-6 flex flex-col items-center justify-center relative">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-mono">Código de Rastreamento (Ticket)</span>
            <span className="text-xl sm:text-2xl font-mono font-extrabold text-blue-600 tracking-wider mt-1">{orderId}</span>
            <div className="w-full border-t border-slate-200 my-2.5" />
            <div className="flex items-center space-x-2 text-xs text-slate-600">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-light">Resposta estratégica garantida em menos de 12 horas úteis</span>
            </div>
          </div>

          <div className="text-left bg-slate-50 border border-slate-100 rounded-xl p-4 w-full text-xs text-slate-700 leading-relaxed mb-6 space-y-2">
            <span className="font-bold text-slate-800 block uppercase font-mono tracking-wider text-[10px]">Próximos Passos Operacionais da SIG:</span>
            <p className="font-light">1. <strong className="text-blue-600 font-bold">Auditoria Preliminar:</strong> O nosso gestor de conta analisará as especificações e o diagnóstico técnico do pedido.</p>
            <p className="font-light">2. <strong className="text-emerald-700 font-bold">Análise Inteligente:</strong> O motor de IA (Gemini) formula cotações estimadas e sugere parceiros idóneos.</p>
            <p className="font-light">3. <strong className="text-blue-600 font-bold">Contacto Directo:</strong> Ligaremos de imediato para alinhar detalhes de coleta ou cotação final.</p>
          </div>

          {/* Action Navigation */}
          <div className="w-full">
            <button
              onClick={onClose}
              className="w-full py-3.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition duration-200 cursor-pointer shadow-lg shadow-blue-500/20"
            >
              Concluir e Voltar ao Site
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

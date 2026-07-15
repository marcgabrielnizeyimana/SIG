import React from "react";
import { X, Shield, FileText, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export type LegalModalType = "terms" | "privacy" | null;

export function openLegalModal(type: LegalModalType) {
  window.dispatchEvent(new CustomEvent("open-legal-modal", { detail: type }));
}

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isTerms = type === "terms";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
        {/* Backdrop Click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[88vh] flex flex-col bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                {isTerms ? <FileText className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-white">
                  {isTerms ? "Termos de Uso" : "Política de Privacidade"}
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Última atualização: 2 de julho de 2026
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm sm:text-base leading-relaxed text-slate-300 font-sans">
            {isTerms ? (
              <>
                <p className="text-slate-200 font-medium">
                  Bem-vindo ao website da SIG, SA – Serviços Integrados de Gestão Operacional. Ao aceder e utilizar este website, o utilizador concorda com os presentes Termos de Uso. Caso não concorde com qualquer disposição destes termos, deverá interromper a utilização do website.
                </p>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">1. Sobre a SIG</h3>
                  <p>
                    A SIG é uma empresa moçambicana especializada na gestão operacional integrada, coordenação de serviços e facilitação de soluções para empresas, organizações e particulares.
                  </p>
                  <p>
                    O nosso compromisso é simplificar processos operacionais, coordenando fornecedores e parceiros qualificados para prestar serviços de forma eficiente, transparente e profissional.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">2. Finalidade do Website</h3>
                  <p>Este website tem como objetivo:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>apresentar institucionalmente a SIG;</li>
                    <li>divulgar os serviços prestados;</li>
                    <li>permitir pedidos de informação e propostas comerciais;</li>
                    <li>facilitar o contacto entre clientes e a SIG;</li>
                    <li>disponibilizar formulários para solicitação de serviços;</li>
                    <li>servir de plataforma de comunicação institucional.</li>
                  </ul>
                  <p className="pt-1 text-slate-400 italic">
                    O website não constitui uma plataforma de contratação automática de serviços.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">3. Natureza dos Serviços</h3>
                  <p>
                    A SIG atua como empresa de gestão operacional, coordenação e facilitação de serviços.
                  </p>
                  <p>
                    Salvo indicação expressa em contrário, a SIG não executa diretamente serviços técnicos especializados, recorrendo, quando necessário, a parceiros, fornecedores ou prestadores devidamente qualificados.
                  </p>
                  <p>
                    No caso do serviço Care Auto, a SIG não é uma oficina mecânica nem presta serviços de reparação automóvel diretamente, atuando como coordenadora do processo junto de oficinas e técnicos parceiros.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">4. Pedidos de Serviço</h3>
                  <p>
                    O envio de formulários através do website representa apenas um pedido de contacto ou manifestação de interesse.
                  </p>
                  <p>
                    A submissão de um formulário não cria qualquer obrigação contratual entre a SIG e o utilizador.
                  </p>
                  <p>
                    A prestação de qualquer serviço dependerá de avaliação, disponibilidade, aceitação da proposta comercial e eventual celebração de contrato.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">5. Responsabilidades do Utilizador</h3>
                  <p>Ao utilizar o website, o utilizador compromete-se a:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>fornecer informações verdadeiras e atualizadas;</li>
                    <li>utilizar o website de forma lícita;</li>
                    <li>não praticar atos que comprometam a segurança do website;</li>
                    <li>não introduzir vírus, malware ou qualquer código malicioso;</li>
                    <li>não utilizar o website para fins ilícitos ou fraudulentos.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">6. Propriedade Intelectual</h3>
                  <p>
                    Todo o conteúdo deste website, incluindo textos, imagens, logótipos, ícones, elementos gráficos, marcas, design, software e demais materiais, pertence à SIG ou é utilizado mediante autorização.
                  </p>
                  <p>
                    É proibida a reprodução, distribuição ou utilização destes conteúdos sem autorização prévia e escrita da SIG.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">7. Ligações para Terceiros</h3>
                  <p>
                    O website poderá conter ligações para websites de terceiros, incluindo parceiros, fornecedores e redes sociais.
                  </p>
                  <p>
                    A SIG não é responsável pelo conteúdo, políticas ou práticas desses websites.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">8. Limitação de Responsabilidade</h3>
                  <p>A SIG envida todos os esforços para manter as informações atualizadas e corretas.</p>
                  <p>Todavia, não garante que:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>todas as informações estejam permanentemente atualizadas;</li>
                    <li>o website esteja continuamente disponível;</li>
                    <li>o website esteja totalmente livre de erros técnicos.</li>
                  </ul>
                  <p className="pt-1">
                    A utilização das informações disponibilizadas é da responsabilidade do utilizador.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">9. Alterações</h3>
                  <p>
                    A SIG poderá alterar estes Termos de Uso a qualquer momento.
                  </p>
                  <p>
                    A versão mais recente estará sempre disponível neste website.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">10. Lei Aplicável</h3>
                  <p>
                    Os presentes Termos de Uso são regidos pelas leis da República de Moçambique.
                  </p>
                  <p>
                    Quaisquer litígios serão submetidos aos tribunais competentes da República de Moçambique, salvo disposição legal em contrário.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">11. Contactos</h3>
                  <p>
                    Para qualquer questão relacionada com estes Termos de Uso, poderá contactar a SIG através dos canais oficiais disponibilizados na página de Contactos do website.
                  </p>
                </section>
              </>
            ) : (
              <>
                <p className="text-slate-200 font-medium">
                  A SIG, SA – Serviços Integrados de Gestão Operacional, respeita a privacidade dos seus clientes, parceiros e visitantes.
                </p>
                <p>
                  Esta Política de Privacidade explica como recolhemos, utilizamos, armazenamos e protegemos os dados pessoais obtidos através do website.
                </p>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">1. Dados Recolhidos</h3>
                  <p>Dependendo do formulário utilizado, poderemos recolher:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>nome;</li>
                    <li>telefone;</li>
                    <li>endereço de email;</li>
                    <li>cidade;</li>
                    <li>empresa ou organização;</li>
                    <li>tipo de cliente;</li>
                    <li>informações relativas à solicitação de serviço;</li>
                    <li>dados sobre viaturas;</li>
                    <li>informações relativas a imóveis ou espaços;</li>
                    <li>documentos enviados pelo utilizador;</li>
                    <li>fotografias anexadas;</li>
                    <li>qualquer outra informação fornecida voluntariamente.</li>
                  </ul>
                  <p className="pt-2">Também poderão ser recolhidos dados técnicos, como:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>endereço IP;</li>
                    <li>tipo de navegador;</li>
                    <li>sistema operativo;</li>
                    <li>páginas visitadas;</li>
                    <li>data e hora de acesso;</li>
                    <li>cookies e tecnologias semelhantes.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">2. Finalidade da Recolha</h3>
                  <p>Os dados recolhidos são utilizados para:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>responder a pedidos de informação;</li>
                    <li>preparar propostas comerciais;</li>
                    <li>prestar serviços solicitados;</li>
                    <li>contactar clientes;</li>
                    <li>melhorar os serviços da SIG;</li>
                    <li>gerir comunicações;</li>
                    <li>cumprir obrigações legais;</li>
                    <li>prevenir fraude e utilização indevida do website;</li>
                    <li>realizar análises estatísticas sobre a utilização do website.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">3. Base de Tratamento</h3>
                  <p>Os dados são tratados com base em:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>consentimento do utilizador;</li>
                    <li>execução de diligências pré-contratuais;</li>
                    <li>cumprimento de obrigações legais;</li>
                    <li>interesse legítimo da SIG na gestão da relação com clientes e parceiros.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">4. Partilha de Dados</h3>
                  <p>A SIG poderá partilhar dados pessoais apenas quando necessário para a prestação dos serviços, incluindo com:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>oficinas parceiras;</li>
                    <li>fornecedores;</li>
                    <li>empresas de logística;</li>
                    <li>empresas de manutenção;</li>
                    <li>prestadores de serviços tecnológicos;</li>
                    <li>empresas de alojamento do website;</li>
                    <li>plataformas de gestão de formulários;</li>
                    <li>autoridades públicas quando exigido por lei.</li>
                  </ul>
                  <p className="pt-1">
                    A SIG procura garantir que todos os parceiros tratam os dados com níveis adequados de segurança e confidencialidade.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">5. Conservação dos Dados</h3>
                  <p>
                    Os dados pessoais serão conservados apenas pelo período necessário para cumprir as finalidades para as quais foram recolhidos ou pelo prazo exigido por lei.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">6. Segurança</h3>
                  <p>A SIG adota medidas técnicas e organizacionais adequadas para proteger os dados pessoais contra:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>acesso não autorizado;</li>
                    <li>perda;</li>
                    <li>destruição;</li>
                    <li>alteração;</li>
                    <li>divulgação indevida.</li>
                  </ul>
                  <p className="pt-1">
                    Apesar dos esforços de segurança, nenhuma transmissão pela Internet pode ser considerada absolutamente segura.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">7. Cookies</h3>
                  <p>O website poderá utilizar cookies para:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>melhorar a experiência do utilizador;</li>
                    <li>memorizar preferências;</li>
                    <li>medir estatísticas de utilização;</li>
                    <li>otimizar o desempenho do website.</li>
                  </ul>
                  <p className="pt-1">
                    O utilizador poderá gerir ou desativar cookies nas definições do seu navegador.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">8. Google Analytics e Ferramentas Semelhantes</h3>
                  <p>
                    O website poderá utilizar ferramentas analíticas para compreender a utilização do website e melhorar os serviços disponibilizados.
                  </p>
                  <p>
                    Estas ferramentas podem recolher informações estatísticas de forma automática.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">9. Direitos do Titular dos Dados</h3>
                  <p>O utilizador poderá, nos termos da legislação aplicável:</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-300">
                    <li>solicitar acesso aos seus dados pessoais;</li>
                    <li>solicitar a correção de dados incorretos;</li>
                    <li>solicitar a eliminação dos seus dados quando legalmente aplicável;</li>
                    <li>retirar o consentimento previamente concedido;</li>
                    <li>solicitar limitação do tratamento;</li>
                    <li>apresentar reclamação junto das autoridades competentes.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">10. Comunicações</h3>
                  <p>
                    Ao submeter um formulário, o utilizador autoriza a SIG a contactá-lo através de telefone, email, WhatsApp ou outros meios adequados relativamente ao pedido efetuado.
                  </p>
                  <p>
                    A SIG não enviará comunicações promocionais sem fundamento legal ou consentimento, quando este seja exigido.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">11. Alterações à Política de Privacidade</h3>
                  <p>
                    Esta Política poderá ser alterada periodicamente.
                  </p>
                  <p>
                    A versão mais recente estará sempre disponível neste website.
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-base font-bold text-white font-display">12. Contactos</h3>
                  <p>
                    Para exercer qualquer direito relacionado com os seus dados pessoais ou esclarecer dúvidas sobre esta Política de Privacidade, o utilizador poderá contactar a SIG através dos contactos oficiais disponibilizados no website.
                  </p>
                </section>
              </>
            )}
          </div>

          {/* Footer of Modal */}
          <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between sticky bottom-0 z-20">
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">
              SIG, SA • Moçambique
            </span>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center justify-center space-x-2"
            >
              <Check className="w-4 h-4" />
              <span>Compreendi e Fechar</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

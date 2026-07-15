export function WhatsAppButton() {
  const phoneNumber = "258829445678"; // Real SIG Moz WhatsApp phone
  const welcomeText = "Olá, SIG. Gostaria de solicitar informação sobre os vossos serviços.";
  const encodedText = encodeURIComponent(welcomeText);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2 font-sans" id="wa-sticky-bubble">
      {/* Label popover */}
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-slate-900 text-slate-200 text-xs font-medium border border-slate-700 shadow-xl opacity-90 hover:opacity-100 transition-opacity">
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse mr-2"></span>
        WhatsApp SIG (+258 82 944 5678)
      </span>
      {/* Sticky Rounded WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 group"
        aria-label="Contactar no WhatsApp"
        id="wa-float-btn"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-20 group-hover:scale-125 animate-ping duration-1000"></span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-8 h-8 text-white relative z-10"
        >
          <path d="M11.996 0C5.372 0 0 5.373 0 11.996c0 2.115.553 4.181 1.603 6.008L.055 23.498l5.656-1.485a11.942 11.942 0 0 0 6.285 1.777h.005c6.623 0 11.996-5.373 11.996-11.996 0-3.21-1.25-6.228-3.518-8.497A11.928 11.928 0 0 0 11.996 0zm0 21.787h-.004a9.782 9.782 0 0 1-4.992-1.365l-.358-.212-3.711.974.99-3.618-.233-.372a9.782 9.782 0 0 1-1.503-5.204c0-5.405 4.398-9.802 9.807-9.802 2.62 0 5.083 1.02 6.935 2.873 1.851 1.853 2.871 4.316 2.871 6.935 0 5.405-4.397 9.802-9.802 9.802zm5.381-7.362c-.295-.148-1.745-.861-2.015-.959-.27-.098-.468-.148-.666.148-.196.295-.762.959-.935 1.156-.172.197-.344.221-.639.074-.295-.148-1.242-.458-2.366-1.462-.876-.783-1.468-1.749-1.64-2.045-.172-.295-.018-.454.13-.601.134-.133.295-.344.443-.516.148-.172.197-.295.295-.492.098-.197.049-.369-.025-.516-.074-.148-.666-1.603-.912-2.195-.24-.576-.484-.498-.666-.508-.172-.008-.369-.008-.566-.008-.197 0-.516.074-.787.369-.27.295-1.033 1.009-1.033 2.46 0 1.451 1.058 2.853 1.205 3.05.148.197 2.08 3.176 5.042 4.454.704.304 1.254.486 1.683.623.708.225 1.353.193 1.862.117.568-.084 1.745-.713 1.991-1.402.246-.689.246-1.28.172-1.402-.074-.123-.27-.197-.565-.344z" />
        </svg>
      </a>
    </div>
  );
}

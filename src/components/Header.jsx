export default function Header({ onReset }) {
  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-[#E2E8F0] sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <button
          type="button"
          onClick={onReset}
          aria-label="Ana sayfaya dön"
          className="flex items-center gap-2.5 w-fit bg-transparent border-0 p-0 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 rounded-md"
        >
          <img
            src={`${import.meta.env.BASE_URL}sahtemilogo.png`}
            alt="SahteMi? Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="font-extrabold tracking-tight text-xl text-[#0F172A] leading-none select-none">
            SahteMi
            <span className="text-[#2563EB]">?</span>
          </span>
        </button>

        <p className="text-xs sm:text-sm text-[#64748B]">
          SMS, WhatsApp ve link analiz aracı
        </p>
      </div>
    </header>
  );
}

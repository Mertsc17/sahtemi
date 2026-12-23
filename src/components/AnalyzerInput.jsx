import { SAMPLE_MESSAGES } from '../utils/samples';

const SAMPLE_DOT_CLASS = {
  'edevlet-icra': 'bg-red-500',
  'ptt-kargo': 'bg-amber-500',
  'safe-message': 'bg-emerald-500',
};

export default function AnalyzerInput({
  text,
  onChange,
  onAnalyze,
  onClear,
  onSelectSample,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze();
  };

  const isEmpty = !text.trim();

  return (
    <section className="bg-white border border-[#E2E8F0]/90 rounded-xl shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-5 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="message-input"
            className="block text-sm font-semibold text-[#0F172A] mb-2"
          >
            Mesaj veya Bağlantı Metni
          </label>
          <textarea
            id="message-input"
            rows={4}
            maxLength={5000}
            value={text}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Şüpheli SMS, WhatsApp mesajı veya bağlantıyı buraya yapıştırın..."
            className="w-full min-h-[120px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none resize-y transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            disabled={isEmpty}
            className={
              isEmpty
                ? 'px-4 py-2 bg-[#2563EB]/60 text-white/90 font-semibold text-sm cursor-not-allowed rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 focus-visible:ring-offset-2 transition-all'
                : 'px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm rounded-lg shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 focus-visible:ring-offset-2 transition-all cursor-pointer'
            }
          >
            Analiz Et
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={!text}
            className="px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] disabled:opacity-45 disabled:cursor-not-allowed text-[#475569] font-medium text-sm transition-colors cursor-pointer"
          >
            Temizle
          </button>
        </div>
      </form>

      <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
        <p className="text-xs font-medium text-[#64748B] mb-2">
          Hazır Örneklerle Dene
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_MESSAGES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample.text)}
              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0] hover:text-[#0F172A] font-medium transition-colors cursor-pointer"
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  SAMPLE_DOT_CLASS[sample.id] || 'bg-slate-400'
                }`}
              />
              {sample.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

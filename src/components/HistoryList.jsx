function getScoreBadgeClass(level) {
  if (level === 'danger') {
    return 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]';
  }
  if (level === 'warning') {
    return 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]';
  }
  return 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]';
}

export default function HistoryList({ history, onSelect, onClearHistory }) {
  return (
    <aside className="bg-white border border-[#E2E8F0]/90 rounded-xl shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-5 h-fit">
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E2E8F0]">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
          Son Analizler ({history.length}/5)
        </h2>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] underline underline-offset-2 cursor-pointer"
          >
            Geçmişi Temizle
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-xs text-[#64748B] leading-relaxed">
          Henüz kayıtlı analiz bulunmuyor. Son 5 analiz yalnızca bu tarayıcıda tutulur.
        </p>
      ) : (
        <ul className="space-y-2">
          {history.map((item, idx) => {
            const safeText = typeof item?.text === 'string' ? item.text : '';
            const preview =
              safeText.length > 50 ? `${safeText.slice(0, 50)}…` : safeText;
            return (
              <li key={item?.id ?? idx}>
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="w-full text-left p-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0F172A] transition-colors space-y-2 cursor-pointer"
                >
                  <p className="text-xs text-[#0F172A] break-words leading-relaxed">
                    {preview}
                  </p>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-md border font-semibold tabular-nums ${getScoreBadgeClass(
                        item?.level
                      )}`}
                    >
                      Skor: {item?.score ?? 0}
                    </span>
                    <span className="text-[#64748B] tabular-nums">
                      {item?.date || ''}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}

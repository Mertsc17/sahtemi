import { useEffect, useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';

const LEVEL_CONFIG = {
  safe: {
    label: 'Bilinen risk işareti bulunamadı',
    shareLabel: 'Bilinen risk işareti bulunamadı',
    badgeClass: 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]',
    barClass: 'bg-[#166534]',
  },
  warning: {
    label: 'Şüpheli',
    shareLabel: 'Şüpheli',
    badgeClass: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
    barClass: 'bg-[#92400E]',
  },
  danger: {
    label: 'Yüksek Risk',
    shareLabel: 'Yüksek Risk',
    badgeClass: 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]',
    barClass: 'bg-[#991B1B]',
  },
};

const SEVERITY_BADGE = {
  low: {
    label: 'Düşük',
    className: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#475569]',
  },
  medium: {
    label: 'Orta',
    className: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
  },
  high: {
    label: 'Yüksek',
    className: 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]',
  },
};

const OFFICIAL_LINK_CLASS =
  'inline-flex items-center gap-0.5 font-medium text-[#0369A1] underline underline-offset-2 hover:text-[#0C4A6E]';

const SUBDOMAIN_INSTITUTION_KEYWORDS = [
  'turkiye',
  'turklye',
  'edevlet',
  'e-devlet',
  'edeviet',
  'e-deviet',
  'ptt',
  'uyap',
  'gib',
  'egm',
  'icra',
  'sgk',
  'vergi',
];

const TR_ASCII_MAP = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  I: 'i',
  İ: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

function hasInstitutionInSubdomain(subdomain) {
  if (!subdomain) return false;
  const lower = subdomain.toLowerCase();
  return SUBDOMAIN_INSTITUTION_KEYWORDS.some((kw) => lower.includes(kw));
}

function renderTopicGuidance(topic) {
  if (topic === 'edevlet') {
    return (
      <>
        Hakkınızda bir dava veya icra dosyası olup olmadığını mesajdaki linke
        tıklamadan doğrudan{' '}
        <a
          href="https://www.turkiye.gov.tr"
          target="_blank"
          rel="noopener noreferrer"
          className={OFFICIAL_LINK_CLASS}
        >
          turkiye.gov.tr
          <ExternalLink className="w-3 h-3" />
        </a>{' '}
        veya{' '}
        <a
          href="https://vatandas.uyap.gov.tr"
          target="_blank"
          rel="noopener noreferrer"
          className={OFFICIAL_LINK_CLASS}
        >
          UYAP Vatandaş Portal
          <ExternalLink className="w-3 h-3" />
        </a>
        &apos;dan kontrol edin.
      </>
    );
  }

  if (topic === 'ptt') {
    return (
      <>
        Kargo ve teslimat durumunuzu sadece{' '}
        <a
          href="https://gonderitakip.ptt.gov.tr"
          target="_blank"
          rel="noopener noreferrer"
          className={OFFICIAL_LINK_CLASS}
        >
          gonderitakip.ptt.gov.tr
          <ExternalLink className="w-3 h-3" />
        </a>{' '}
        adresinden veya kargonun kendi resmi uygulamasından sorgulayın.
      </>
    );
  }

  if (topic === 'gib') {
    return (
      <>
        Vergi borcu veya ceza bildirimlerini Dijital Vergi Dairesi (
        <a
          href="https://gib.gov.tr"
          target="_blank"
          rel="noopener noreferrer"
          className={OFFICIAL_LINK_CLASS}
        >
          gib.gov.tr
          <ExternalLink className="w-3 h-3" />
        </a>
        ) üzerinden teyit edin.
      </>
    );
  }

  if (topic === 'banka') {
    return 'Mesajdaki numarayı aramayın ve linke girmeyin. Kartınızın arkasındaki resmi müşteri hizmetleri numarasını arayın.';
  }

  return null;
}

const WORD_CHAR_REGEX = /[a-z0-9çğıöşü]/;

const PREFIX_HIGHLIGHT_KEYWORDS = new Set([
  'şifre',
  'sifre',
  'kart',
  'kart numara',
  'ceza',
  'kargo',
  'gönderi',
  'gonderi',
  'paket',
  'banka',
  'hesap',
  'hesab',
  'onay kodu',
  'sms kodu',
]);

function isWordBoundary(haystack, start, end) {
  const before = start > 0 ? haystack[start - 1] : '';
  const after = end < haystack.length ? haystack[end] : '';
  return !WORD_CHAR_REGEX.test(before) && !WORD_CHAR_REGEX.test(after);
}

function isStartWordBoundary(haystack, start) {
  const before = start > 0 ? haystack[start - 1] : '';
  return !WORD_CHAR_REGEX.test(before);
}

function normalizeCharByChar(text, mode) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (mode === 'tr') {
      out += ch.toLocaleLowerCase('tr-TR').replace(/\u0307/g, '').charAt(0) || ch;
    } else {
      out +=
        TR_ASCII_MAP[ch] ||
        ch.toLowerCase().replace(/\u0307/g, '').charAt(0) ||
        ch;
    }
  }
  return out;
}

function renderHighlightedText(text, findings, urlsFound) {
  if (!text) return null;

  const urlSet = new Set((urlsFound || []).map((u) => u.toLowerCase()));
  const entries = [];

  for (const finding of findings || []) {
    if (!Array.isArray(finding?.matches)) continue;
    for (const term of finding.matches) {
      if (!term) continue;
      const isLink = urlSet.has(term.toLowerCase());
      const priority = finding.severity === 'high' || isLink ? 2 : 1;
      entries.push({ term, priority, isLink });
    }
  }

  if (entries.length === 0) {
    return text;
  }

  const trText = normalizeCharByChar(text, 'tr');
  const asciiText = normalizeCharByChar(text, 'ascii');
  const levels = new Uint8Array(text.length);
  let hasHighlight = false;

  for (const { term, priority, isLink } of entries) {
    const trTerm = normalizeCharByChar(term, 'tr');
    const asciiTerm = normalizeCharByChar(term, 'ascii');
    const isPrefix =
      PREFIX_HIGHLIGHT_KEYWORDS.has(trTerm) ||
      PREFIX_HIGHLIGHT_KEYWORDS.has(asciiTerm);
    const candidates = trTerm === asciiTerm ? [trTerm] : [trTerm, asciiTerm];

    for (const needle of candidates) {
      if (!needle) continue;
      for (const haystack of [trText, asciiText]) {
        let pos = haystack.indexOf(needle);
        while (pos !== -1) {
          let end = pos + needle.length;
          const validBoundary = isLink
            ? true
            : isPrefix
              ? isStartWordBoundary(haystack, pos)
              : isWordBoundary(haystack, pos, end);
          if (validBoundary) {
            if (!isLink && isPrefix) {
              while (end < haystack.length && WORD_CHAR_REGEX.test(haystack[end])) {
                end += 1;
              }
            }
            for (let i = pos; i < end; i += 1) {
              if (priority > levels[i]) {
                levels[i] = priority;
              }
            }
            hasHighlight = true;
            pos = haystack.indexOf(needle, end);
          } else {
            pos = haystack.indexOf(needle, pos + 1);
          }
        }
      }
    }
  }

  if (!hasHighlight) {
    return text;
  }

  const parts = [];
  let start = 0;

  while (start < text.length) {
    const currentLevel = levels[start];
    let end = start + 1;
    while (end < text.length && levels[end] === currentLevel) {
      end += 1;
    }

    const slice = text.slice(start, end);
    if (currentLevel === 2) {
      parts.push(
        <mark
          key={start}
          className="bg-red-100 text-red-900 rounded px-1 font-medium"
        >
          {slice}
        </mark>
      );
    } else if (currentLevel === 1) {
      parts.push(
        <mark
          key={start}
          className="bg-amber-100 text-amber-900 rounded px-1 font-medium"
        >
          {slice}
        </mark>
      );
    } else {
      parts.push(slice);
    }

    start = end;
  }

  return parts;
}

function buildShareText(result, statusLabel) {
  const findings = result?.findings || [];
  const score = result?.score ?? 0;

  if (result?.level === 'safe' && findings.length === 0) {
    return `SahteMi? Kontrol Sonucu: ${score}/100 (Bilinen risk işareti bulunamadı). Mesajda belirgin bir risk sinyali bulunamadı, yine de kişisel bilgilerinizi paylaşırken dikkatli olun.`;
  }

  const risks = findings.map((item) => `- ${item.title}`).join('\n');
  const advice = result?.advice?.[0] || '';

  return [
    `SahteMi? Kontrol Sonucu: ${score}/100 (${statusLabel})`,
    '',
    'Bulunan riskler:',
    risks,
    '',
    `Öneri: ${advice}`,
  ].join('\n');
}

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [actionError, setActionError] = useState('');
  const timerRef = useRef(null);
  const errorTimerRef = useRef(null);
  const shareCardRef = useRef(null);

  const findings = Array.isArray(result?.findings) ? result.findings : [];
  const advice = Array.isArray(result?.advice) ? result.advice : [];
  const urlsFound = Array.isArray(result?.urlsFound) ? result.urlsFound : [];
  const originalText = result?.originalText || '';

  const highlightedMessage = useMemo(
    () => renderHighlightedText(originalText, findings, urlsFound),
    [originalText, findings, urlsFound]
  );

  useEffect(() => {
    setCopied(false);
    setActionError('');
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, [result]);

  if (!result) return null;

  const score = result?.score ?? 0;
  const baseConfig = LEVEL_CONFIG[result?.level] || LEVEL_CONFIG.safe;
  const hasLowRiskFindings = result?.level === 'safe' && findings.length > 0;
  const config = hasLowRiskFindings
    ? {
        ...baseConfig,
        label: 'Dikkat: Düşük Riskli İşaretler Var',
        shareLabel: 'Dikkat: Düşük Riskli İşaretler Var',
        badgeClass: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
        barClass: 'bg-[#92400E]',
      }
    : baseConfig;
  const detectedTopics = Array.isArray(result?.detectedTopics)
    ? result.detectedTopics
    : [];
  const links = Array.isArray(result?.links)
    ? result.links
    : urlsFound.map((url) => ({
        raw: url,
        subdomain: '',
        baseDomain: url,
        path: '',
        isOfficial: false,
      }));
  const showOfficialChannels =
    result?.level === 'warning' ||
    result?.level === 'danger' ||
    detectedTopics.length > 0;
  const topFindings = findings.slice(0, 4);

  function showTemporaryError(message) {
    setActionError(message);
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    errorTimerRef.current = setTimeout(() => {
      setActionError('');
    }, 3500);
  }

  async function handleCopyReport() {
    setActionError('');
    const textToCopy = buildShareText(result, config.label);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('clipboard_unavailable');
      }
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
      showTemporaryError('Rapor panoya kopyalanamadı. Tarayıcı iznini kontrol edin.');
    }
  }

  async function handleDownloadImage() {
    if (!shareCardRef.current || downloading) return;
    setActionError('');
    setDownloading(true);
    try {
      const dataUrl = await toPng(shareCardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#FFFFFF',
      });
      const link = document.createElement('a');
      link.download = `sahtemi-rapor-${score}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      showTemporaryError('Görsel indirilemedi. Lütfen tekrar deneyin.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <>
      <section className="bg-white border border-[#E2E8F0]/90 rounded-xl shadow-[0_2px_10px_rgba(15,23,42,0.04)] divide-y divide-[#E2E8F0]">
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0F172A]">
                Analiz Raporu
              </h2>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${config.badgeClass}`}
              >
                {config.label}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#166534]" />
                    <span className="text-[#166534]">Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Raporu Kopyala</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadImage}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{downloading ? 'Hazırlanıyor...' : 'Görsel İndir'}</span>
              </button>

              <div className="text-right tabular-nums">
                <span className="text-2xl font-bold text-[#0F172A]">
                  {score}
                </span>
                <span className="text-xs font-medium text-[#64748B] ml-1">
                  / 100
                </span>
              </div>
            </div>
          </div>

          {actionError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {actionError}
            </p>
          )}

          <div className="w-full h-2 rounded-sm bg-[#E2E8F0] overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${config.barClass}`}
              style={{ width: `${Math.max(score, 2)}%` }}
            />
          </div>
        </div>

        {originalText && (
          <div className="p-5 sm:p-6 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              İncelenen Mesaj
            </h3>
            <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] leading-relaxed whitespace-pre-wrap break-words">
              {highlightedMessage}
            </div>
          </div>
        )}

        {links.length > 0 && (
          <div className="p-5 sm:p-6 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Tespit Edilen Bağlantılar ({links.length})
            </h3>
            <ul className="space-y-2">
              {links.map((link) => {
                const showSubdomainWarning =
                  !link.isOfficial && hasInstitutionInSubdomain(link.subdomain);

                return (
                  <li
                    key={link.raw}
                    className="px-3 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] space-y-1"
                  >
                    <div className="text-xs font-mono break-all">
                      {link.subdomain && (
                        <span className="text-slate-400">{link.subdomain}</span>
                      )}
                      <span
                        className={
                          link.isOfficial
                            ? 'text-emerald-700 font-bold'
                            : 'text-red-700 font-bold bg-red-50 px-1 rounded'
                        }
                      >
                        {link.baseDomain}
                      </span>
                      {link.path && (
                        <span className="text-slate-400">{link.path}</span>
                      )}
                    </div>
                    {showSubdomainWarning && (
                      <p className="text-xs text-red-700">
                        Dikkat: Bu bağlantı aslında{' '}
                        <span className="font-semibold">{link.baseDomain}</span>{' '}
                        adresine gidiyor.
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            Bulgular ({findings.length})
          </h3>

          {findings.length === 0 ? (
            <p className="text-sm text-[#475569]">
              Bu metinde tanımlı oltalama veya dolandırıcılık kuralına uyan bir risk işareti bulunmadı.
            </p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-md">
              {findings.map((item, idx) => {
                const sev = SEVERITY_BADGE[item?.severity] || SEVERITY_BADGE.low;
                return (
                  <li
                    key={`${item?.title || 'finding'}-${idx}`}
                    className="p-3.5 bg-[#F8FAFC] space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0F172A]">
                        {item?.title}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-md border ${sev.className}`}
                        >
                          {sev.label}
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-[#475569]">
                          +{item?.points ?? 0}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item?.reason}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {showOfficialChannels ? (
          <div className="p-5 sm:p-6 bg-[#F8FAFC] rounded-b-xl">
            <div className="p-4 rounded-lg bg-[#F0F9FF] border border-[#BAE6FD] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0C4A6E]">
                Ne Yapmalıyım? / Resmi Kanallar
              </h3>

              {detectedTopics.length > 0 ? (
                <ul className="space-y-2 text-sm text-[#0F172A] leading-relaxed list-disc list-inside">
                  {detectedTopics.map((topic) => (
                    <li key={topic}>{renderTopicGuidance(topic)}</li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-2 text-sm text-[#0F172A] leading-relaxed list-disc list-inside">
                  {advice.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              )}

              <p className="text-xs text-[#475569] pt-2 border-t border-[#BAE6FD]/80">
                Şüpheli SMS&apos;leri operatörünüze veya{' '}
                <a
                  href="https://tuketici.btk.gov.tr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={OFFICIAL_LINK_CLASS}
                >
                  BTK&apos;nın resmi kanallarına
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                şikayet edebilirsiniz.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6 bg-[#F8FAFC] rounded-b-xl space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
              Ne Yapmalıyım?
            </h3>
            <ul className="space-y-1.5 text-sm text-[#475569] list-disc list-inside leading-relaxed">
              {advice.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          pointerEvents: 'none',
        }}
      >
        <div
          ref={shareCardRef}
          className="rounded-xl space-y-5"
          style={{
            width: '600px',
            backgroundColor: '#FFFFFF',
            padding: '32px',
            border: '1px solid #E2E8F0',
            color: '#0F172A',
          }}
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}sahtemilogo.png`}
                alt="SahteMi?"
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold tracking-tight text-[#0F172A]">
                SahteMi?
              </span>
            </div>
            <span className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
              Kontrol Özeti
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-2">
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                Risk Skoru
              </div>
              <div className="flex items-baseline gap-1.5 mt-1 tabular-nums">
                <span className="text-5xl font-bold text-[#0F172A]">
                  {score}
                </span>
                <span className="text-lg font-medium text-[#64748B]">
                  / 100
                </span>
              </div>
            </div>

            <span
              className={`inline-flex items-center px-3.5 py-1.5 rounded-lg text-sm font-semibold border ${config.badgeClass}`}
            >
              {config.shareLabel}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-sm bg-[#E2E8F0] overflow-hidden">
            <div
              className={`h-full ${config.barClass}`}
              style={{ width: `${Math.max(score, 2)}%` }}
            />
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Öne Çıkan Bulgular
            </div>
            {topFindings.length === 0 ? (
              <p className="text-sm text-[#475569]">
                Mesajda belirgin bir risk sinyali bulunamadı.
              </p>
            ) : (
              <ul className="space-y-1.5 text-sm text-[#0F172A] list-disc list-inside">
                {topFindings.map((item, idx) => (
                  <li key={`${item?.title || 'top'}-${idx}`}>{item?.title}</li>
                ))}
              </ul>
            )}
          </div>

          {advice?.[0] && (
            <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#334155] leading-relaxed">
              <span className="font-semibold text-[#0F172A]">Öneri: </span>
              {advice[0]}
            </div>
          )}

          <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#64748B] text-center">
            Bu görsel bilgilendirme amaçlıdır. Kendi kontrolünüz için: SahteMi?
          </div>
        </div>
      </div>
    </>
  );
}

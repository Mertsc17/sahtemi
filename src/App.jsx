import { useState } from 'react';
import { Link2, Building2, AlertTriangle, CreditCard } from 'lucide-react';
import Header from './components/Header';
import AnalyzerInput from './components/AnalyzerInput';
import ResultCard from './components/ResultCard';
import HistoryList from './components/HistoryList';
import InfoSections from './components/InfoSections';
import Footer from './components/Footer';
import { analyzeMessage } from './utils/analyzer';

const HISTORY_KEY = 'sahtemi_history';

const CHECK_ITEMS = [
  {
    icon: Link2,
    title: 'Link & Alan Adı:',
    desc: 'Şüpheli uzantılar (.xyz, .top vb.), IP ve kısaltılmış linkler.',
  },
  {
    icon: Building2,
    title: 'Kurum Taklidi:',
    desc: 'e-Devlet/PTT adı geçip resmi .gov.tr içermeyen bağlantılar.',
  },
  {
    icon: AlertTriangle,
    title: 'Aciliyet & Korku Dili:',
    desc: '"Son 2 saat", "icra takibi", "hesabınız kapanacak" kalıpları.',
  },
  {
    icon: CreditCard,
    title: 'Veri & Para Talebi:',
    desc: 'Kart bilgisi, IBAN veya şifre isteyen ifadeler.',
  },
];

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.text === 'string' && item.text.trim())
      .slice(0, 5)
      .map((item, idx) => ({
        id: item.id ?? idx,
        text: item.text,
        score: typeof item.score === 'number' ? item.score : 0,
        level:
          item.level === 'danger' || item.level === 'warning'
            ? item.level
            : 'safe',
        date: typeof item.date === 'string' ? item.date : '',
      }));
  } catch {
    return [];
  }
}

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(loadHistory);

  const runAnalysis = (inputText) => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const analysis = analyzeMessage(trimmed);
    setResult(analysis);

    const newEntry = {
      id: Date.now(),
      text: trimmed,
      score: analysis.score,
      level: analysis.level,
      date: new Date().toLocaleString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setHistory((prev) => {
      const updated = [newEntry, ...prev].slice(0, 5);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch {
        return updated;
      }
      return updated;
    });
  };

  const handleAnalyze = () => runAnalysis(text);

  const handleClear = () => {
    setText('');
    setResult(null);
  };

  const handleReset = () => {
    setText('');
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSample = (sampleText) => {
    setText(sampleText);
    runAnalysis(sampleText);
  };

  const handleSelectHistory = (item) => {
    const safeText = typeof item?.text === 'string' ? item.text : '';
    if (!safeText.trim()) return;
    setText(safeText);
    setResult(analyzeMessage(safeText));
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      return;
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[#0F172A]">
      <Header onReset={handleReset} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <section className="pt-8 pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Şüpheli SMS ve Linkleri Anında Analiz Edin
          </h1>
          <p className="text-[#475569] text-base mt-2 max-w-3xl">
            Sahte e-Devlet, PTT, icra veya banka mesajlarındaki risk sinyallerini saniyeler içinde tarayın.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <AnalyzerInput
              text={text}
              onChange={setText}
              onAnalyze={handleAnalyze}
              onClear={handleClear}
              onSelectSample={handleSelectSample}
            />
            <ResultCard result={result} />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white border border-[#E2E8F0]/90 rounded-xl shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                Neleri Kontrol Ediyoruz?
              </h2>
              <ul className="space-y-3">
                {CHECK_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <Icon className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        <strong className="font-semibold text-[#0F172A]">
                          {item.title}
                        </strong>{' '}
                        {item.desc}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>

            <HistoryList
              history={history}
              onSelect={handleSelectHistory}
              onClearHistory={handleClearHistory}
            />
          </div>
        </div>

        <InfoSections />
      </main>

      <Footer />
    </div>
  );
}

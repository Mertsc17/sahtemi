import { useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  FileText,
  Landmark,
  Package,
  Scale,
} from 'lucide-react';

const OFFICIAL_INSTITUTIONS = [
  {
    name: 'e-Devlet Kapısı',
    domain: 'turkiye.gov.tr',
    description: 'Kamu hizmetleri ve giriş kontrolü',
    href: 'https://www.turkiye.gov.tr',
    icon: Landmark,
  },
  {
    name: 'UYAP Vatandaş',
    domain: 'vatandas.uyap.gov.tr',
    description: 'Dava ve icra dosyası sorgulama',
    href: 'https://vatandas.uyap.gov.tr',
    icon: Scale,
  },
  {
    name: 'PTT Kargo Takip',
    domain: 'gonderitakip.ptt.gov.tr',
    description: 'Kargo ve gönderi durumu',
    href: 'https://gonderitakip.ptt.gov.tr',
    icon: Package,
  },
  {
    name: 'Dijital Vergi Dairesi',
    domain: 'gib.gov.tr',
    description: 'Vergi borcu ve ceza sorgulama',
    href: 'https://gib.gov.tr',
    icon: FileText,
  },
];

const FAQ_ITEMS = [
  {
    question: 'Bir linkin gerçekten resmi olup olmadığını nasıl anlarım?',
    answer:
      "Sadece en sona değil, '/' işaretinden hemen önceki ana alan adına bakın. Örneğin 'turkiye.gov.tr.odeme-onay.xyz' adresi resmi değildir, aslında odeme-onay.xyz sitesine gider. Kamu kurumlarının resmi adresleri .gov.tr ile biter.",
  },
  {
    question:
      'Mesajdaki numarayı aramak veya kısaltılmış linke tıklamak riskli mi?',
    answer:
      'Evet. bit.ly gibi kısaltılmış linkler gerçek adresi gizler. İcra, kargo veya banka mesajlarındaki numaraları aramak yerine doğrudan ilgili kurumun resmi sitesinden ya da kartınızın arkasındaki numaradan teyit alın.',
  },
  {
    question: 'Yanlışlıkla linke tıkladım, ne yapmalıyım?',
    answer:
      'Sayfada kart bilgisi, şifre veya kimlik bilgisi girmediyseniz büyük ihtimalle sorun olmaz, sekmeyi kapatın. Eğer bilgi girdiyseniz hemen bankanızla iletişime geçip kartınızı kapattırın ve e-Devlet şifrenizi yenileyin.',
  },
  {
    question: 'Yapıştırdığım mesajlar kaydediliyor mu?',
    answer:
      'Hayır. Analizlerin tamamı kendi tarayıcınızda çalışır. Girdiğiniz mesajlar hiçbir sunucuya gönderilmez; son 5 analiz sadece kendi cihazınızın tarayıcı hafızasında tutulur.',
  },
];

export default function InfoSections() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mt-12 pt-10 border-t border-[#E2E8F0] space-y-12">
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
            Resmi Kurum Adresleri
          </h2>
          <p className="text-sm text-[#475569]">
            Şüpheli mesajlardaki linklere tıklamak yerine işlemleri doğrudan
            aşağıdaki resmi adreslerden yapın.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OFFICIAL_INSTITUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.domain}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 bg-white border border-[#E2E8F0] rounded-xl p-4 hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F1F5F9] text-xs font-mono font-medium text-[#1D4ED8]">
                  <span className="truncate">{item.domain}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
            Nasıl Korunuruz?
          </h2>
          <p className="text-sm text-[#475569]">
            Sahte SMS ve linkleri anlamak için kısa rehber.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

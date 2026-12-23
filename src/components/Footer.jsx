import { Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-2.5 text-center text-xs text-[#64748B] leading-relaxed">
        <p>
          SahteMi, bağımsız bir bilgilendirme ve analiz aracıdır. e-Devlet Kapısı veya herhangi bir kamu kurumu ile resmi bir bağlantısı, ortaklığı ya da onayı bulunmamaktadır. Analiz sonuçları tavsiye niteliğindedir; kesin doğrulama için kurumların resmi (.gov.tr) kanallarını kullanınız. Düşük skor, mesajın güvenli olduğunu garanti etmez.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-[#475569]">
          <span>SahteMi? açık kaynaklı (MIT) bir projedir.</span>
          <a
            href="https://github.com/Mertsc17/sahtemi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub&apos;da İncele</span>
          </a>
        </div>

        <p className="pt-0.5 text-[#475569] font-medium">© 2026 SahteMi?</p>
      </div>
    </footer>
  );
}

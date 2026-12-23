# SahteMi?

Türkiye'ye özgü dolandırıcılık ve oltalama (SMS, WhatsApp, sahte e-Devlet/PTT/icra linkleri) mesajlarını analiz eden, tamamen tarayıcı içinde çalışan ücretsiz ve açık kaynaklı bir web uygulaması.

## Neden yapıldı?

Son dönemde "hakkınızda icra takibi başlatıldı", "kargonuz teslim edilemedi" gibi panik yaratan mesajlar çok arttı. İnsanların şüphelendikleri bir mesajı herhangi bir sunucuya göndermeden, kendi cihazında hızlıca kontrol edebilmesi için bu aracı geliştirdim.

## Özellikler

- **Tamamen tarayıcı tabanlı:** Girdiğiniz mesajlar hiçbir sunucuya gönderilmez, kaydedilmez. Analizin tamamı kendi cihazınızda çalışır.
- **Sahte ve benzer domain tespiti:** `turkiye.gov.tr`, `uyap.gov.tr`, `ptt.gov.tr` ve `gib.gov.tr` gibi resmi adreslerin beyaz listesini tutar. `edevlet.com`, `edevlEt.gov.tr` veya `turkiye.gov.tr.odeme-onay.xyz` gibi göz yanılması yaratan adresleri ayıklar ve gerçekte hangi siteye gittiğini gösterir.
- **Kiril ve görünmez karakter kontrolü:** Kelime filtrelerini aşmak için araya gizlenen görünmez karakterleri ve Latin harfleri yerine kullanılan Kiril/Yunan harflerini (homoglyph) yakalar.
- **Metin içi işaretleme:** Şüpheli kelimeleri, aciliyet/korku kalıplarını ve riskli linkleri doğrudan yapıştırdığınız mesajın içinde vurgular.
- **Paylaşılabilir rapor:** Analiz sonucunu tek tıkla metin olarak kopyalayabilir veya WhatsApp'ta paylaşmak için PNG görsel olarak indirebilirsiniz.
- **Son analizler:** Son 5 kontrol yalnızca kendi tarayıcınızın hafızasında (`localStorage`) saklanır.
- **PWA desteği:** Telefonda tarayıcı üzerinden "Ana Ekrana Ekle" diyerek uygulama gibi kullanabilirsiniz.

## Kullanılan Teknolojiler

- React
- Vite
- Tailwind CSS
- lucide-react
- html-to-image

## Yerelde Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için:

```bash
git clone [https://github.com/KULLANICI_ADIN/sahtemi.git](https://github.com/KULLANICI_ADIN/sahtemi.git)
cd sahtemi
npm install
npm run dev
```

## YASAL UYARI

SahteMi, bağımsız bir bilgilendirme ve analiz aracıdır. e-Devlet Kapısı veya herhangi bir kamu kurumu ile resmi bir bağlantısı, ortaklığı ya da onayı bulunmamaktadır. Analiz sonuçları tavsiye niteliğindedir; kesin doğrulama için kurumların resmi (.gov.tr) kanallarını kullanınız.

## Lisans 
Bu proje [MIT Lisansı](./LICENSE) ile lisanslanmıştır.


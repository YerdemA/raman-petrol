# Raman Petrol

Batman'da, yerin 1.361 metre altından başlayıp tankerle yola çıkan petrolün 3D yolculuğu. Sayfayı kaydırdıkça kamera ilerler.

🏆 **AWS Student Builder Group front-end hackathon'unda 31 ekip arasında 1. oldu.**

**Uygulama:** https://raman-petrol.amplify.app

![Açılış: gün batımında at kafası pompa](docs/acilis.webp)

## Proje

Raman Petrol, kurgusal bir Batman petrol şirketinin tanıtım sitesi. Ziyaretçi kuyu başından yer altına iner, petrole ulaşır; petrolü rafineride, varil hattında ve tankerde izler. Yolculuğun sonunda kaya katmanları arasında şirketin hikâyesi, tarihi ve iş birliği formu gelir.

AWS Student Builder Group'un düzenlediği 4 saatlik front-end hackathon'unda **petrol-design** ekibi tarafından geliştirildi.

## İlham kaynağı

Ekibimizden Salih Batmanlı ve çevresinde petrol şirketlerinde çalışan çok sayıda insan var. Batman'da petrol bir haber başlığı değil, gündelik hayatın parçası. Bu siteyle o emeğin görünmeyen yolculuğunu anlatmak istedik.

## Özellikler

- **Kesintisiz 3D yolculuk:** at kafası, kuyu, rezervuar, rafineri, varil dolumu ve tanker tek sahnede
- **Kaydırmayla yönetilen kamera** ve canlı derinlik göstergesi
- **Kendi modellerimiz:** pompa, rafineri ve tanker kodla üretildi
- **Karot tasarımı:** aşağı indikçe eski yıllara gidilen bir şirket tarihi
- **Etkileşimli form:** doğru doldurulan her alan kaya numunesinin bir parçasını tamamlar (gösterim amaçlıdır, veri göndermez)
- **Mobil uyum:** dikey ekran için ayrı kamera yolu
- **Performans:** cihaza göre değişen çözünürlük, sıkıştırılmış modeller, görünmeyeni çizmeyen sahne
- **Erişilebilirlik:** azaltılmış hareket ayarı, klavye odağı, açıklayıcı form hataları

## Görseller

| | |
|---|---|
| ![Yer altı katmanları](docs/yeralti.webp) | ![Rafineri](docs/rafineri.webp) |
| ![Tanker](docs/tanker.webp) | ![Yolculuktan şirkete geçiş](docs/gecis.webp) |

![Şirketin kurgusal tarihi](docs/tarih.webp)

## Teknolojiler

React, Three.js (React Three Fiber), GSAP, Lenis, Tailwind CSS, Vite, Sculta, AWS Amplify

## Çalıştırma

```bash
npm install
npm run dev
```

## Yayınlama (AWS Amplify)

1. `npm run paket` siteyi derler ve `raman-petrol.zip` dosyasını oluşturur (Windows).
2. Amplify konsolunda **Create app → Continue with .zip upload** ile zip yüklenir. Dosyalar hazır derlendiği için "Build" seçeneği kapalı kalır.
3. **Create and deploy** ile site, HTTPS ve CloudFront CDN üzerinden yayına girer.

Güncellemek için yeni zip, **Deployments → Create deployment** ekranında "built assets" ve "production" seçilerek yüklenir.

## Geliştiriciler

- Yusuf Erdem Aykaç
- Muhammed Salih Atiç

<sub>Şirket ve tarihi kurgusaldır. Dokular ve manzara: Poly Haven (CC0).</sub>

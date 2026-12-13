import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { IconArrowDown, IconArrowUp, IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react'
import 'lenis/dist/lenis.css'
import Sirket from './Sirket.jsx'
import { BOLUM, dongu, duraklar, katman, metre, yol } from './sahne/kamera.js'

gsap.registerPlugin(ScrollTrigger, useGSAP)
const sayi = new Intl.NumberFormat('tr-TR', { useGrouping: 'always' })
// Sahnenin kodu, sayfa çizilmeden indirilmeye başlar
const sahne = import('./sahne/Sahne.jsx')
const Sahne = lazy(() => sahne)

function Durak({ ust, baslik, gunduz, children }) {
  return (
    <div className={gunduz ? 'durak gunduz' : 'durak'} style={{ top: `${ust}svh` }}>
      <h2>{baslik}</h2>
      <p>{children}</p>
    </div>
  )
}

export default function App() {
  const main = useRef()
  const lenisRef = useRef()
  const perde = useRef()
  const gosterge = useRef()
  const derinlik = useRef()
  const tabaka = useRef()
  const [hazir, setHazir] = useState(false)
  const bildir = useCallback(() => setHazir(true), [])
  // Sistemde animasyonlar kapalıysa sahne durağan açılır; ziyaretçi isterse düğmeyle başlatır
  const [azHareket] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [dur, setDur] = useState(() => azHareket && localStorage.getItem('hareket') !== 'acik')
  const hareketDegistir = () => {
    localStorage.setItem('hareket', dur ? 'acik' : 'kapali')
    setDur(!dur)
  }

  useGSAP(() => {
    // Kaydırma yumuşatması "animasyonları azalt" ayarında da açık kalır: ziyaretçinin kendi hareketidir
    // ve kapalıyken kamera her tekerlek adımında sıçrar. Kendi kendine oynayan hareketler yine durur.
    const lenis = lenisRef.current = new Lenis({ lerp: 0.11, respectReducedMotion: false })
    const raf = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    // Şirket bölümleri ekranı kaplayınca 3D sahne durur; form ve metinler akıcı kalır
    ScrollTrigger.create({ trigger: '.sirket', start: 'top top', end: 'max', onToggle: (t) => dongu.ayarla(!t.isActive) })
    const yaz = () => {
      const k = katman(yol.ty)
      derinlik.current.textContent = sayi.format(Math.round(metre(yol.ty)))
      tabaka.current.textContent = `${k.ad}, ${k.kaya}`
      gosterge.current.style.opacity = gsap.utils.clamp(0, 1, yol.derin * 2 - 0.6)
    }
    // Dik ve yatay ekranın kamera durakları farklıdır; ekran dönünce yol yeniden kurulur
    const mm = gsap.matchMedia()
    const kur = (dik) => () => {
      const d = duraklar(dik)
      gsap.set(yol, d[0].deger)
      const tl = gsap.timeline({ onUpdate: yaz, scrollTrigger: { trigger: main.current, start: 'top top', end: 'bottom bottom', scrub: true } })
      d.slice(1).forEach(({ an, ease, deger }, i) => tl.to(yol, { ...deger, ease, duration: an - d[i].an }, d[i].an))
      yaz()
    }
    gsap.utils.toArray('.durak').forEach((el) => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: el.matches('.gunduz') ? 'top 38%' : 'top 8%', scrub: true } })
        .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 2, ease: 'none' })
        .to(el, { autoAlpha: 0, duration: 2, ease: 'none' }, 6)
    })
    mm.add('(orientation: portrait)', kur(true))
    mm.add('(orientation: landscape)', kur(false))
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  })

  // Uzak bölüme geçiş: aradaki binlerce pikseli sarmak yerine ekran kararır, yeni yerde açılır
  const atla = (hedef) => {
    const el = typeof hedef === 'string' ? document.querySelector(hedef) : null
    gsap.timeline()
      .to(perde.current, { autoAlpha: 1, duration: 0.3, ease: 'power2.in' })
      .call(() => {
        lenisRef.current.scrollTo(el ?? hedef, { immediate: true, force: true })
        ScrollTrigger.update()
        el?.setAttribute('tabindex', '-1')
        el?.focus({ preventScroll: true })
      })
      .to(perde.current, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '+=0.25')
  }
  const git = (e) => { if (typeof e === 'string') return atla(e); e.preventDefault(); atla(e.currentTarget.getAttribute('href')) }
  // Kamerayı kuyu başından petrolün fışkırdığı katmana indirir; ziyaretçi kaydırınca durur
  const kuyuyaIn = (e) => {
    e.preventDefault()
    const y = (innerHeight * 900) / 100
    if (dur) atla(y)
    else lenisRef.current.scrollTo(y, { duration: 11, easing: (t) => -(Math.cos(Math.PI * t) - 1) / 2 })
  }

  return (
    <>
      <div className="sahne" data-hazir={hazir} aria-hidden="true">
        <Suspense fallback={null}><Sahne dur={dur} onHazir={bildir} /></Suspense>
      </div>

      <div ref={gosterge} className="gosterge" aria-hidden="true">
        <div className="gosterge-sayi"><span ref={derinlik}>0</span> m</div>
        <div ref={tabaka} />
      </div>

      <nav className="menu" aria-label="Ana menü">
        <a href="#yuzey" onClick={git}>Yolculuk</a>
        <a href="#sirket" onClick={git}>Şirket</a>
        <a href="#isbirligi" onClick={git} className="menu-vurgu">İş birliği</a>
      </nav>
      <div ref={perde} className="perde" aria-hidden="true" />

      <main className="relative z-[1]">
        <div ref={main}>
        <section id="yuzey" className="acilis">
          <h1>Raman <br />Petrol</h1>
          <div className="acilis-alt">
            <p>Batman'ın altındaki petrolü çıkarır, işler ve yola koyarız.</p>
            <div className="dugmeler">
            <a href="#rezervuar" className="dugme" onClick={kuyuyaIn}>Kuyuya in <IconArrowDown size={20} stroke={2.25} aria-hidden="true" /></a>
            <a href="#sirket" className="dugme koyu" onClick={git}>Şirketi tanıyın</a>
            {azHareket && (
              <button type="button" className="hareket" onClick={hareketDegistir}>
                {dur ? <IconPlayerPlay size={18} aria-hidden="true" /> : <IconPlayerPause size={18} aria-hidden="true" />}
                {dur ? 'Hareketi başlat' : 'Hareketi durdur'}
              </button>
            )}
            </div>
          </div>
        </section>

        <section id="kuyu" className="kuyu" style={{ height: `${BOLUM.kuyu}svh` }}>
          <div className="kuyu-metin">
            <h2>Kuyu başı</h2>
            <p>Yukarıdaki her salınım, bu çelik çubukla yerin altındaki pompaya ulaşır. Petrol yüzeye buradan çıkar.</p>
          </div>
        </section>

        <section id="inis" className="relative" style={{ height: `${BOLUM.inis}svh` }}>
          <Durak ust={95} baslik="Boru içinde boru">
            Çelik muhafaza ve çimento, kuyuyu çevresindeki kayadan ayırır. En içteki borudan petrol yükselir.
          </Durak>
          <Durak ust={215} baslik="Katman katman">
            Kumtaşı, kireçtaşı, kızıl çamurtaşı. Her tabaka, bu toprakların başka bir çağından kalma.
          </Durak>
          <Durak ust={345} baslik="Örtü kaya">
            Sıkı şeyl tabakaları petrolün yukarı kaçmasını engeller. Aradığımız kaya bunun altında.
          </Durak>
        </section>

        <section id="rezervuar" className="kuyu" style={{ height: `${BOLUM.rezervuar}svh` }}>
          <div className="kuyu-metin">
            <h2>Petrol burada</h2>
            <p>Yer altında bir göl yok. Petrol, kireçtaşının gözeneklerinde basınç altında bekler. Kuyu ona ulaşınca yukarı fışkırır.</p>
            <p className="kaynak">1946'da Raman-8 kuyusunda petrole 1.361 metrede ulaşıldı. Kesit şematiktir, katmanlar ölçekli değildir.</p>
          </div>
        </section>

        <section id="yukselis" className="relative" style={{ height: `${BOLUM.yukselis}svh` }}>
          <Durak ust={45} baslik="Yüzeye doğru">
            At kafası her kalktığında, borunun içindeki petrol biraz daha yükselir.
          </Durak>
        </section>

        <section id="hat" className="relative" style={{ height: `${BOLUM.hat}svh` }}>
          <Durak gunduz ust={120} baslik="Boru hattı">
            Kuyudan çıkan ham petrol, çelik borunun içinde rafineriye akar.
          </Durak>
        </section>

        <section id="rafineri" className="relative" style={{ height: `${BOLUM.rafineri}svh` }}>
          <Durak gunduz ust={150} baslik="Rafineri">
            Ham petrol yola bu hâliyle çıkmaz. Burada ısıtılır, ayrıştırılır ve ürüne dönüşür.
          </Durak>
          <Durak gunduz ust={325} baslik="Isıyla ayrılır">
            Fırında yaklaşık 350 derecede buharlaşır. Kolonda yükseldikçe soğur: en hafif ürünler tepede, en ağırları dipte toplanır.
          </Durak>
          <Durak gunduz ust={462} baslik="Tanklarda bekler">
            Ayrılan her ürün kendi tankına alınır. Sırada dolum var.
          </Durak>
        </section>

        <section id="dolum" className="relative" style={{ height: `${BOLUM.dolum}svh` }}>
          <Durak gunduz ust={150} baslik="Varile dolum">
            Petrolün ölçüsü varildir: 159 litre. Banttaki çelik variller ise yaklaşık 200 litre alır.
          </Durak>
          <Durak gunduz ust={396} baslik="Tankere yükleme">
            Dökme ürün tankere doğrudan üstten doldurulur. Kol kalkınca araç hazırdır.
          </Durak>
        </section>

        <section id="dagitim" className="kuyu" style={{ height: `${BOLUM.dagitim}svh` }}>
          <div className="son">
            <h2>Yola çıktı</h2>
            <p>Yerin 1.361 metre altından başlayan yolculuk, artık sizin deponuza doğru sürüyor.</p>
            <div className="dugmeler">
              <a href="#isbirligi" className="dugme" onClick={git}>İş birliği yapın</a>
              <a href="#yuzey" className="dugme koyu" onClick={git}>Başa dön <IconArrowUp size={20} stroke={2.25} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
        </div>
        <Sirket git={git} dur={dur} />
      </main>
    </>
  )
}

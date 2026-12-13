import { useRef, useState } from 'react'
import { IconArrowUp } from '@tabler/icons-react'

// Raman Petrol'ün bütün hikâyesi kurgudur
export const METIN = {
  ad: ['Raman, Batman\'ın güneyinde sırtını güneşe veren dağ. İlk kuyumuzu onun eteğine açtık, adını da ondan aldık.', 'O gün üç kişiydik. Bugün kuyuyu açan, petrolü işleyen ve tankeri yola çıkaran tek bir ekibiz. Dağ hâlâ her sabah işe giderken karşımızda.'],
  vizyon: 'Batman\'ın petrolünü Batman\'ın emeğiyle değere dönüştüren, bölgenin en güvenilir enerji ortağı olmak.',
  misyon: 'Her varili güvenle çıkarmak, özenle işlemek ve söz verdiğimiz günde teslim etmek. Bunu yaparken toprağı, suyu ve ekibimizi korumak.',
}
export const TARIH = [
  [1968, 'Üç usta, bir kamyonet', 'Kuyu bakımı yapan üç usta paralarını birleştirip eski bir kamyonet aldı. Kapısına elle "Raman" yazdılar.'],
  [1974, 'Sabır', 'İki kuru kuyudan sonra üçüncüsünde petrole ulaştık. On dört ay süren sondajın ardından kuyunun adını Sabır koyduk.'],
  [1983, 'Altı kilometre boru', 'Sabır\'ı tanklara bağlayan hattı bir yazda döşedik. Son kaynağı, ekibin en genci attı.'],
  [1991, 'Yeşil tanker', 'İlk tankerimizi pompalardan artan boyayla boyadık. O yeşil, o günden beri rengimiz.'],
  [1998, 'İlk kolon', 'Kendi rafinerimizin ilk kolonunu ateşledik. Artık ham petrol değil, ürün satıyorduk.'],
  [2009, 'Varil hattı', 'Dolum bandı kuruldu. Elle bir günde doldurduğumuz varilleri bir saatte doldurur olduk.'],
  [2018, 'Yüz tanker', 'Filomuz yüz araca ulaştı. İlk yeşil tanker emekli oldu, şimdi fabrikanın kapısında duruyor.'],
  [2026, 'Sabır hâlâ çalışıyor', 'İlk kuyumuz elli ikinci yılında. At kafası her sabah aynı tempoyla inip kalkıyor.'],
]
export const KONULAR = ['Akaryakıt tedariki', 'Taşıma ve lojistik', 'Saha hizmetleri', 'Başka bir konu']

const KURAL = {
  ad: (v) => v.trim().length > 1 || 'Adınızı ve soyadınızı yazın.',
  kurum: (v) => v.trim().length > 1 || 'Şirketinizin adını yazın.',
  eposta: (v) => /^\S+@\S+\.\S{2,}$/.test(v.trim()) || 'Geçerli bir e-posta yazın. Örnek: ad@sirket.com',
  mesaj: (v) => v.trim().length > 9 || 'İhtiyacınızı en az bir cümleyle anlatın.',
}
export const ADIM = Object.keys(KURAL)

// Üç tasarımın ortak form mantığı. dolu: geçerli doldurulan alanlar, tasarım bunu görsele çevirir.
export function useBasvuru() {
  const [hata, setHata] = useState({})
  const [dolu, setDolu] = useState([])
  const [gonderen, setGonderen] = useState(null)
  const sonuc = useRef()
  const bak = (v) => Object.fromEntries(ADIM.map((k) => [k, KURAL[k](v[k] ?? '')]).filter(([, x]) => x !== true))
  const oku = (f) => Object.fromEntries(new FormData(f))
  return {
    hata, dolu, gonderen, sonuc,
    sifirla: () => { setGonderen(null); setDolu([]) },
    form: {
      noValidate: true,
      onSubmit: (e) => {
        e.preventDefault()
        const v = oku(e.currentTarget), h = bak(v), ilk = Object.keys(h)[0]
        setHata(h)
        if (ilk) return e.currentTarget.elements[ilk].focus()
        setGonderen(v)
        requestAnimationFrame(() => sonuc.current?.focus({ preventScroll: true }))
      },
      onChange: (e) => {
        const h = bak(oku(e.currentTarget))
        setDolu(ADIM.filter((k) => !h[k]))
        // Hatalı alan düzeltildiği anda uyarısı kalkar
        setHata((o) => Object.fromEntries(Object.keys(o).filter((k) => h[k]).map((k) => [k, h[k]])))
      },
    },
    // Girdinin hata bağlantıları
    alan: (ad) => ({ id: ad, name: ad, 'aria-invalid': !!hata[ad], 'aria-describedby': hata[ad] ? `${ad}-hata` : undefined }),
  }
}
export const Hata = ({ b, ad }) => b.hata[ad] ? <span id={`${ad}-hata`} className="hata">{b.hata[ad]}</span> : null

export function Sonuc({ b, baslik }) {
  return (
    <div className="sonuc" ref={b.sonuc} tabIndex={-1} role="status">
      <h3>{baslik}</h3>
      <p>Teşekkürler {b.gonderen.ad.trim()}, başvurunuz eksiksiz. Raman Petrol kurgusal bir şirket olduğu için bu form bir gösterimdir: yazdıklarınız hiçbir yere gönderilmedi ve kaydedilmedi.</p>
      <button type="button" className="dugme" onClick={b.sifirla}>Yeni başvuru yaz</button>
    </div>
  )
}

export function Altlik({ git }) {
  return (
    <footer className="alt">
      <p className="alt-ad">Raman Petrol</p>
      <p>Raman Petrol ve anlatılan tarihi kurgusaldır. Bu siteyi petrol-design ekibi bir hackathon için tasarladı. 1.361 metre, 1946'da petrole ulaşan gerçek Raman-8 kuyusunun derinliğidir. Dokular ve manzara: Poly Haven (CC0).</p>
      <a href="#yuzey" onClick={git}>Başa dön <IconArrowUp size={18} stroke={2.25} aria-hidden="true" /></a>
    </footer>
  )
}

// Tohumlu gürültüden doğal bir sırt çizgisi: 0..1 arası yükseklikler
export function sirt(tohum, adet, sertlik = 1) {
  return Array.from({ length: adet + 1 }, (_, i) => {
    const x = (i / adet) * 9 + tohum * 7.3
    return 0.5 + Math.sin(x) * 0.22 + Math.sin(x * 2.3 + tohum) * 0.13 + (Math.sin(x * 5.9 + tohum * 2) * 0.07 + Math.sin(x * 13.7) * 0.04 + Math.sin(x * 31.1) * 0.025) * sertlik
  })
}

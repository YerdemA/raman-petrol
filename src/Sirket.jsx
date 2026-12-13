import { lazy, Suspense, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Seçim yapılana kadar üç yön yan yana durur; seçilen kalır, diğerleri silinir
const YON = [
  ['Karot', lazy(() => import('./sirket/Karot.jsx'))],
  ['Petrol', lazy(() => import('./sirket/Petrol.jsx'))],
  ['Gece vardiyası', lazy(() => import('./sirket/Gece.jsx'))],
]
// Tembel yüklenen bölüm sayfanın boyunu değiştirir; kaydırma noktaları yeniden ölçülür
function Olc() {
  useEffect(() => { ScrollTrigger.refresh() }, [])
  return null
}

export default function Sirket({ git, dur }) {
  const [no, setNo] = useState(() => Math.min(3, Math.max(1, +new URLSearchParams(location.search).get('tasarim') || 1)) - 1)
  const Yon = YON[no][1]
  const sec = (i) => {
    setNo(i)
    history.replaceState(null, '', `?tasarim=${i + 1}${location.hash}`)
    requestAnimationFrame(() => git('#sirket'))
  }
  return (
    <div className="sirket">
      <Suspense fallback={<div id="sirket" style={{ height: '100svh' }} />}>
        <Yon key={no} git={git} dur={dur} />
        <Olc key={`o${no}`} />
      </Suspense>
      <div className="secici" role="group" aria-label="Tasarım seçenekleri">
        {YON.map(([ad], i) => <button key={ad} type="button" aria-pressed={i === no} onClick={() => sec(i)}>{i + 1}. {ad}</button>)}
      </div>
    </div>
  )
}

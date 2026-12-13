import Tasarim from './sirket/Karot.jsx'

// Şirketin bölümleri. Diğer iki tasarım src/sirket/arsiv içinde durur.
export default function Sirket(ozellik) {
  return <div className="sirket"><Tasarim {...ozellik} /></div>
}

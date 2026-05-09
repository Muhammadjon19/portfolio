import { useNavigate } from 'react-router-dom'
import { FaCity, FaMosque, FaLeaf, FaLandmark, FaBuilding, FaTorii } from 'react-icons/fa'

const places = [
  { icon: <FaCity />, name: 'Toshkent', country: 'O\'zbekiston', color: '#3B82F6', status: 'Yashayapman', desc: 'O\'zbekistonning poytaxti. Zamonaviy va tarixiy me\'morchilik uyg\'unligi.', highlights: ['Chorsu bozori', 'Amir Temur maydoni', 'Metro stansiyalari', 'Toshkent Tower'] },
  { icon: <FaMosque />, name: 'Samarqand', country: 'O\'zbekiston', color: '#f59e0b', status: 'Borib keldim', desc: 'Buyuk Ipak yo\'lining markazi. Registon maydoni va qadimiy me\'morchilik.', highlights: ['Registon maydoni', 'Shoh-i-Zinda', 'Gur-e-Amir', 'Bibi-Xonim'] },
  { icon: <FaLeaf />, name: 'Farg\'ona', country: 'O\'zbekiston', color: '#10b981', status: 'Tug\'ilgan joy', desc: 'Farg\'ona vodiysi — O\'zbekistonning eng go\'zal va hosildor mintaqasi.', highlights: ['Farg\'ona vodiysi', 'Marg\'ilon ipak', 'Qo\'qon xonligi', 'Tabiat go\'zalligi'] },
  { icon: <FaLandmark />, name: 'Istanbul', country: 'Turkiya', color: '#ef4444', status: 'Bormoqchiman', desc: 'Ikki qit\'a chegarasidagi shahar. Tarix, madaniyat va zamonaviy hayot.', highlights: ['Ayasofya', 'Topkapi saroyi', 'Bosphorus', 'Katta bozor'] },
  { icon: <FaBuilding />, name: 'Dubai', country: 'BAA', color: '#a855f7', status: 'Orzu', desc: 'Dunyoning eng zamonaviy shahri. Burj Khalifa va cheksiz hashamat.', highlights: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Desert Safari'] },
  { icon: <FaTorii />, name: 'Tokyo', country: 'Yaponiya', color: '#06b6d4', status: 'Orzu', desc: 'Texnologiya va an\'ananing uyg\'unligi. Anime, sushi va neon shahar.', highlights: ['Shibuya Crossing', 'Mount Fuji', 'Akihabara', 'Shinjuku'] },
]

const statusColors = { 'Yashayapman': '#3B82F6', 'Tug\'ilgan joy': '#10b981', 'Borib keldim': '#f59e0b', 'Bormoqchiman': '#ef4444', 'Orzu': '#a855f7' }

export default function Travel() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/about')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Hobby</span>
        <h1>✈️ <span>Sayohat</span></h1>
        <p>Borgan va bormoqchi bo'lgan joylarim — dunyo go'zalliklari</p>
      </div>

      <div className="tech-grid">
        {places.map((p) => (
          <div className="tech-card" key={p.name} style={{ '--tech-color': p.color }}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: p.color, fontSize: '2rem' }}>{p.icon}</span>
              <div>
                <h3 className="tech-name" style={{ color: p.color }}>{p.name}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{p.country}</span>
              </div>
              <span style={{ marginLeft: 'auto', color: statusColors[p.status] || p.color, fontWeight: 700, fontSize: '0.72rem', background: (statusColors[p.status] || p.color) + '22', padding: '3px 8px', borderRadius: '100px', whiteSpace: 'nowrap' }}>{p.status}</span>
            </div>
            <p className="tech-desc">{p.desc}</p>
            <ul className="tech-skills">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">3</div><div className="stat-label">Borilgan joy</div></div>
        <div className="stat-card"><div className="stat-num">2</div><div className="stat-label">Orzu shahar</div></div>
        <div className="stat-card"><div className="stat-num">3</div><div className="stat-label">Mamlakat</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">Orzular</div></div>
      </div>
    </div>
  )
}

import { useNavigate } from 'react-router-dom'
import { FaCrosshairs, FaGlobe, FaCubes, FaFlagCheckered } from 'react-icons/fa'

const games = [
  { icon: <FaCrosshairs />, name: 'Counter-Strike 2', slug: 'cs2', genre: 'FPS / Shooter', color: '#f59e0b', rating: '9/10', desc: 'Dunyoning eng mashhur taktik shooter o\'yini. Jamoaviy o\'yin va strategiya.', features: ['Kompetitiv rejim', 'Jamoaviy o\'yin', 'Taktik strategiya', 'Turnirlar'] },
  { icon: <FaGlobe />, name: 'GTA V', slug: 'gta5', genre: 'Open World', color: '#10b981', rating: '10/10', desc: 'Ochiq dunyo janridagi eng yaxshi o\'yin. Los Santos shahrida erkin hayot.', features: ['Ochiq dunyo', 'Online rejim', 'Missiyalar', 'Modlar'] },
  { icon: <FaCubes />, name: 'Minecraft', slug: 'minecraft', genre: 'Sandbox / Survival', color: '#3B82F6', rating: '9/10', desc: 'Qurilish va omon qolish o\'yini. Cheksiz ijodkorlik va sarguzashtlar.', features: ['Qurilish', 'Survival rejim', 'Multiplayer', 'Modlar'] },
  { icon: <FaFlagCheckered />, name: 'Forza Horizon 5', slug: 'forza', genre: 'Racing', color: '#ef4444', rating: '9/10', desc: 'Eng yaxshi poyga o\'yini. Meksikada 500+ real avtomobil bilan poyga.', features: ['500+ mashina', 'Ochiq dunyo', 'Online poyga', 'Tuning'] },
]

export default function Gaming() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/about')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Hobby</span>
        <h1>🎮 <span>Gaming</span></h1>
        <p>Sevimli o'yinlarim va gaming dunyosidagi qiziqishlarim</p>
      </div>

      <div className="tech-grid">
        {games.map((g) => (
          <div className="tech-card" key={g.name} style={{ '--tech-color': g.color, cursor: 'pointer' }} onClick={() => navigate(`/hobbies/gaming/${g.slug}`)}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: g.color, fontSize: '2rem' }}>{g.icon}</span>
              <div>
                <h3 className="tech-name" style={{ color: g.color }}>{g.name}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{g.genre}</span>
              </div>
              <span style={{ marginLeft: 'auto', color: g.color, fontWeight: 700, fontSize: '0.9rem' }}>{g.rating}</span>
            </div>
            <p className="tech-desc">{g.desc}</p>
            <ul className="tech-skills">
              {g.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p style={{ marginTop: '14px', fontSize: '0.8rem', color: g.color, fontWeight: 600 }}>Batafsil →</p>
          </div>
        ))}
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">4+</div><div className="stat-label">Sevimli o'yin</div></div>
        <div className="stat-card"><div className="stat-num">1000+</div><div className="stat-label">Soat o'ynalgan</div></div>
        <div className="stat-card"><div className="stat-num">PC</div><div className="stat-label">Platform</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">Qiziqish</div></div>
      </div>
    </div>
  )
}

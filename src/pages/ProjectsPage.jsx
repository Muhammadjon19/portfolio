import { useNavigate } from 'react-router-dom'
import { FaGlobe, FaShoppingCart, FaBlog } from 'react-icons/fa'

const projects = [
  { icon: <FaGlobe />, title: 'Portfolio Website', tech: ['HTML', 'CSS', 'React'], color: '#3B82F6', desc: 'Shaxsiy portfolio sayt — zamonaviy dark dizayn, animatsiyalar va 3 ta sahifa.', features: ['Dark theme dizayn', 'Typing animatsiya', 'React Router', 'Responsive'] },
  { icon: <FaShoppingCart />, title: 'Online Shop', tech: ['HTML', 'CSS', 'JavaScript'], color: '#10b981', desc: 'Mahsulotlar katalogi, savatcha va to\'lov sahifasi bo\'lgan e-commerce sayt.', features: ['Mahsulot katalogi', 'Savatcha (Cart)', 'Filter & Search', 'Responsive'] },
  { icon: <FaBlog />, title: 'Blog Website', tech: ['HTML', 'CSS', 'JavaScript'], color: '#f59e0b', desc: 'Maqolalar, kategoriyalar va izohlar bo\'lgan zamonaviy blog platformasi.', features: ['Maqolalar ro\'yxati', 'Kategoriyalar', 'Izoh qoldirish', 'Dark/Light mode'] },
]

export default function ProjectsPage() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Loyihalar</span>
        <h1>Mening <span>Loyihalarim</span></h1>
        <p>Portfolio Website, Online Shop va Blog Website — real loyihalar</p>
      </div>

      <div className="projects-list">
        {projects.map((p, i) => (
          <div className="project-item" key={p.title} style={{ '--p-color': p.color }}>
            <div className="project-item-left">
              <div className="project-item-emoji" style={{ background: p.color + '22', border: `1.5px solid ${p.color}44`, color: p.color, fontSize: '1.6rem' }}>
                {p.icon}
              </div>
              <div className="project-item-num">0{i + 1}</div>
            </div>
            <div className="project-item-body">
              <div className="project-item-top">
                <h2 className="project-item-title" style={{ color: p.color }}>{p.title}</h2>
                <div className="project-item-techs">
                  {p.tech.map((t) => <span key={t} className="tech-badge">{t}</span>)}
                </div>
              </div>
              <p className="project-item-desc">{p.desc}</p>
              <ul className="project-item-features">
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-stats">
        <div className="stat-card"><div className="stat-num">3+</div><div className="stat-label">Loyihalar</div></div>
        <div className="stat-card"><div className="stat-num">4+</div><div className="stat-label">Texnologiyalar</div></div>
        <div className="stat-card"><div className="stat-num">100%</div><div className="stat-label">Responsive</div></div>
        <div className="stat-card"><div className="stat-num">2026</div><div className="stat-label">Yil</div></div>
      </div>
    </div>
  )
}

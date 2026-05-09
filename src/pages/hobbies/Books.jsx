import { useNavigate } from 'react-router-dom'
import { FaBrain, FaLightbulb, FaRocket, FaCode } from 'react-icons/fa'

const books = [
  { icon: <FaBrain />, name: 'Atomic Habits', author: 'James Clear', color: '#f59e0b', rating: '10/10', desc: 'Kichik odatlar orqali katta o\'zgarishlarga erishish haqida eng yaxshi kitob.', features: ['Odatlar psixologiyasi', 'O\'z-o\'zini rivojlantirish', 'Amaliy maslahatlar', 'Ilmiy asoslangan'] },
  { icon: <FaLightbulb />, name: 'Deep Work', author: 'Cal Newport', color: '#3B82F6', rating: '9/10', desc: 'Chuqur konsentratsiya bilan ishlash va distraksiyalardan qochish san\'ati.', features: ['Fokus va konsentratsiya', 'Produktivlik', 'Digital minimalizm', 'Ish strategiyasi'] },
  { icon: <FaRocket />, name: 'Zero to One', author: 'Peter Thiel', color: '#10b981', rating: '9/10', desc: 'Startap va innovatsiya haqida. Noldan birinchi bo\'lib yangi narsa yaratish.', features: ['Startap fikrlash', 'Innovatsiya', 'Biznes strategiya', 'Kelajak texnologiyalar'] },
  { icon: <FaCode />, name: 'The Pragmatic Programmer', author: 'David Thomas', color: '#8b5cf6', rating: '9/10', desc: 'Dasturchi uchun eng muhim kitob. Professional dasturlash san\'ati va tamoyillari.', features: ['Clean code', 'Dasturlash tamoyillari', 'Karyera rivojlanish', 'Best practices'] },
]

export default function Books() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/about')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Hobby</span>
        <h1>📖 <span>Kitob O'qish</span></h1>
        <p>Sevimli kitoblarim va o'qishdan olgan bilimlarim</p>
      </div>

      <div className="tech-grid">
        {books.map((b) => (
          <div className="tech-card" key={b.name} style={{ '--tech-color': b.color }}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: b.color, fontSize: '2rem' }}>{b.icon}</span>
              <div>
                <h3 className="tech-name" style={{ color: b.color }}>{b.name}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{b.author}</span>
              </div>
              <span style={{ marginLeft: 'auto', color: b.color, fontWeight: 700, fontSize: '0.9rem' }}>{b.rating}</span>
            </div>
            <p className="tech-desc">{b.desc}</p>
            <ul className="tech-skills">
              {b.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">20+</div><div className="stat-label">O'qilgan kitob</div></div>
        <div className="stat-card"><div className="stat-num">4</div><div className="stat-label">Janr</div></div>
        <div className="stat-card"><div className="stat-num">2023</div><div className="stat-label">Boshlangan yil</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">O'rganish</div></div>
      </div>
    </div>
  )
}

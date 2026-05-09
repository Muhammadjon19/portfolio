import { useNavigate } from 'react-router-dom'
import { FaFigma, FaPaintBrush, FaMobileAlt, FaGlobe, FaShoppingCart, FaBlog, FaChartBar, FaBullseye, FaTools, FaStar } from 'react-icons/fa'

const techs = [
  { icon: <FaFigma />, name: 'Figma', color: '#a259ff', desc: 'UI/UX dizayn, prototiplash va komponent kutubxonalari yaratish', skills: ['Auto Layout', 'Components', 'Prototyping', 'Design Systems'] },
  { icon: <FaPaintBrush />, name: 'UI Design', color: '#f24e1e', desc: 'Zamonaviy va chiroyli interfeys dizaynlari yaratish', skills: ['Color Theory', 'Typography', 'Spacing & Grid', 'Visual Hierarchy'] },
  { icon: <FaMobileAlt />, name: 'Responsive Design', color: '#1abcfe', desc: 'Barcha qurilmalarga moslashuvchi dizayn yechimlar', skills: ['Mobile First', 'Breakpoints', 'Fluid Layouts', 'Adaptive UI'] },
]

const works = [
  { icon: <FaGlobe />, title: 'Portfolio Dizayn', desc: 'Dark theme, zamonaviy portfolio UI' },
  { icon: <FaShoppingCart />, title: 'Online Shop UI', desc: 'E-commerce sahifa dizayni' },
  { icon: <FaBlog />, title: 'Blog Layout', desc: 'Maqolalar uchun qulay interfeys' },
  { icon: <FaChartBar />, title: 'Dashboard UI', desc: 'Admin panel dizayni' },
]

export default function DesignProject() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Dizayn Loyiha</span>
        <h1>Dizayn <span>Ko'nikmalari</span></h1>
        <p>Figma, UI Design va Responsive Design — chiroyli interfeys yaratish san'ati</p>
      </div>

      <div className="tech-grid">
        {techs.map((tech) => (
          <div className="tech-card" key={tech.name} style={{ '--tech-color': tech.color }}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: tech.color, fontSize: '2rem' }}>{tech.icon}</span>
              <h3 className="tech-name" style={{ color: tech.color }}>{tech.name}</h3>
            </div>
            <p className="tech-desc">{tech.desc}</p>
            <ul className="tech-skills">
              {tech.skills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '48px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px', fontSize: '1.4rem' }}>
          Dizayn <span>Ishlari</span>
        </h2>
        <div className="design-works-grid">
          {works.map((w) => (
            <div className="design-work-card" key={w.title}>
              <div className="design-work-emoji" style={{ fontSize: '1.6rem', color: 'var(--primary)' }}>{w.icon}</div>
              <div><h4>{w.title}</h4><p>{w.desc}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="project-info-grid" style={{ marginTop: '40px' }}>
        <div className="project-info-card">
          <div className="pi-icon"><FaBullseye /></div>
          <h3>Dizayn tamoyillari</h3>
          <ul><li>Minimalizm</li><li>Kontrast va rang</li><li>Oqilona bo'shliq</li><li>Foydalanuvchi uchun qulay</li></ul>
        </div>
        <div className="project-info-card">
          <div className="pi-icon"><FaTools /></div>
          <h3>Ishlatilgan vositalar</h3>
          <ul><li>Figma — asosiy vosita</li><li>Google Fonts</li><li>Coolors — rang palitralari</li><li>Unsplash — rasmlar</li></ul>
        </div>
        <div className="project-info-card">
          <div className="pi-icon"><FaStar /></div>
          <h3>Natija</h3>
          <ul><li>Professional UI dizaynlar</li><li>Responsive layoutlar</li><li>Reusable komponentlar</li><li>Design system</li></ul>
        </div>
      </div>
    </div>
  )
}

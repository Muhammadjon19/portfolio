import { useNavigate } from 'react-router-dom'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBullseye, FaMobileAlt, FaRocket } from 'react-icons/fa'

const techs = [
  { icon: <FaHtml5 />, name: 'HTML5', color: '#e34f26', desc: 'Semantic HTML, sahifa tuzilmasi, formlar va accessibility', skills: ['Semantic Tags', 'Forms & Inputs', 'SEO Meta Tags', 'Accessibility'] },
  { icon: <FaCss3Alt />, name: 'CSS3', color: '#264de4', desc: 'Flexbox, Grid, animatsiyalar va responsive dizayn', skills: ['Flexbox & Grid', 'Animations', 'Media Queries', 'CSS Variables'] },
  { icon: <FaJs />, name: 'JavaScript', color: '#f7df1e', desc: 'DOM manipulyatsiya, eventlar, async/await va API', skills: ['DOM Manipulation', 'ES6+ Syntax', 'Fetch API', 'Event Handling'] },
  { icon: <FaReact />, name: 'React', color: '#61dafb', desc: 'Komponentlar, hooks, state management va routing', skills: ['Components', 'useState / useEffect', 'React Router', 'Props & State'] },
]

export default function FrontendProject() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Frontend Loyiha</span>
        <h1>Frontend <span>Texnologiyalari</span></h1>
        <p>HTML, CSS, JavaScript va React — zamonaviy web dasturlashning asosi</p>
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

      <div className="project-preview" style={{ marginTop: '40px' }}>
        <div className="browser-bar">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
          <span className="browser-url">portfolio — React App</span>
        </div>
        <div className="browser-content">
          <div className="mini-site">
            <div className="mini-nav">
              <span className="mini-logo">M.</span>
              <div className="mini-links"><span>Home</span><span>About</span><span>Contact</span></div>
            </div>
            <div className="mini-hero">
              <div className="mini-avatar"><FaReact style={{ color: '#61dafb' }} /></div>
              <div className="mini-text">
                <div className="mini-line big" /><div className="mini-line medium" /><div className="mini-line small" />
                <div className="mini-btns"><div className="mini-btn blue" /><div className="mini-btn outline" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="project-info-grid" style={{ marginTop: '40px' }}>
        <div className="project-info-card">
          <div className="pi-icon"><FaBullseye /></div>
          <h3>Loyiha maqsadi</h3>
          <ul><li>Frontend asoslarini o'rganish</li><li>Real loyiha tajribasi</li><li>Portfolio uchun asos</li><li>Zamonaviy texnologiyalar</li></ul>
        </div>
        <div className="project-info-card">
          <div className="pi-icon"><FaMobileAlt /></div>
          <h3>Xususiyatlar</h3>
          <ul><li>Responsive dizayn</li><li>Smooth animatsiyalar</li><li>Dark theme</li><li>Fast loading</li></ul>
        </div>
        <div className="project-info-card">
          <div className="pi-icon"><FaRocket /></div>
          <h3>Natija</h3>
          <ul><li>To'liq portfolio sayt</li><li>3 ta sahifa</li><li>Contact forma</li><li>Deploy tayyor</li></ul>
        </div>
      </div>
    </div>
  )
}

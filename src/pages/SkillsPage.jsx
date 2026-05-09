import { useNavigate } from 'react-router-dom'
import { SiTailwindcss } from 'react-icons/si'
import { FaGithub, FaCode, FaBolt, FaBox, FaSearch, FaTerminal, FaFigma, FaClipboard } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'

const skills = [
  { icon: <SiTailwindcss />, name: 'Tailwind CSS', color: '#38bdf8', level: 'O\'rta', percent: 75, desc: 'Utility-first CSS framework — tez va chiroyli dizayn yaratish', features: ['Responsive classes', 'Dark mode', 'Custom config', 'Flexbox & Grid'] },
  { icon: <FaGithub />, name: 'GitHub', color: '#e2e8f0', level: 'Yaxshi', percent: 80, desc: 'Kod versiyalash, repository boshqarish va hamkorlik', features: ['Git commit & push', 'Branches', 'Pull Requests', 'GitHub Pages'] },
  { icon: <VscVscode />, name: 'VS Code', color: '#007acc', level: 'Yaxshi', percent: 90, desc: 'Asosiy kod muharriri — extensions va shortcuts bilan samarali ishlash', features: ['Extensions', 'Emmet', 'Debugger', 'Git integration'] },
]

const tools = [
  { icon: <FaBolt />, name: 'Vite', desc: 'Tez build tool' },
  { icon: <FaBox />, name: 'npm', desc: 'Paket menejeri' },
  { icon: <FaSearch />, name: 'Chrome DevTools', desc: 'Debug va inspect' },
  { icon: <FaTerminal />, name: 'Terminal', desc: 'CLI buyruqlar' },
  { icon: <FaFigma />, name: 'Figma', desc: 'Dizayn vositasi' },
  { icon: <FaClipboard />, name: 'Notion', desc: 'Rejalashtirish' },
]

export default function SkillsPage() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Skills</span>
        <h1>Mening <span>Ko'nikmalarim</span></h1>
        <p>Tailwind CSS, GitHub va VS Code — professional dasturlash vositalari</p>
      </div>

      <div className="skills-cards-grid">
        {skills.map((s) => (
          <div className="skill-big-card" key={s.name} style={{ '--s-color': s.color }}>
            <div className="skill-big-top">
              <span className="skill-big-icon" style={{ color: s.color, fontSize: '2rem' }}>{s.icon}</span>
              <div>
                <h3 className="skill-big-name" style={{ color: s.color }}>{s.name}</h3>
                <span className="skill-big-level">{s.level}</span>
              </div>
            </div>
            <p className="skill-big-desc">{s.desc}</p>
            <div className="skill-big-bar-wrap">
              <div className="skill-big-bar-header">
                <span>Daraja</span>
                <span style={{ color: s.color }}>{s.percent}%</span>
              </div>
              <div className="skill-big-bar">
                <div className="skill-big-fill" style={{ width: `${s.percent}%`, background: s.color }} />
              </div>
            </div>
            <ul className="tech-skills" style={{ marginTop: '16px' }}>
              {s.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '48px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', fontSize: '1.4rem', marginBottom: '24px' }}>
          Qo'shimcha <span>Vositalar</span>
        </h2>
        <div className="tools-grid">
          {tools.map((t) => (
            <div className="tool-card" key={t.name}>
              <span className="tool-icon" style={{ color: 'var(--primary)', fontSize: '1.4rem' }}>{t.icon}</span>
              <div>
                <h4 className="tool-name">{t.name}</h4>
                <p className="tool-desc">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">3+</div><div className="stat-label">Asosiy tool</div></div>
        <div className="stat-card"><div className="stat-num">6+</div><div className="stat-label">Qo'shimcha</div></div>
        <div className="stat-card"><div className="stat-num">82%</div><div className="stat-label">O'rtacha daraja</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">O'rganish</div></div>
      </div>
    </div>
  )
}

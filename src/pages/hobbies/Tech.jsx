import { useNavigate } from 'react-router-dom'
import { FaRobot, FaReact, FaEthereum, FaCloud, FaMobileAlt, FaShieldAlt, FaNewspaper, FaRocket, FaGlobe, FaCode } from 'react-icons/fa'

const techs = [
  { icon: <FaRobot />, name: 'Sun\'iy Intellekt (AI)', color: '#a855f7', trend: '🔥 Eng trendli', desc: 'ChatGPT, Gemini, Claude — AI insoniyat hayotini o\'zgartirmoqda.', tools: ['ChatGPT', 'GitHub Copilot', 'Midjourney', 'Claude AI'] },
  { icon: <FaReact />, name: 'React & Next.js', color: '#3B82F6', trend: '💙 Sevimli', desc: 'Frontend dunyosining eng kuchli kutubxonasi. Next.js bilan full-stack imkoniyatlar.', tools: ['React 19', 'Next.js 15', 'React Native', 'Remix'] },
  { icon: <FaEthereum />, name: 'Web3 & Blockchain', color: '#f59e0b', trend: '🚀 Kelajak', desc: 'Markazlashmagan internet. Smart kontraktlar, NFT va DeFi texnologiyalari.', tools: ['Ethereum', 'Solidity', 'Web3.js', 'MetaMask'] },
  { icon: <FaCloud />, name: 'Cloud Computing', color: '#06b6d4', trend: '📈 O\'sishda', desc: 'AWS, Google Cloud, Azure — bulutli hisoblash zamonaviy dasturlashning asosi.', tools: ['AWS', 'Google Cloud', 'Vercel', 'Docker'] },
  { icon: <FaMobileAlt />, name: 'Mobile Development', color: '#10b981', trend: '💚 Muhim', desc: 'React Native va Flutter bilan cross-platform mobil ilovalar yaratish.', tools: ['React Native', 'Flutter', 'Expo', 'Firebase'] },
  { icon: <FaShieldAlt />, name: 'Cybersecurity', color: '#ef4444', trend: '🛡️ Zarur', desc: 'Raqamli xavfsizlik — har bir dasturchi bilishi kerak bo\'lgan soha.', tools: ['HTTPS / SSL', 'OAuth 2.0', 'JWT', 'Penetration Testing'] },
]

const news = [
  { icon: <FaNewspaper />, title: 'GPT-5 chiqdi', desc: 'OpenAI\'ning yangi modeli yanada aqlliroq' },
  { icon: <FaRocket />, title: 'React 19 stable', desc: 'Server Components va yangi hooklar' },
  { icon: <FaGlobe />, title: 'Web Assembly', desc: 'Brauzerda native tezlikda ishlash' },
  { icon: <FaCode />, title: 'AI Coding Tools', desc: 'Copilot, Cursor va boshqalar' },
]

export default function Tech() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/about')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Hobby</span>
        <h1>💡 Yangi <span>Texnologiyalar</span></h1>
        <p>Kelajak texnologiyalari, trendlar va qiziqarli yangiliklar</p>
      </div>

      <div className="tech-grid">
        {techs.map((t) => (
          <div className="tech-card" key={t.name} style={{ '--tech-color': t.color }}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: t.color, fontSize: '2rem' }}>{t.icon}</span>
              <div>
                <h3 className="tech-name" style={{ color: t.color }}>{t.name}</h3>
                <span style={{ fontSize: '0.72rem', color: 'var(--secondary)' }}>{t.trend}</span>
              </div>
            </div>
            <p className="tech-desc">{t.desc}</p>
            <ul className="tech-skills">
              {t.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '48px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', fontSize: '1.4rem', marginBottom: '24px' }}>
          So'nggi <span>Yangiliklar</span>
        </h2>
        <div className="design-works-grid">
          {news.map((n) => (
            <div className="design-work-card" key={n.title}>
              <div className="design-work-emoji" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>{n.icon}</div>
              <div><h4>{n.title}</h4><p>{n.desc}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">6+</div><div className="stat-label">Texnologiya</div></div>
        <div className="stat-card"><div className="stat-num">2026</div><div className="stat-label">Hozirgi yil</div></div>
        <div className="stat-card"><div className="stat-num">AI</div><div className="stat-label">Eng trendli</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">O'rganish</div></div>
      </div>
    </div>
  )
}

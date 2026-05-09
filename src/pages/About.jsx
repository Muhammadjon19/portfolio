import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
import { FaRocket, FaCoffee, FaCode, FaBook, FaCar, FaGamepad, FaMusic, FaPlane, FaLightbulb, FaDesktop, FaMobile, FaPaintBrush, FaSeedling, FaBolt, FaTrophy } from 'react-icons/fa'

const skills = [
  { name: 'HTML', percent: 100 },
  { name: 'CSS', percent: 100 },
  { name: 'JavaScript', percent: 100 },
  { name: 'React', percent: 100 },
  { name: 'Tailwind CSS', percent: 100 },
  { name: 'Figma', percent: 100 },
]

const experiences = [
  { icon: <FaDesktop />, title: 'Frontend Projects', desc: 'Portfolio, landing page va web ilovalar yaratish', year: '2024 — hozir' },
  { icon: <FaMobile />, title: 'Responsive Design', desc: 'Barcha qurilmalarga moslashuvchi dizayn', year: '2024 — hozir' },
  { icon: <FaPaintBrush />, title: 'UI/UX Practice', desc: 'Figma va zamonaviy UI prinsiplari bilan ishlash', year: '2025 — hozir' },
]

const facts = [
  { icon: <FaRocket />, num: '10+', label: 'Loyihalar' },
  { icon: <FaCoffee />, num: '500+', label: 'Qahva ichildi' },
  { icon: <FaCode />, num: '1000+', label: 'Kod satrlari' },
  { icon: <FaBook />, num: '20+', label: 'Kurslar' },
]

const timeline = [
  { year: '2023', title: 'Dasturlash boshlandi', desc: 'HTML va CSS o\'rganish bilan frontend yo\'lim boshlandi.', icon: <FaSeedling /> },
  { year: '2024', title: 'JavaScript & React', desc: 'JavaScript asoslarini o\'zlashtirdim, React bilan birinchi loyihalarni yaratdim.', icon: <FaBolt /> },
  { year: '2025', title: 'Figma & Tailwind', desc: 'UI dizayn va Tailwind CSS bilan professional darajaga chiqdim.', icon: <FaPaintBrush /> },
  { year: '2026', title: 'Portfolio & Rivojlanish', desc: 'Shaxsiy portfolio yaratdim, real loyihalarda ishlamoqdaman.', icon: <FaTrophy /> },
]

const hobbies = [
  { icon: <FaCar />, label: 'Avtomobillar', link: '/#cars', external: false },
  { icon: <FaGamepad />, label: 'Gaming', link: '/hobbies/gaming', external: false },
  { icon: <FaBook />, label: 'Kitob o\'qish', link: '/hobbies/books', external: false },
  { icon: <FaMusic />, label: 'Musiqa', link: '/hobbies/music', external: false },
  { icon: <FaPlane />, label: 'Sayohat', link: '/hobbies/travel', external: false },
  { icon: <FaLightbulb />, label: 'Yangi texnologiyalar', link: '/hobbies/tech', external: false },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <>
      <div className="about-page">

        <div className="about-header">
          <h1>Men <span>Haqimda</span></h1>
          <p>Salom, mening ismim Muhammadjon. Men frontend dasturlashni o'rganaman va React bilan ishlayman. Chiroyli va zamonaviy web saytlar yaratishni yoqtiraman.</p>
        </div>

        {/* Facts */}
        <div className="about-facts">
          {facts.map((f) => (
            <div className="about-fact-card" key={f.label}>
              <span className="fact-icon">{f.icon}</span>
              <span className="fact-num">{f.num}</span>
              <span className="fact-label">{f.label}</span>
            </div>
          ))}
        </div>

        {/* Skills + Experience */}
        <div className="about-content">
          <div className="skills-section">
            <h2>Texnik Ko'nikmalar</h2>
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.percent}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: `${skill.percent}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="experience-section">
            <h2>Tajriba</h2>
            <div className="exp-cards">
              {experiences.map((exp) => (
                <div className="exp-card" key={exp.title}>
                  <div className="exp-icon">{exp.icon}</div>
                  <div className="exp-info">
                    <h3>{exp.title}</h3>
                    <p>{exp.desc}</p>
                    <span className="exp-year">{exp.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="about-timeline">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '36px', fontSize: '1.6rem' }}>
            Mening <span>Yo'lim</span>
          </h2>
          <div className="timeline-list">
            {timeline.map((item, i) => (
              <div className="timeline-item" key={item.year}>
                <div className="timeline-left">
                  <div className="timeline-icon">{item.icon}</div>
                  {i < timeline.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-body">
                  <span className="timeline-year">{item.year}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies */}
        <div className="about-hobbies">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px', fontSize: '1.6rem' }}>
            Qiziqishlarim <span>& Hobbies</span>
          </h2>
          <div className="hobbies-grid">
            {hobbies.map((h) => (
              <div
                className="hobby-card"
                key={h.label}
                onClick={() => h.external ? window.open(h.link, '_blank') : navigate(h.link)}
                style={{ cursor: 'pointer' }}
              >
                <span className="hobby-icon">{h.icon}</span>
                <span className="hobby-label">{h.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </>
  )
}

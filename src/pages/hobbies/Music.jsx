import { useNavigate } from 'react-router-dom'
import { FaMicrophone, FaGuitar, FaMusic, FaHeadphones, FaDrum, FaCompactDisc, FaFire, FaSpa, FaRunning, FaLaptopCode, FaMoon, FaGlassCheers } from 'react-icons/fa'

const artists = [
  { icon: <FaMicrophone />, name: 'The Weeknd', genre: 'R&B / Pop', color: '#a855f7', rating: '10/10', desc: 'Zamonaviy R&B va pop musiqasining eng yaxshi vakili. Dark, atmospheric ovoz.', songs: ['Blinding Lights', 'Starboy', 'Save Your Tears', 'Die For You'] },
  { icon: <FaGuitar />, name: 'Linkin Park', genre: 'Rock / Nu-Metal', color: '#ef4444', rating: '10/10', desc: 'Rock va nu-metal janrining afsonasi. Kuchli gitara va emotsional matnlar.', songs: ['Numb', 'In The End', 'Crawling', 'Faint'] },
  { icon: <FaMusic />, name: 'Dua Lipa', genre: 'Pop / Dance', color: '#f59e0b', rating: '9/10', desc: 'Zamonaviy pop musiqasining yulduzi. Energetik va dance qo\'shiqlari.', songs: ['Levitating', 'Don\'t Start Now', 'Physical', 'New Rules'] },
  { icon: <FaCompactDisc />, name: 'Hans Zimmer', genre: 'Soundtrack / Classical', color: '#3B82F6', rating: '10/10', desc: 'Dunyoning eng mashhur film musiqasi bastakori. Interstellar, Inception...', songs: ['Interstellar Theme', 'Time', 'Why So Serious', 'He\'s a Pirate'] },
  { icon: <FaHeadphones />, name: 'Kendrick Lamar', genre: 'Hip-Hop / Rap', color: '#10b981', rating: '9/10', desc: 'Zamonaviy hip-hopning eng aqlli va ijodkor vakili. Pulitzer mukofoti sohibi.', songs: ['HUMBLE.', 'DNA.', 'Alright', 'Money Trees'] },
  { icon: <FaDrum />, name: 'Shokir Ismoilov', genre: 'O\'zbek Pop', color: '#06b6d4', rating: '9/10', desc: 'O\'zbek estradasi va zamonaviy pop musiqasining sevimli ijrochisi.', songs: ['Sevaman', 'Yolg\'iz', 'Bahor', 'Muhabbat'] },
]

const moods = [
  { icon: <FaFire />, label: 'Motivatsiya', genre: 'Rock / Hip-Hop' },
  { icon: <FaSpa />, label: 'Relax', genre: 'Lo-fi / Classical' },
  { icon: <FaRunning />, label: 'Sport', genre: 'EDM / Pop' },
  { icon: <FaLaptopCode />, label: 'Kod yozish', genre: 'Lo-fi / Soundtrack' },
  { icon: <FaMoon />, label: 'Kechqurun', genre: 'R&B / Chill' },
  { icon: <FaGlassCheers />, label: 'Bayram', genre: 'Pop / Dance' },
]

export default function Music() {
  const navigate = useNavigate()

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/about')}>← Orqaga</button>

      <div className="project-header">
        <span className="project-tag">Hobby</span>
        <h1>🎵 Sevimli <span>Musiqam</span></h1>
        <p>Sevimli ijrochilarim, janrlar va kayfiyatga qarab musiqa</p>
      </div>

      <div className="tech-grid">
        {artists.map((a) => (
          <div className="tech-card" key={a.name} style={{ '--tech-color': a.color }}>
            <div className="tech-card-top">
              <span className="tech-icon" style={{ color: a.color, fontSize: '2rem' }}>{a.icon}</span>
              <div>
                <h3 className="tech-name" style={{ color: a.color }}>{a.name}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{a.genre}</span>
              </div>
              <span style={{ marginLeft: 'auto', color: a.color, fontWeight: 700, fontSize: '0.9rem' }}>{a.rating}</span>
            </div>
            <p className="tech-desc">{a.desc}</p>
            <ul className="tech-skills">
              {a.songs.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '48px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', fontSize: '1.4rem', marginBottom: '24px' }}>
          Kayfiyatga <span>Qarab</span>
        </h2>
        <div className="tools-grid">
          {moods.map((m) => (
            <div className="tool-card" key={m.label}>
              <span className="tool-icon" style={{ color: 'var(--primary)', fontSize: '1.4rem' }}>{m.icon}</span>
              <div><h4 className="tool-name">{m.label}</h4><p className="tool-desc">{m.genre}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="projects-stats" style={{ marginTop: '40px' }}>
        <div className="stat-card"><div className="stat-num">6+</div><div className="stat-label">Sevimli ijrochi</div></div>
        <div className="stat-card"><div className="stat-num">5+</div><div className="stat-label">Janr</div></div>
        <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">Qo'shiqlar</div></div>
        <div className="stat-card"><div className="stat-num">24/7</div><div className="stat-label">Tinglash</div></div>
      </div>
    </div>
  )
}

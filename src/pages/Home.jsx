import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Footer from '../components/Footer'
import { FaCode, FaPaintBrush, FaRocket, FaTools, FaBolt, FaTachometerAlt, FaGasPump } from 'react-icons/fa'

const cards = [
  { icon: <FaCode />, title: 'Frontend', link: '/projects/frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { icon: <FaPaintBrush />, title: 'Dizayn', link: '/projects/design', items: ['Figma', 'UI Design', 'Responsive Design'] },
  { icon: <FaRocket />, title: 'Loyihalar', link: '/projects/loyihalar', items: ['Portfolio Website', 'Online Shop', 'Blog Website'] },
  { icon: <FaTools />, title: 'Skills', link: '/projects/skills', items: ['Tailwind CSS', 'GitHub', 'VS Code'] },
]

const FULL_NAME = 'Muhammadjon'

const cars = [
  {
    name: 'BMW M5',
    year: '2024',
    badge: 'Sport',
    slug: 'bmw-m5',
    img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
    desc: 'Yuqori unumli sport sedan, kuchli dvigatel va zamonaviy texnologiyalar.',
    power: '600 l.s.',
    speed: '0-100: 3.4s',
    fuel: 'Benzin',
    price: '$120,000',
  },
  {
    name: 'Mercedes G63',
    year: '2024',
    badge: 'Luxury',
    slug: 'mercedes-g63',
    img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80',
    desc: 'Ikonik G-klass — yo\'l tanlamas kuchli SUV va hashamatli salon.',
    power: '585 l.s.',
    speed: '0-100: 4.5s',
    fuel: 'Benzin',
    price: '$180,000',
  },
  {
    name: 'Tesla Model S',
    year: '2024',
    badge: 'Electric',
    slug: 'tesla-model-s',
    img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80',
    desc: 'To\'liq elektr sedan — eng tez va eng aqlli avtomobil.',
    power: '1020 l.s.',
    speed: '0-100: 2.1s',
    fuel: 'Elektr',
    price: '$95,000',
  },
  {
    name: 'Lamborghini Urus',
    year: '2024',
    badge: 'Super SUV',
    slug: 'lamborghini-urus',
    img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
    desc: 'Super sport SUV — Lamborghini qudrati va kundalik qulaylik.',
    power: '650 l.s.',
    speed: '0-100: 3.6s',
    fuel: 'Benzin',
    price: '$230,000',
  },
  {
    name: 'Porsche 911',
    year: '2024',
    badge: 'Classic',
    slug: 'porsche-911',
    img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
    desc: 'Afsonaviy sport avtomobil — 60 yillik tarix va zamonaviy texnologiya.',
    power: '450 l.s.',
    speed: '0-100: 3.5s',
    fuel: 'Benzin',
    price: '$115,000',
  },
  {
    name: 'Range Rover Sport',
    year: '2024',
    badge: 'Premium',
    slug: 'range-rover-sport',
    img: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=600&q=80',
    desc: 'Premium britaniya SUV — hashamat, quvvat va off-road imkoniyatlari.',
    power: '530 l.s.',
    speed: '0-100: 4.3s',
    fuel: 'Gibrid',
    price: '$140,000',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    setDisplayed('')
    setDone(false)

    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(FULL_NAME.slice(0, i))
        if (i >= FULL_NAME.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, 120)
      return () => clearInterval(interval)
    }, 300)

    return () => clearTimeout(startDelay)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-greeting">Salom, men</p>
          <h1 className="hero-name">
            <span>{displayed}{!done && <span className="typing-cursor">|</span>}</span>
          </h1>
          <p className="hero-role">Frontend Developer</p>
          <p className="hero-desc">
            Men React va Frontend texnologiyalarini o'rganayotgan dasturchiman.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate('/contact')}>
              Contact Me
            </button>
            <button className="btn-outline" onClick={() => navigate('/about')}>
              About Me
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-avatar">
            <img src="/06a7bd21a45afd9d8e3d4adee62a8702.jpg" alt="Muhammadjon" />
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <h2 className="section-title">
          Mening <span>Soham</span>
        </h2>
        <p className="section-subtitle">
          Frontend dasturlash va dizayn bo'yicha bilim va tajribalarim
        </p>
        <div className="cards-grid">
          {cards.map((card) => (
            <div
              className={`card${card.link ? ' card-clickable' : ''}`}
              key={card.title}
              onClick={() => card.link && navigate(card.link)}
              role={card.link ? 'button' : undefined}
              tabIndex={card.link ? 0 : undefined}
              onKeyDown={(e) => e.key === 'Enter' && card.link && navigate(card.link)}
            >
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              {card.link && <span className="card-arrow">→</span>}
              <ul className="card-items">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Cars Section */}
      <section className="cars-section" id="cars">
        <h2 className="section-title">
          Mashinalar <span>Katalogi</span>
        </h2>
        <p className="section-subtitle">
          Eng mashhur va zamonaviy avtomobillar haqida ma'lumot
        </p>
        <div className="cars-grid">
          {cars.map((car) => (
            <div className="car-card" key={car.name}>
              <div className="car-img-wrap">
                <img src={car.img} alt={car.name} className="car-img" />
                <span className="car-badge">{car.badge}</span>
              </div>
              <div className="car-info">
                <div className="car-header">
                  <h3 className="car-name">{car.name}</h3>
                  <span className="car-year">{car.year}</span>
                </div>
                <p className="car-desc">{car.desc}</p>
                <div className="car-specs">
                  <div className="car-spec"><FaBolt /><span>{car.power}</span></div>
                  <div className="car-spec"><FaTachometerAlt /><span>{car.speed}</span></div>
                  <div className="car-spec"><FaGasPump /><span>{car.fuel}</span></div>
                </div>
                <div className="car-footer">
                  <span className="car-price">{car.price}</span>
                  <button className="car-btn" onClick={() => navigate(`/cars/${car.slug}`)}>Batafsil →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

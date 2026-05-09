import { useNavigate, useParams } from 'react-router-dom'

const gamesData = {
  'cs2': {
    name: 'Counter-Strike 2',
    emoji: '🎯',
    genre: 'FPS / Shooter',
    color: '#f59e0b',
    rating: '9/10',
    year: '2023',
    developer: 'Valve Corporation',
    platform: 'PC (Steam)',
    img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80',
    desc: 'Counter-Strike 2 — dunyoning eng mashhur taktik shooter o\'yini. Valve tomonidan yaratilgan bu o\'yin 20 yildan ortiq tarixga ega bo\'lib, hozir ham millionlab o\'yinchilar tomonidan o\'ynalmoqda.',
    specs: [
      { label: 'Janr', value: 'FPS / Taktik Shooter' },
      { label: 'Ishlab chiqaruvchi', value: 'Valve Corporation' },
      { label: 'Platforma', value: 'PC (Steam)' },
      { label: 'Chiqarilgan yil', value: '2023' },
      { label: 'O\'yin rejimi', value: 'Multiplayer' },
      { label: 'Narxi', value: 'Bepul' },
      { label: 'Reyting', value: '9/10' },
      { label: 'O\'ynalgan soat', value: '300+ soat' },
    ],
    features: ['Kompetitiv ranked rejim', 'Jamoaviy taktik o\'yin', '5v5 format', 'Turnirlar va esport', 'Skin bozori', 'Workshop modlar'],
  },
  'gta5': {
    name: 'GTA V',
    emoji: '🌍',
    genre: 'Open World',
    color: '#10b981',
    rating: '10/10',
    year: '2013',
    developer: 'Rockstar Games',
    platform: 'PC / Console',
    img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=80',
    desc: 'Grand Theft Auto V — ochiq dunyo janrining eng yaxshi vakili. Los Santos shahrida uchta qahramon bilan sarguzashtlar, missiyalar va cheksiz erkinlik. GTA Online bilan o\'yin hali ham jonli.',
    specs: [
      { label: 'Janr', value: 'Open World / Action' },
      { label: 'Ishlab chiqaruvchi', value: 'Rockstar Games' },
      { label: 'Platforma', value: 'PC / PS5 / Xbox' },
      { label: 'Chiqarilgan yil', value: '2013' },
      { label: 'O\'yin rejimi', value: 'Single + Online' },
      { label: 'Narxi', value: '$30' },
      { label: 'Reyting', value: '10/10' },
      { label: 'O\'ynalgan soat', value: '500+ soat' },
    ],
    features: ['Ochiq dunyo Los Santos', 'GTA Online multiplayer', '3 ta qahramon', 'Cheksiz missiyalar', 'Mod qo\'llab-quvvatlash', 'Heist missiyalari'],
  },
  'minecraft': {
    name: 'Minecraft',
    emoji: '⚔️',
    genre: 'Sandbox / Survival',
    color: '#3B82F6',
    rating: '9/10',
    year: '2011',
    developer: 'Mojang Studios',
    platform: 'PC / Mobile / Console',
    img: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=900&q=80',
    desc: 'Minecraft — dunyodagi eng ko\'p sotilgan video o\'yin. Bloklar dunyosida qurilish, omon qolish va ijodkorlik. Cheksiz imkoniyatlar va modlar bilan har doim yangi tajriba.',
    specs: [
      { label: 'Janr', value: 'Sandbox / Survival' },
      { label: 'Ishlab chiqaruvchi', value: 'Mojang Studios' },
      { label: 'Platforma', value: 'PC / Mobile / Console' },
      { label: 'Chiqarilgan yil', value: '2011' },
      { label: 'O\'yin rejimi', value: 'Single + Multiplayer' },
      { label: 'Narxi', value: '$27' },
      { label: 'Reyting', value: '9/10' },
      { label: 'O\'ynalgan soat', value: '200+ soat' },
    ],
    features: ['Survival rejim', 'Creative rejim', 'Multiplayer server', 'Mod va texture pack', 'Redstone mexanikasi', 'Cheksiz dunyo generatsiyasi'],
  },
  'forza': {
    name: 'Forza Horizon 5',
    emoji: '🏎️',
    genre: 'Racing',
    color: '#ef4444',
    rating: '9/10',
    year: '2021',
    developer: 'Playground Games',
    platform: 'PC / Xbox',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
    desc: 'Forza Horizon 5 — eng yaxshi poyga o\'yini. Meksikaning go\'zal manzaralari, 500+ real litsenziyalangan avtomobil va cheksiz poyga imkoniyatlari. Avtomobil sevuvchilar uchun ideal o\'yin.',
    specs: [
      { label: 'Janr', value: 'Racing / Open World' },
      { label: 'Ishlab chiqaruvchi', value: 'Playground Games' },
      { label: 'Platforma', value: 'PC / Xbox Series X' },
      { label: 'Chiqarilgan yil', value: '2021' },
      { label: 'O\'yin rejimi', value: 'Single + Online' },
      { label: 'Narxi', value: '$60' },
      { label: 'Reyting', value: '9/10' },
      { label: 'O\'ynalgan soat', value: '150+ soat' },
    ],
    features: ['500+ litsenziyalangan mashina', 'Meksika ochiq dunyosi', 'Online multiplayer', 'Mashina tuning', '4K / 60fps grafika', 'Mavsumiy tadbirlar'],
  },
}

export default function GameDetail() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const game = gamesData[gameId]

  if (!game) {
    return (
      <div className="project-page" style={{ textAlign: 'center', paddingTop: '160px' }}>
        <p style={{ fontSize: '3rem' }}>🎮</p>
        <h2 style={{ marginBottom: '16px' }}>O'yin topilmadi</h2>
        <button className="back-btn" onClick={() => navigate('/hobbies/gaming')}>← Orqaga</button>
      </div>
    )
  }

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/hobbies/gaming')}>← Orqaga</button>

      <div className="car-detail-header">
        <div>
          <span className="project-tag" style={{ background: game.color + '22', color: game.color, borderColor: game.color + '44' }}>
            {game.genre}
          </span>
          <h1 style={{ marginTop: '12px' }}>
            {game.emoji} {game.name} <span style={{ color: game.color, fontSize: '1.4rem' }}>{game.rating}</span>
          </h1>
          <p style={{ color: 'var(--secondary)', marginTop: '6px' }}>{game.developer} · {game.platform}</p>
        </div>
      </div>

      <div className="car-detail-img-wrap">
        <img src={game.img} alt={game.name} className="car-detail-img" />
        <div className="car-detail-img-overlay" style={{ background: `linear-gradient(to top, ${game.color}33, transparent)` }} />
      </div>

      <p className="car-detail-desc">{game.desc}</p>

      <div className="car-detail-grid">
        <div className="car-detail-specs">
          <h2>O'yin <span style={{ color: game.color }}>Ma'lumotlari</span></h2>
          <div className="specs-list">
            {game.specs.map((s) => (
              <div className="spec-row" key={s.label}>
                <span className="spec-label">{s.label}</span>
                <span className="spec-value" style={{ color: game.color }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="car-detail-features">
          <h2>O'yin <span style={{ color: game.color }}>Xususiyatlari</span></h2>
          <div className="features-list">
            {game.features.map((f) => (
              <div className="feature-item" key={f} style={{ borderColor: game.color + '33' }}>
                <span className="feature-check" style={{ color: game.color }}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

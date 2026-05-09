import { useNavigate, useParams } from 'react-router-dom'

const carsData = {
  'bmw-m5': {
    name: 'BMW M5',
    year: '2024',
    badge: 'Sport',
    img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80',
    price: '$120,000',
    color: '#3B82F6',
    desc: 'BMW M5 — dunyoning eng mashhur sport sedanlaridan biri. Kuchli M TwinPower Turbo dvigateli, sport suspenziyasi va zamonaviy M xDrive to\'liq yulduzli uzatish tizimi bilan jihozlangan.',
    specs: [
      { label: 'Dvigatel', value: '4.4L V8 Biturbo' },
      { label: 'Quvvat', value: '600 l.s.' },
      { label: 'Burilish momenti', value: '750 Nm' },
      { label: '0-100 km/h', value: '3.4 soniya' },
      { label: 'Max tezlik', value: '305 km/h' },
      { label: 'Yoqilg\'i', value: 'Benzin' },
      { label: 'Uzatmalar qutisi', value: '8-pog\'onali avtomat' },
      { label: 'Yurish tizimi', value: 'xDrive (to\'liq)' },
    ],
    features: ['M Sport exhaust', 'Carbon ceramic tormozlar', 'M Driver\'s Package', 'Harman Kardon audio', 'Head-up display', 'Adaptiv kruiz-kontrol'],
  },
  'mercedes-g63': {
    name: 'Mercedes G63',
    year: '2024',
    badge: 'Luxury',
    img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80',
    price: '$180,000',
    color: '#8b5cf6',
    desc: 'Mercedes-AMG G63 — ikonik G-klass platformasida qurilgan hashamatli va kuchli SUV. 1979 yildan beri ishlab chiqarilayotgan bu model bugun ham yo\'l tanlamas qiroldir.',
    specs: [
      { label: 'Dvigatel', value: '4.0L V8 Biturbo AMG' },
      { label: 'Quvvat', value: '585 l.s.' },
      { label: 'Burilish momenti', value: '850 Nm' },
      { label: '0-100 km/h', value: '4.5 soniya' },
      { label: 'Max tezlik', value: '220 km/h' },
      { label: 'Yoqilg\'i', value: 'Benzin' },
      { label: 'Uzatmalar qutisi', value: '9-pog\'onali AMG Speedshift' },
      { label: 'Yurish tizimi', value: '4MATIC (to\'liq)' },
    ],
    features: ['3 ta bloklanadigan differensial', 'AMG Night paket', 'Burmester audio', 'Panorama lyuk', 'Massaj o\'rindiqlari', 'AMG Performance exhaust'],
  },
  'tesla-model-s': {
    name: 'Tesla Model S',
    year: '2024',
    badge: 'Electric',
    img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80',
    price: '$95,000',
    color: '#10b981',
    desc: 'Tesla Model S Plaid — dunyodagi eng tez seriyali avtomobil. Uch motorli elektr tizimi, 17 dyuymli gorizontal ekran va Autopilot tizimi bilan jihozlangan kelajak mashinasi.',
    specs: [
      { label: 'Dvigatel', value: '3x elektr motor' },
      { label: 'Quvvat', value: '1020 l.s.' },
      { label: 'Burilish momenti', value: '1420 Nm' },
      { label: '0-100 km/h', value: '2.1 soniya' },
      { label: 'Max tezlik', value: '322 km/h' },
      { label: 'Yoqilg\'i', value: 'Elektr' },
      { label: 'Batareya', value: '100 kWh' },
      { label: 'Quvvat olish', value: '250 kW Supercharger' },
    ],
    features: ['Autopilot (FSD)', '17" Yoke rul', 'Over-the-air yangilanish', '1100W audio', 'Ambient yoritish', 'Yashirin tutqichlar'],
  },
  'lamborghini-urus': {
    name: 'Lamborghini Urus',
    year: '2024',
    badge: 'Super SUV',
    img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80',
    price: '$230,000',
    color: '#f59e0b',
    desc: 'Lamborghini Urus S — birinchi super sport SUV. Lamborghini\'ning ikonik dizayni va kundalik foydalanish qulayligi bir joyda. Har qanday yo\'lda Lamborghini his-tuyg\'usi.',
    specs: [
      { label: 'Dvigatel', value: '4.0L V8 Twin-Turbo' },
      { label: 'Quvvat', value: '666 l.s.' },
      { label: 'Burilish momenti', value: '850 Nm' },
      { label: '0-100 km/h', value: '3.5 soniya' },
      { label: 'Max tezlik', value: '305 km/h' },
      { label: 'Yoqilg\'i', value: 'Benzin' },
      { label: 'Uzatmalar qutisi', value: '8-pog\'onali ZF avtomat' },
      { label: 'Yurish tizimi', value: 'AWD Torsen' },
    ],
    features: ['ANIMA haydash rejimlari', 'Carbon keramik tormozlar', 'Akrapovic exhaust', 'Bang & Olufsen audio', 'Night vision', 'Lamborghini Telemetry'],
  },
  'porsche-911': {
    name: 'Porsche 911',
    year: '2024',
    badge: 'Classic',
    img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    price: '$115,000',
    color: '#ef4444',
    desc: 'Porsche 911 Carrera — 60 yildan ortiq tarixga ega afsonaviy sport avtomobil. Orqa dvigatel joylashuvi, noyob haydash hissi va Porsche sifati bilan har doim o\'ziga xos.',
    specs: [
      { label: 'Dvigatel', value: '3.0L Flat-6 Biturbo' },
      { label: 'Quvvat', value: '450 l.s.' },
      { label: 'Burilish momenti', value: '530 Nm' },
      { label: '0-100 km/h', value: '3.5 soniya' },
      { label: 'Max tezlik', value: '308 km/h' },
      { label: 'Yoqilg\'i', value: 'Benzin' },
      { label: 'Uzatmalar qutisi', value: '8-pog\'onali PDK' },
      { label: 'Yurish tizimi', value: 'Orqa g\'ildirak' },
    ],
    features: ['PASM sport suspenziya', 'Sport Chrono paket', 'Bose Surround audio', 'Porsche Active Stability', 'LED Matrix faralar', 'Orqa o\'q rullanishi'],
  },
  'range-rover-sport': {
    name: 'Range Rover Sport',
    year: '2024',
    badge: 'Premium',
    img: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=900&q=80',
    price: '$140,000',
    color: '#06b6d4',
    desc: 'Range Rover Sport — britaniya hashamati va off-road qobiliyatining mukammal uyg\'unligi. Zamonaviy texnologiyalar, qulay salon va har qanday yo\'lda ishonchli harakat.',
    specs: [
      { label: 'Dvigatel', value: '4.4L BMW V8 Twin-Turbo' },
      { label: 'Quvvat', value: '530 l.s.' },
      { label: 'Burilish momenti', value: '750 Nm' },
      { label: '0-100 km/h', value: '4.3 soniya' },
      { label: 'Max tezlik', value: '250 km/h' },
      { label: 'Yoqilg\'i', value: 'Gibrid' },
      { label: 'Uzatmalar qutisi', value: '8-pog\'onali ZF avtomat' },
      { label: 'Yurish tizimi', value: 'AWD Terrain Response' },
    ],
    features: ['Terrain Response 2', 'Air suspenziya', 'Meridian audio (1430W)', 'Panorama lyuk', 'Wade sensing', 'Pixel-Laser LED faralar'],
  },
}

export default function CarDetail() {
  const { carId } = useParams()
  const navigate = useNavigate()
  const car = carsData[carId]

  if (!car) {
    return (
      <div className="project-page" style={{ textAlign: 'center', paddingTop: '160px' }}>
        <p style={{ fontSize: '3rem' }}>🚗</p>
        <h2 style={{ marginBottom: '16px' }}>Mashina topilmadi</h2>
        <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>
      </div>
    )
  }

  return (
    <div className="project-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Orqaga</button>

      {/* Header */}
      <div className="car-detail-header">
        <div>
          <span className="project-tag" style={{ background: car.color + '22', color: car.color, borderColor: car.color + '44' }}>
            {car.badge}
          </span>
          <h1 style={{ marginTop: '12px' }}>
            {car.name} <span style={{ color: car.color }}>{car.year}</span>
          </h1>
          <p className="car-detail-price" style={{ color: car.color }}>{car.price}</p>
        </div>
      </div>

      {/* Main image */}
      <div className="car-detail-img-wrap">
        <img src={car.img} alt={car.name} className="car-detail-img" />
        <div className="car-detail-img-overlay" style={{ background: `linear-gradient(to top, ${car.color}33, transparent)` }} />
      </div>

      {/* Description */}
      <p className="car-detail-desc">{car.desc}</p>

      {/* Specs + Features */}
      <div className="car-detail-grid">
        {/* Specs */}
        <div className="car-detail-specs">
          <h2>Texnik <span style={{ color: car.color }}>Xususiyatlar</span></h2>
          <div className="specs-list">
            {car.specs.map((s) => (
              <div className="spec-row" key={s.label}>
                <span className="spec-label">{s.label}</span>
                <span className="spec-value" style={{ color: car.color }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="car-detail-features">
          <h2>Jihozlar va <span style={{ color: car.color }}>Imkoniyatlar</span></h2>
          <div className="features-list">
            {car.features.map((f) => (
              <div className="feature-item" key={f} style={{ borderColor: car.color + '33' }}>
                <span className="feature-check" style={{ color: car.color }}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

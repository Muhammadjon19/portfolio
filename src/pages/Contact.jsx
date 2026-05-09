import { useState } from 'react'
import Footer from '../components/Footer'
import { FaPhone, FaEnvelope, FaTelegramPlane, FaMapMarkerAlt, FaCheckCircle, FaPaperPlane } from 'react-icons/fa'

const contactInfo = [
  { icon: <FaPhone />, label: 'Telefon', value: '+998 90 301 90 28' },
  { icon: <FaEnvelope />, label: 'Email', value: 'muhammadjon@gmail.com' },
  { icon: <FaTelegramPlane />, label: 'Telegram', value: '@muhammadjon' },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Fergana, Uzbekistan' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <>
      <div className="contact-page">
        <div className="contact-header">
          <h1>Bog'lanish <span>Uchun</span></h1>
          <p>Har qanday savol yoki taklif uchun menga yozing</p>
        </div>

        <div className="contact-grid">
          <div className="contact-form">
            <h2>Xabar Yuborish</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Ismingiz</label>
                <input id="name" name="name" type="text" placeholder="Ismingizni kiriting" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Xabar</label>
                <textarea id="message" name="message" placeholder="Xabaringizni yozing..." value={form.message} onChange={handleChange} required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {sent ? <><FaCheckCircle /> Yuborildi!</> : <><FaPaperPlane /> Send Message</>}
              </button>
            </form>
          </div>

          <div>
            <h2 style={{ marginBottom: '20px', fontSize: '1.3rem', fontWeight: 700 }}>Kontakt Ma'lumotlari</h2>
            <div className="contact-info">
              {contactInfo.map((info) => (
                <div className="info-card" key={info.label}>
                  <div className="info-icon">{info.icon}</div>
                  <div className="info-text">
                    <h4>{info.label}</h4>
                    <p>{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

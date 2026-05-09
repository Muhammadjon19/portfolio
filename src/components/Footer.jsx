import { FaInstagram, FaTelegramPlane, FaGithub } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-socials">
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
          <FaInstagram />
        </a>
        <a href="https://t.me/muhammadjon" target="_blank" rel="noreferrer" className="social-link" aria-label="Telegram">
          <FaTelegramPlane />
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
          <FaGithub />
        </a>
      </div>
      <p className="footer-copy">© 2026 Muhammadjon. All rights reserved.</p>
    </footer>
  )
}

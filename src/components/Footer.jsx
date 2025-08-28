import { Link } from "react-router-dom"
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <span>G</span>
              </div>
              <span className="logo-text">Garand</span>
            </div>
            <p className="footer-description">Eng yaxshi maishiy texnika va elektronika mahsulotlari</p>
            <div className="social-links">
              <a href="facebook" className="social-link facebook">
                f
              </a>
              <a href="twitter" className="social-link twitter">
                t
              </a>
              <a href="instagram" className="social-link instagram">
                i
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Tezkor havolalar</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Bosh sahifa</Link>
              </li>
              <li>
                <Link to="/products">Mahsulotlar</Link>
              </li>
              <li>
                <Link to="/promotions">Aksiyalar</Link>
              </li>
              <li>
                <Link to="/contact">Kontaktlar</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Aloqa</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+998 90 123 45 67</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Toshkent, Amir Temur ko'chasi</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🕒</span>
                <span>9:00 - 21:00 (har kuni)</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Ijtimoiy tarmoqlar</h3>
            <div className="social-grid">
              <a href="https://www.facebook.com/share/16ugUnn1ZD/" className="social-card facebook">
                <span>Facebook</span>
              </a>
              <a href="https://t.me/+PLzIIqbHR4c0NjUy" className="social-card telegram">
                <span>Telegram </span>
              </a>
              <a href="https://t.me/+PLzIIqbHR4c0NjUy" className="social-card instagram">
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Garand Savdo Markazi. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

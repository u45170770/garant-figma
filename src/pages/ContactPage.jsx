"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./ContactPage.css"

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  })

  const contactInfo = [
    {
      icon: "📞",
      title: "Telefon raqamlar",
      details: ["+998 71 123-45-67", "+998 90 123-45-67"],
      description: "24/7 qo'llab-quvvatlash xizmati",
    },
    {
      icon: "📍",
      title: "Manzil",
      details: ["Toshkent shahri, Chilonzor tumani", "Bunyodkor ko'chasi, 1-uy"],
      description: "Metro: Chilonzor",
    },
    {
      icon: "🕒",
      title: "Ish vaqti",
      details: ["Dushanba - Shanba: 9:00 - 21:00", "Yakshanba: 10:00 - 18:00"],
      description: "Bayram kunlari ham ochiq",
    },
    {
      icon: "📧",
      title: "Email",
      details: ["info@garand.uz", "support@garand.uz"],
      description: "24 soat ichida javob beramiz",
    },
  ]

  const faqItems = [
    {
      question: "Yetkazib berish qancha vaqt oladi?",
      answer: "Toshkent bo'ylab 24 soat ichida, boshqa hududlarga 2-3 kun ichida yetkazib beramiz.",
    },
    {
      question: "Kafolat muddati qancha?",
      answer: "Barcha mahsulotlarga rasmiy kafolat beriladi. Muddati mahsulot turiga qarab 1-3 yil.",
    },
    {
      question: "To'lov usullari qanday?",
      answer: "Naqd, plastik karta, bank o'tkazmasi va bo'lib to'lash imkoniyati mavjud.",
    },
    {
      question: "Mahsulotni qaytarish mumkinmi?",
      answer: "Ha, 14 kun ichida mahsulotni qaytarish yoki almashtirish mumkin.",
    },
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Xabaringiz yuborildi! Tez orada siz bilan bog'lanamiz.")
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  return (
    <div className="contact-page">
      <Header />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Biz bilan bog'laning</h1>
            <p className="contact-hero-subtitle">
              Har qanday savol yoki takliflaringiz bo'lsa, biz bilan bog'laning. Sizga yordam berishdan mamnunmiz!
            </p>
          </div>
        </div>
      </section>

      <div className="contact-container">
        <div className="container">
          <div className="contact-layout">
            {/* Contact Information */}
            <div className="contact-info-section">
              <h2 className="contact-section-title">Aloqa ma'lumotlari</h2>

              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-card">
                    <div className="contact-info-header">
                      <div className="contact-info-icon">{info.icon}</div>
                      <div>
                        <h3 className="contact-info-title">{info.title}</h3>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="contact-info-detail">
                            {detail}
                          </p>
                        ))}
                        <p className="contact-info-description">{info.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <button className="btn btn-secondary quick-action-btn">
                  <span className="btn-icon">💬</span>
                  Telegram orqali yozing
                </button>
                <button className="btn btn-outline quick-action-btn">
                  <span className="btn-icon">📞</span>
                  Qo'ng'iroq qiling
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="contact-form-card">
                <h2 className="contact-section-title">Xabar yuborish</h2>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Ism familiya *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ismingizni kiriting"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Telefon raqam *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+998 90 123 45 67"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email manzil
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Mavzu *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Xabar mavzusi"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Xabar matni *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Xabaringizni yozing..."
                      rows={6}
                      className="form-textarea"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg submit-btn">
                    <span className="btn-icon">📤</span>
                    Xabarni yuborish
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-card">
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">📍</div>
                <h3 className="map-title">Garand Savdo Markazi</h3>
                <p className="map-address">Chilonzor tumani, Bunyodkor ko'chasi 1-uy</p>
                <button className="btn btn-primary">Google Maps'da ochish</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Tez-tez so'raladigan savollar</h2>

          <div className="faq-grid">
            {faqItems.map((item, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">{item.question}</h3>
                <p className="faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ContactPage

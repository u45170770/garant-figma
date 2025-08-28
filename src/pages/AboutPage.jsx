import Header from "../components/Header"
import Footer from "../components/Footer"
import "./AboutPage.css"

const AboutPage = () => {
  const stats = [
    { icon: "👥", label: "Mijozlar", value: "1000+" },
    { icon: "🏆", label: "Yillik tajriba", value: "10+" },
    { icon: "🚚", label: "Yetkazib berishlar", value: "5000+" },
    { icon: "⭐", label: "Reyting", value: "4.9/5" },
  ]

  const features = [
    {
      icon: "🛡️",
      title: "Sifatli mahsulotlar",
      description:
        "Faqat original va sertifikatlangan mahsulotlar. Barcha mahsulotlar rasmiy distribyutorlardan olinadi.",
    },
    {
      icon: "🚚",
      title: "Tezkor yetkazib berish",
      description: "Toshkent bo'ylab 24 soat ichida, boshqa hududlarga 2-3 kun ichida yetkazib berish xizmati.",
    },
    {
      icon: "🕒",
      title: "24/7 qo'llab-quvvatlash",
      description: "Har qanday vaqtda mijozlar bilan bog'lanish va masalalarni hal qilish xizmati.",
    },
    {
      icon: "🏆",
      title: "Kafolatli xizmat",
      description: "Barcha mahsulotlarga rasmiy kafolat va professional xizmat ko'rsatish markazi.",
    },
  ]

  const team = [
    {
      name: "Aziz Karimov",
      position: "Bosh direktor",
      experience: "15 yil",
      image: "👨‍💼",
    },
    {
      name: "Malika Tosheva",
      position: "Savdo bo'limi rahbari",
      experience: "12 yil",
      image: "👩‍💼",
    },
    {
      name: "Bobur Alimov",
      position: "Texnik xizmat rahbari",
      experience: "10 yil",
      image: "👨‍🔧",
    },
  ]

  return (
    <div className="about-page">
      <Header />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="about-hero-text">
              <div className="badge badge-primary mb-4">10 yillik tajriba</div>
              <h1 className="about-hero-title">Garand Savdo Markazi</h1>
              <p className="about-hero-subtitle">
                2015-yildan beri O'zbekiston bozorida eng yaxshi maishiy texnika va elektronika mahsulotlarini taqdim
                etib kelmoqdamiz. Bizning maqsadimiz - har bir oilaga sifatli va ishonchli mahsulotlarni yetkazish.
              </p>
              <div className="about-hero-buttons">
                <button className="btn btn-primary btn-lg">Mahsulotlarni ko'rish</button>
                <button className="btn btn-outline btn-lg">Biz bilan bog'laning</button>
              </div>
            </div>

            <div className="about-hero-image">
              <div className="hero-image-placeholder">🏢</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Nega aynan Garand?</h2>
            <p className="section-subtitle">Bizning afzalliklarimiz va xizmatlarimiz</p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Images Section */}
      <section className="store-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Bizning savdo markazimiz</h2>
            <p className="section-subtitle">Zamonaviy va qulay muhit</p>
          </div>

          <div className="store-images-grid">
            <div className="store-image-item">
              <div className="store-image-placeholder">🏪</div>
              <div className="store-image-overlay">
                <span>Savdo zali</span>
              </div>
            </div>

            <div className="store-image-item">
              <div className="store-image-placeholder">👥</div>
              <div className="store-image-overlay">
                <span>Mijozlar xizmati</span>
              </div>
            </div>

            <div className="store-image-item">
              <div className="store-image-placeholder">📦</div>
              <div className="store-image-overlay">
                <span>Ombor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Bizning jamoa</h2>
            <p className="section-subtitle">Professional va tajribali mutaxassislar</p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-member-image">{member.image}</div>
                <h3 className="team-member-name">{member.name}</h3>
                <p className="team-member-position">{member.position}</p>
                <div className="badge badge-outline">{member.experience} tajriba</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title text-white">Bizning missiyamiz</h2>
              <p className="mission-description">
                Har bir O'zbek oilasiga eng yaxshi maishiy texnika va elektronika mahsulotlarini qulay narxlarda
                yetkazish. Mijozlarimizning hayot sifatini yaxshilash va zamonaviy texnologiyalardan foydalanish
                imkoniyatini yaratish.
              </p>

              <div className="mission-points">
                <div className="mission-point">
                  <span className="mission-point-icon">✓</span>
                  <span>Sifatli va ishonchli mahsulotlar</span>
                </div>
                <div className="mission-point">
                  <span className="mission-point-icon">✓</span>
                  <span>Mijozlarga professional xizmat</span>
                </div>
                <div className="mission-point">
                  <span className="mission-point-icon">✓</span>
                  <span>Raqobatbardosh narxlar</span>
                </div>
                <div className="mission-point">
                  <span className="mission-point-icon">✓</span>
                  <span>Doimiy rivojlanish va yangilanish</span>
                </div>
              </div>
            </div>

            <div className="mission-image">
              <div className="mission-image-placeholder">👨‍👩‍👧‍👦</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Bizga qo'shiling!</h2>
            <p className="cta-subtitle">
              Garand oilasining bir qismi bo'ling va eng yaxshi mahsulotlardan birinchi bo'lib xabardor bo'ling
            </p>

            <div className="cta-buttons">
              <button className="btn btn-primary btn-lg">Mahsulotlarni ko'rish</button>
              <button className="btn btn-outline btn-lg">Biz bilan bog'laning</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutPage

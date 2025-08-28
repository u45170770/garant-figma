"use client"

import { useState, useEffect } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./HomePage.css"

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 30,
    seconds: 45,
  })

  const heroSlides = [
    {
      id: 1,
      title: "Yozgi chegirmalar 30% gacha!",
      subtitle: "Eng yaxshi konditsionerlar endi arzon narxlarda",
      discount: "30%",
    },
    {
      id: 2,
      title: "Yangi muzlatkichlar kolleksiyasi",
      subtitle: "Energiya tejovchi va zamonaviy dizayn",
      discount: "25%",
    },
  ]

  const categories = [
    {
      id: 1,
      name: "Konditsionerlar",
      icon: "❄️",
      count: "50+ mahsulot",
    },
    {
      id: 2,
      name: "Muzlatkichlar",
      icon: "🧊",
      count: "40+ mahsulot",
    },
    {
      id: 3,
      name: "Televizorlar",
      icon: "📺",
      count: "60+ mahsulot",
    },
    {
      id: 4,
      name: "Kir yuvish mashinalari",
      icon: "🌀",
      count: "35+ mahsulot",
    },
  ]

  const featuredProducts = [
    {
      id: 1,
      name: 'Samsung Crystal UHD 55"',
      price: 8500000,
      oldPrice: 9500000,
      discount: 11,
      rating: 4.8,
      reviews: 124,
    },
    {
      id: 2,
      name: "LG Inverter Konditsioner",
      price: 4200000,
      oldPrice: 5000000,
      discount: 16,
      rating: 4.9,
      reviews: 89,
    },
    {
      id: 3,
      name: "Artel Muzlatkich 350L",
      price: 3800000,
      oldPrice: 4300000,
      discount: 12,
      rating: 4.7,
      reviews: 156,
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat("uz-UZ").format(price) + " so'm"
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? "filled" : ""}`}>
        ⭐
      </span>
    ))
  }

  return (
    <div className="home-page">
      <Header />

      {/* Hero Section */}
      <section className="hero-section">
        {heroSlides.map((slide, index) => (
          <div key={slide.id} className={`hero-slide ${index === currentSlide ? "active" : ""}`}>
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <div className="container">
                <div className="hero-text">
                  <div className="badge badge-secondary mb-4">-{slide.discount} CHEGIRMA</div>
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <button className="btn btn-primary btn-lg">
                    Hoziroq xarid qiling
                    <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="hero-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
            />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Mahsulot toifalari</h2>
            <p className="section-subtitle">Eng yaxshi brendlardan tanlangan mahsulotlar</p>
          </div>

          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count}</p>
                <button className="btn btn-outline">Ko'rish</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section className="promotions-section">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-secondary mb-4">⏰ CHEGIRMA TUGASHIGA</div>
            <h2 className="section-title">Cheklangan vaqt aksiyasi!</h2>
            <div className="countdown-timer">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="countdown-item">
                  <div className="countdown-value">{value}</div>
                  <div className="countdown-label">
                    {unit === "days" ? "Kun" : unit === "hours" ? "Soat" : unit === "minutes" ? "Daqiqa" : "Soniya"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Mashhur mahsulotlar</h2>
            <p className="section-subtitle">Eng ko'p sotilayotgan va sevimli mahsulotlar</p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <div className="product-placeholder">📱</div>
                  <div className="badge badge-secondary product-discount">-{product.discount}%</div>
                </div>

                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>

                  <div className="product-rating">
                    <div className="stars">{renderStars(product.rating)}</div>
                    <span className="reviews">({product.reviews})</span>
                  </div>

                  <div className="product-price">
                    <span className="current-price">{formatPrice(product.price)}</span>
                    <span className="old-price">{formatPrice(product.oldPrice)}</span>
                  </div>

                  <button className="btn btn-primary product-btn">🛒 Savatga qo'shish</button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="btn btn-outline btn-lg">
              Barcha mahsulotlarni ko'rish
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">Nega aynan Garand?</h2>
              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-content">
                    <h3>Sifatli mahsulotlar</h3>
                    <p>Faqat original va sertifikatlangan mahsulotlar</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">🚚</div>
                  <div className="feature-content">
                    <h3>Tezkor yetkazib berish</h3>
                    <p>Toshkent bo'ylab 24 soat ichida yetkazib berish</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">🛡️</div>
                  <div className="feature-content">
                    <h3>Kafolatli xizmat</h3>
                    <p>Barcha mahsulotlarga rasmiy kafolat va xizmat ko'rsatish</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-image">
              <div className="image-placeholder">🏢</div>
              <div className="stats-badge">
                <div className="stat-number">10+</div>
                <div className="stat-label">Yillik tajriba</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage

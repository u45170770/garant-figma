"use client"

import { useState, useEffect } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./PromotionsPage.css"

const PromotionsPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 30,
    seconds: 45,
  })

  const promotionalProducts = [
    {
      id: 1,
      name: 'Samsung QLED 65" 4K Smart TV',
      price: 12000000,
      oldPrice: 15000000,
      discount: 20,
      rating: 4.9,
      reviews: 156,
      isHot: true,
    },
    {
      id: 2,
      name: "LG Dual Inverter Konditsioner 24000 BTU",
      price: 5500000,
      oldPrice: 7000000,
      discount: 21,
      rating: 4.8,
      reviews: 89,
      isHot: true,
    },
    {
      id: 3,
      name: "Artel Side by Side Muzlatkich 550L",
      price: 6800000,
      oldPrice: 8500000,
      discount: 20,
      rating: 4.7,
      reviews: 203,
      isHot: false,
    },
    {
      id: 4,
      name: "Bosch Serie 6 Kir yuvish mashinasi 9kg",
      price: 7200000,
      oldPrice: 8800000,
      discount: 18,
      rating: 4.9,
      reviews: 134,
      isHot: true,
    },
    {
      id: 5,
      name: 'Sony Bravia OLED 55" HDR',
      price: 18000000,
      oldPrice: 22000000,
      discount: 18,
      rating: 4.9,
      reviews: 67,
      isHot: true,
    },
    {
      id: 6,
      name: "Midea Inverter Konditsioner 18000 BTU",
      price: 4200000,
      oldPrice: 5200000,
      discount: 19,
      rating: 4.6,
      reviews: 178,
      isHot: false,
    },
  ]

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

  const hotDeals = promotionalProducts.filter((product) => product.isHot)
  const regularDeals = promotionalProducts.filter((product) => !product.isHot)

  return (
    <div className="promotions-page">
      <Header />

      {/* Hero Section */}
      <section className="promotions-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-icon">🔥</div>
            <h1 className="hero-title">Issiq Aksiyalar!</h1>
            <p className="hero-subtitle">Eng yaxshi mahsulotlarga katta chegirmalar. Cheklangan vaqt!</p>
            <div className="badge badge-secondary hero-badge">⏰ Chegirmalar tez orada tugaydi!</div>
          </div>
        </div>
      </section>

      <div className="promotions-container">
        <div className="container">
          {/* Hot Deals Section */}
          <section className="hot-deals-section">
            <div className="section-header">
              <div className="section-title-wrapper">
                <span className="section-icon">🔥</span>
                <h2 className="section-title">Issiq takliflar</h2>
                <div className="badge badge-secondary">Cheklangan vaqt</div>
              </div>
            </div>

            <div className="products-grid">
              {hotDeals.map((product) => (
                <div key={product.id} className="product-card hot-deal">
                  <div className="hot-badge">🔥 ISSIQ</div>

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
                      <span className="current-price hot-price">{formatPrice(product.price)}</span>
                      <span className="old-price">{formatPrice(product.oldPrice)}</span>
                    </div>

                    <div className="countdown-section">
                      <div className="countdown-label">Aksiya tugashiga:</div>
                      <div className="mini-countdown">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                          <div key={unit} className="mini-countdown-item">
                            <div className="mini-countdown-value">{value.toString().padStart(2, "0")}</div>
                            <div className="mini-countdown-label">
                              {unit === "days" ? "kun" : unit === "hours" ? "soat" : unit === "minutes" ? "daq" : "son"}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="btn btn-secondary product-btn">🛒 Hoziroq sotib oling</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Regular Deals Section */}
          <section className="regular-deals-section">
            <div className="section-header">
              <h2 className="section-title">Boshqa chegirmalar</h2>
            </div>

            <div className="products-grid">
              {regularDeals.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <div className="product-placeholder">📱</div>
                    <div className="badge badge-primary product-discount">-{product.discount}%</div>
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

                    <div className="countdown-section">
                      <div className="countdown-label">Aksiya tugashiga:</div>
                      <div className="mini-countdown">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                          <div key={unit} className="mini-countdown-item">
                            <div className="mini-countdown-value">{value.toString().padStart(2, "0")}</div>
                            <div className="mini-countdown-label">
                              {unit === "days" ? "kun" : unit === "hours" ? "soat" : unit === "minutes" ? "daq" : "son"}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="btn btn-primary product-btn">🛒 Savatga qo'shish</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="newsletter-section">
            <div className="newsletter-content">
              <h2 className="newsletter-title">Yangi aksiyalardan xabardor bo'ling!</h2>
              <p className="newsletter-subtitle">Eng yaxshi takliflarni birinchi bo'lib bilib oling</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Email manzilingiz" className="newsletter-input" />
                <button className="btn btn-primary newsletter-btn">Obuna bo'lish</button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default PromotionsPage

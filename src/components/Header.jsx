"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import "./Header.css"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">      
          <Link to="/" className="logo">
            <div className="logo-icon">
              <span>G</span>
            </div>
            <span className="logo-text">Garand</span>
          </Link>

          <nav className="nav-desktop">
            <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
              Bosh sahifa
            </Link>
            <Link to="/products" className={`nav-link ${isActive("/products") ? "active" : ""}`}>
              Mahsulotlar
            </Link>
            <Link to="/promotions" className={`nav-link ${isActive("/promotions") ? "active" : ""}`}>
              Aksiyalar
            </Link>
            <Link to="/about" className={`nav-link ${isActive("/about") ? "active" : ""}`}>
              Biz haqimizda
            </Link>
            <Link to="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`}>
              Kontaktlar
            </Link>
          </nav>

          <div className="header-actions">
            <button className="btn btn-outline btn-sm">
              <span className="icon">📞</span>
              +998 90 123 45 67
            </button>
            <button className="btn btn-primary btn-sm">
              <span className="icon">🛒</span>
              Savat
            </button>
          </div>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {isMenuOpen && (
          <div className="nav-mobile">
            <Link
              to="/"
              className={`nav-link-mobile ${isActive("/") ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Bosh sahifa
            </Link>
            <Link
              to="/products"
              className={`nav-link-mobile ${isActive("/products") ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Mahsulotlar
            </Link>
            <Link
              to="/promotions"
              className={`nav-link-mobile ${isActive("/promotions") ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Aksiyalar
            </Link>
            <Link
              to="/about"
              className={`nav-link-mobile ${isActive("/about") ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Biz haqimizda
            </Link>
            <Link
              to="/contact"
              className={`nav-link-mobile ${isActive("/contact") ? "active" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Kontaktlar
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

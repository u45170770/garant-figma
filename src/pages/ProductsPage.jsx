"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./ProductsPage.css"

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState("grid")

  const products = [
    {
      id: 1,
      name: 'Samsung Crystal UHD 55"',
      price: 8500000,
      oldPrice: 9500000,
      discount: 11,
      rating: 4.8,
      reviews: 124,
      category: "televizor",
      brand: "Samsung",
    },
    {
      id: 2,
      name: "LG Inverter Konditsioner",
      price: 4200000,
      oldPrice: 5000000,
      discount: 16,
      rating: 4.9,
      reviews: 89,
      category: "konditsioner",
      brand: "LG",
    },
    {
      id: 3,
      name: "Artel Muzlatkich 350L",
      price: 3800000,
      oldPrice: 4300000,
      discount: 12,
      rating: 4.7,
      reviews: 156,
      category: "muzlatkich",
      brand: "Artel",
    },
    {
      id: 4,
      name: "Bosch Kir yuvish mashinasi",
      price: 5200000,
      oldPrice: 5800000,
      discount: 10,
      rating: 4.6,
      reviews: 203,
      category: "kir-yuvish",
      brand: "Bosch",
    },
    {
      id: 5,
      name: 'Sony OLED 65"',
      price: 15000000,
      oldPrice: 17000000,
      discount: 12,
      rating: 4.9,
      reviews: 87,
      category: "televizor",
      brand: "Sony",
    },
    {
      id: 6,
      name: "Midea Split Konditsioner",
      price: 3500000,
      oldPrice: 4000000,
      discount: 13,
      rating: 4.5,
      reviews: 145,
      category: "konditsioner",
      brand: "Midea",
    },
  ]

  const categories = [
    { value: "all", label: "Barcha toifalar" },
    { value: "televizor", label: "Televizorlar" },
    { value: "konditsioner", label: "Konditsionerlar" },
    { value: "muzlatkich", label: "Muzlatkichlar" },
    { value: "kir-yuvish", label: "Kir yuvish mashinalari" },
  ]

  const brands = [
    { value: "all", label: "Barcha brendlar" },
    { value: "Samsung", label: "Samsung" },
    { value: "LG", label: "LG" },
    { value: "Sony", label: "Sony" },
    { value: "Artel", label: "Artel" },
    { value: "Bosch", label: "Bosch" },
    { value: "Midea", label: "Midea" },
  ]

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

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand

    return matchesSearch && matchesCategory && matchesBrand
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "discount":
        return b.discount - a.discount
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <div className="products-page">
      <Header />

      <div className="products-container">
        <div className="container">
          <div className="page-header">
            <h1 className="page-title">Mahsulotlar</h1>
            <p className="page-subtitle">Eng yaxshi brendlardan tanlangan mahsulotlar</p>
          </div>

          <div className="products-layout">
            {/* Filters Sidebar */}
            <div className="filters-sidebar">
              <div className="filters-card">
                <div className="filters-header">
                  <span className="filter-icon">🔍</span>
                  <h2>Filtrlar</h2>
                </div>

                {/* Search */}
                <div className="filter-group">
                  <label className="filter-label">Qidiruv</label>
                  <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                      type="text"
                      placeholder="Mahsulot nomi..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="form-input search-input"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="filter-group">
                  <label className="filter-label">Toifa</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="form-select"
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Brand Filter */}
                <div className="filter-group">
                  <label className="filter-label">Brend</label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="form-select"
                  >
                    {brands.map((brand) => (
                      <option key={brand.value} value={brand.value}>
                        {brand.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  className="btn btn-outline clear-filters-btn"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setSelectedBrand("all")
                  }}
                >
                  Filtrlarni tozalash
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="products-content">
              {/* Sort and View Controls */}
              <div className="products-controls">
                <div className="results-count">
                  <span>{sortedProducts.length} ta mahsulot topildi</span>
                </div>

                <div className="controls-right">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="form-select sort-select"
                  >
                    <option value="name">Nomi bo'yicha</option>
                    <option value="price-low">Narx: arzondan qimmatge</option>
                    <option value="price-high">Narx: qimmatdan arzonga</option>
                    <option value="rating">Reyting bo'yicha</option>
                    <option value="discount">Chegirma bo'yicha</option>
                  </select>

                  <div className="view-toggle">
                    <button
                      className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                      onClick={() => setViewMode("grid")}
                    >
                      ⊞
                    </button>
                    <button
                      className={`view-btn ${viewMode === "list" ? "active" : ""}`}
                      onClick={() => setViewMode("list")}
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className={`products-grid ${viewMode === "list" ? "list-view" : ""}`}>
                {sortedProducts.map((product) => (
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

              {sortedProducts.length === 0 && (
                <div className="no-results">
                  <p className="no-results-title">Hech qanday mahsulot topilmadi</p>
                  <p className="no-results-subtitle">Filtrlarni o'zgartirib ko'ring</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ProductsPage

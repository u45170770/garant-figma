          import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
          import HomePage from "./pages/HomePage"
          import ProductsPage from "./pages/ProductsPage"
          import PromotionsPage from "./pages/PromotionsPage"
          import AboutPage from "./pages/AboutPage"
          import ContactPage from "./pages/ContactPage"
          import "./App.css"

          function App() {
            return (
              <Router>
                <div className="App">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/promotions" element={<PromotionsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                  </Routes>
                </div>
              </Router>
            )
          }

          export default App

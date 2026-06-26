import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import CookieBanner from "./components/CookieBanner"
import CartDrawer from "./components/CartDrawer"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Product from "./pages/Product"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import OrderConfirmed from "./pages/OrderConfirmed"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Support from "./pages/Support"
import Terms from "./legal/Terms"
import Privacy from "./legal/Privacy"
import Cookies from "./legal/Cookies"
import Refund from "./legal/Refund"
import Delivery from "./legal/Delivery"
import NotFound from "./pages/NotFound"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:category" element={<Shop />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<OrderConfirmed />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/support" element={<Support />} />
          <Route path="/faq" element={<Navigate to="/support" replace />} />
          <Route path="/legal/terms" element={<Terms />} />
          <Route path="/legal/privacy" element={<Privacy />} />
          <Route path="/legal/cookies" element={<Cookies />} />
          <Route path="/legal/refund" element={<Refund />} />
          <Route path="/legal/delivery" element={<Delivery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <CookieBanner />
    </div>
  )
}

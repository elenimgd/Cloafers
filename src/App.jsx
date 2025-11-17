import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./index.css";
import Footer from "./Footer";
import Header from "./Header";
import Home from "./Home";
import Shop from "./Shop";
import Shoppingcart from "./Shoppingcart";
import ProductDetails from "./ProductDetail";
import Contact from "./Contact";
import About from "./About";

export default function App() {
  const location = useLocation();
  
  // 🌙 Theme + header behavior
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // 🛒 Shared cart state
  const [cart, setCart] = useState([]);

  // ✅ Shared Add-to-Cart function (centralized here)
  const addToCart = (product, selectedSize) => {
    const existingItem = cart.find(
      (item) => item.id === product.id && item.selectedSize === selectedSize
    );

    if (existingItem) {
      // Increase quantity if product with same size exists
      setCart(
        cart.map((item) =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // Add new item to cart
      setCart([...cart, { ...product, quantity: 1, selectedSize }]);
    }
  };

  // 🧮 Total items in cart
  const itemCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

  // 📜 Scroll effect for header
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen dark:bg-stone-950 text-black dark:text-white transition-colors duration-300">
      {/* 🔝 HEADER */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        scrolled={scrolled}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        cart={cart}
        itemCount={itemCount}
      />

      {/* 🧭 ROUTES */}
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/home" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} cart={cart} setCart={setCart} />} />
        <Route path="/shopping-cart" element={<Shoppingcart cart={cart} setCart={setCart} />} />
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} cart={cart} setCart={setCart} />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />

      </Routes>

      {/* 👣 FOOTER */}
      <Footer />
    </div>
  );
}

import { useEffect, useState, useRef } from "react";
import { FaShoppingBag, FaSearch } from "react-icons/fa";
import logo from "./assets/logo.png";
import darklogo from "./assets/darklogo.png";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import products from "./Products";


function ThemeToggle({ darkMode, setDarkMode }) {
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-lg bg-transparent text-black dark:text-white transition-colors duration-300 hover:bg-white/20 dark:hover:bg-white/10 hover:scale-105 cursor-pointer"
    >
      {darkMode ? "🌙" : "☀️"}
    </button>
  );
}

export default function Header({ darkMode, setDarkMode, scrolled, isOpen, setIsOpen, cart }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);

  const isCartPage = location.pathname === "/shopping-cart";
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = () => {
  const query = searchQuery.toLowerCase().trim();
  const product = products.find(
    (p) => p.id.toString() === query || p.title.toLowerCase().includes(query)
  );

  if (!product) {
    alert("Product not found.");
    return;
  }

  navigate(`/product/${product.id}`);
  setSearchQuery("");
  setShowSearch(false);
};


  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 z-50 transition-all duration-300 ${
        scrolled ? "bg-white dark:bg-stone-950 h-16 shadow-md" : "bg-transparent h-24"
      }`}
    >
      {/* LEFT */}
      <div className="flex items-center">
        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-gray-900 dark:text-gray-400 rounded-lg focus:outline-none cursor-pointer"
          >
            <span className="sr-only">Open menu</span>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* DESKTOP NAV */}
        {!isCartPage && (
          <div className="hidden md:flex items-center gap-6 ml-4">
            <nav>
              <ul className="flex gap-10 font-medium text-gray-900 dark:text-gray-100">
                <li>
                  <NavLink
                    to="/home"
                    className={({ isActive }) =>
                      `cursor-pointer ${isActive ? "text-stone-700" : "hover:text-blue-500"}`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <Dropdown
                    title="Shop"
                    items={[
                      { label: "All Products", link: "/shop" },
                      { label: "Dresses", link: "/shop?category=dresses" },
                      { label: "Skirts", link: "/shop?category=skirts" },
                      { label: "Accessories", link: "/shop?category=accessories" },
                    ]}
                  />
                </li>
                <li>
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `cursor-pointer ${isActive ? "text-stone-700" : "hover:text-blue-500"}`
                    }
                  >
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      `cursor-pointer ${isActive ? "text-stone-700" : "hover:text-blue-500"}`
                    }
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>

      {/* CENTER LOGO */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Link to="/home">
          <img
            src={darkMode ? logo : darklogo}
            alt="Cloafers Logo"
            className="w-28 h-28 md:w-32 md:h-32 object-contain cursor-pointer"
          />
        </Link>
      </div>

      {/* RIGHT SECTION */}
<div className="flex items-center gap-4 relative">
  {/* DESKTOP SEARCH ONLY */}
  <div className="hidden md:flex items-center gap-2">
    <button onClick={() => setShowSearch(!showSearch)} className="hover:text-blue-500">
      <FaSearch className="w-5 h-5 text-gray-900 dark:text-gray-100" />
    </button>

    {showSearch && (
      <div className="relative w-42 inline-flex">
        <input
          type="text"
          placeholder="Search Products"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          autoFocus
          className="pl-7 pr-2 py-1 w-full rounded-lg bg-gray-100 dark:bg-stone-800 text-gray-900 dark:text-gray-100 text-sm outline-none transition-all"
        />
      </div>
    )}
  </div>

  {/* CART */}
  <NavLink to="/shopping-cart" className="relative">
    <FaShoppingBag className="w-5 h-5 text-gray-900 dark:text-gray-100" />
    {itemCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-[#5C3996] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
        {itemCount}
      </span>
    )}
  </NavLink>

  {/* THEME TOGGLE */}
  <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
</div>

      {/* MOBILE MENU */}
{!isCartPage && isOpen && (
  <div className="absolute top-full left-0 w-full shadow-md bg-white dark:bg-stone-950 md:hidden">
    <nav className="px-6 py-4 flex flex-col gap-4 text-gray-900 dark:text-gray-100 font-medium">
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>

      {/* MOBILE SEARCH INPUT */}
      <div className="mt-2 w-full">
        <div className="relative w-full">
          <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search Products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="pl-7 pr-2 py-2 w-full rounded-lg bg-gray-100 dark:bg-stone-800 text-gray-900 dark:text-gray-100 text-sm outline-none transition-all"
          />
        </div>
      </div>
    </nav>
  </div>
)}

    </header>
  );
}

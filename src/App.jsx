import { useState, useEffect } from 'react';
import logo from './assets/logo.png';
import darklogo from './assets/darklogo.png';
import banner from './assets/banner.jpg';
import './index.css';

export function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white transition-colors duration-300"
    >
      {darkMode ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

export default function App() {
  return (
    <>
      <header className="flex items-center justify-between p-4 shadow-md">
        <img src={darklogo} alt="Logo" className="w-24 h-24" />
        <nav>
          <ul className="flex gap-6 font-medium">
            <li>
              <a href="#" className="text-navbar-link-light dark:text-navbar-link-dark">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-navbar-link-light dark:text-navbar-link-dark">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-navbar-link-light dark:text-navbar-link-dark">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="text-navbar-link-light dark:text-navbar-link-dark">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <ThemeToggle />
      </header>

      <section className="relative w-full h-[550px]">
        <img src={banner} alt="Banner" className="w-full h-full object-cover" />
      </section>
    </>
  );
}

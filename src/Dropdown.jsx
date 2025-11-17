import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Dropdown({ title, items = [] }) {
  const [hoverButton, setHoverButton] = useState(false);
  const [hoverMenu, setHoverMenu] = useState(false);
  const isOpen = hoverButton || hoverMenu;
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="relative inline-block">
      {/* Dropdown Button */}
      <button
        onClick={() => navigate("/shop")}
        onMouseEnter={() => setHoverButton(true)}
        onMouseLeave={() => setHoverButton(false)}
        className={`
          cursor-pointer 
          text-gray-900 dark:text-gray-100 
          text-sm md:text-base
          font-medium
          hover:text-blue-500
          flex items-center gap-1
          focus:outline-none
          ${location.pathname.startsWith("/shop") ? "text-stone-700" : ""}
        `}
      >
        {title}
      </button>

      {/* Dropdown Menu */}
     {isOpen && (
  <>
    {/* Gap bridge */}
    <div
      className="absolute left-0 top-full w-screen h-32" 
      onMouseEnter={() => setHoverMenu(true)}
      onMouseLeave={() => setHoverMenu(false)}
    />

    {/* Dropdown Menu */}
    <div
      className="fixed left-0 mt-6 w-screen bg-white dark:bg-stone-900"
      onMouseEnter={() => setHoverMenu(true)}
      onMouseLeave={() => setHoverMenu(false)}
    >
      <ul className="py-3 px-4">
        {items.map((item, idx) => (
          <li key={idx}>
            <Link
              to={item.link}
              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-stone-800"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </>
)}
  </div>
  );
}

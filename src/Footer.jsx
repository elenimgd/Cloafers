import logo from './assets/logo.png'
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#bcb5a8] dark:bg-stone-950 text-white py-6">
      
      <div className="grid grid-cols-4 gap-8 max-w-4xl text-center mx-auto cursor-pointer">
      
       <div className="mb-6">
          <img src={logo} alt="Cloafers logo" className="h-28" />
        </div>
            <ul>
                <li className="text-lg">About Us</li>
                <li>Blog</li>
                <li>Our Story</li>
                <li>Our Stores</li>
                <li>Get in touch</li>
            </ul>
            <ul>
                <li className="text-lg">Our Policy</li>
                <li>Shipping</li>
                <li>Payments</li>
                <li>Returns</li>
                <li>Cookies</li>
            </ul>
            <ul >
                <li className="text-lg">Cloafers</li>
                <li>Thessalonikis 1</li>
                <li>Thessaloniki, 570 00</li>
                <li>2310 000000</li>
                <li>info@cloafers.gr</li>
            </ul>
        </div>

       <div className="flex justify-center gap-4 mt-6">
        <a href="#" className="hover:text-blue-400 transition cursor-pointer">
          <FaFacebookF size={18} />
        </a>
        <a href="#" className="hover:text-pink-400 transition cursor-pointer">
          <FaInstagram size={18} />
        </a>
      </div>
      <div className="container mx-auto text-center mt-6">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Cloafers. All rights reserved.
        </p>
      </div>
      
    </footer>
  )
}

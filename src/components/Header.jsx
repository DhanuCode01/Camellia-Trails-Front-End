
import React from 'react'
import { Link,NavLink } from 'react-router-dom'

// Import navigation icons
import { IoIosContact } from 'react-icons/io'
import { AiOutlineExclamationCircle } from 'react-icons/ai'
import { IoHomeOutline } from "react-icons/io5";
import { GiPathDistance } from 'react-icons/gi'

export default function Header() {
      // Navigation Links with Icons
  const navLinks = [
    { name: 'Home', path: '/', icon: <IoHomeOutline /> },
    { name: 'About', path: '/about', icon: <AiOutlineExclamationCircle /> },
    { name: 'Itinerary', path: '/itinerary', icon: <GiPathDistance /> },
    { name: 'Contact', path: '/contact', icon: <IoIosContact /> },
  ]

  return (
    <header className="w-full shadow-2xl bg-gradient-to-bl from-primary to-white mb-5">

      <div className="container mx-auto flex items-center justify-between px-6 py-4">

        {/* Website Logo */}
        <img
          src="/logo.png"
          alt="Camellia Trails Logo"
          className="h-16 w-auto object-contain"
        />
         {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-medium transition duration-200 ${
                  isActive
                    ? 'text-accent'
                    : 'text-secoundary hover:text-accent'
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.name}</span>
            </NavLink>
          ))}

        </nav>

        {/* Social Media Links */}
        <div className="flex items-center gap-4">

          <a href="https://wa.me/+94716056697" target="_blank" rel="noopener noreferrer">
            <img
              src="/assets/header_pictures/whatsapp.jpg"
              alt="WhatsApp"
              className="h-8 w-8 object-cover rounded-xl "
            />
          </a>

          <a href="https://web.facebook.com/search/top?q=camellia%20trails%20" target="_blank" rel="noopener noreferrer">
            <img
              src="\assets\header_pictures\facebook.jpg"
              alt="Facebook"
              className="h-8 w-8 rounded-xl object-cover"
            />
          </a>

          <a href="https://tiktok.com/@YOUR_ACCOUNT" target="_blank" rel="noopener noreferrer">
            <img
              src="/assets/header_pictures/tik_tok.jpg"
              alt="TikTok"
              className="h-8 w-8 rounded-xl object-cover"
            />
          </a>

        </div>

      </div>
    </header>
  )
}

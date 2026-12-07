
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {  IoIosContact } from 'react-icons/io'
import { IoHomeOutline } from "react-icons/io5";
import { AiOutlineExclamationCircle } from 'react-icons/ai'
import { GiPathDistance } from 'react-icons/gi'
import { FiMenu, FiX ,FiLogIn  } from 'react-icons/fi'

export default function Header() {

  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/', icon: <IoHomeOutline /> },
    { name: 'About', path: '/about', icon: <AiOutlineExclamationCircle /> },
    { name: 'Itinerary', path: '/itinerary', icon: <GiPathDistance /> },
    { name: 'Contact', path: '/contact', icon: <IoIosContact /> },
  ]

  const socialLinks = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/94716056697',
      image: '/assets/header_pictures/whatsapp.jpg',
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/search/top?q=camellia%20trails%20',
      image: '/assets/header_pictures/facebook.jpg',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/YOUR_ACCOUNT/',
      image: '/assets/header_pictures/instagram.jpg',
    },
    {
      name: 'Email',
      url: 'mailto:camelliatrails@gmail.com',
      image: '/assets/header_pictures/email.jpg',
    },
  ]

  return (
    <header className="w-full shadow-2xl bg-gradient-to-bl from-primary to-white mb-2">

      {/* Main Header */}
      <div className="container mx-auto flex items-center justify-between px-6 py-4">{/* container – Responsive content width. */}

        {/* Logo */}
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img
            src="/logo.png"
            alt="Camellia Trails Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}{/* hidden md:flex =Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-2 font-medium transition duration-200 ${
                  isActive
                    ? 'text-accent'
                    : 'text-secondary hover:text-accent'
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Desktop Social Links */}{/* hidden md:flex =Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"   /* Opens the link in a new tab */
              rel="noopener noreferrer"  /* Adds security protection for new tabs */
              aria-label={social.name}
            >
              <img
                src={social.image}
                alt={social.name}
                className="h-8 w-8 object-contain transition hover:scale-110"
              />
            </a>
          ))}
        </div>
                {/* Desktop Login Button */}
        <Link
          to="/login"
          className="hidden md:flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-white shadow-md transition duration-300 hover:bg-primary hover:scale-105"
        >
          <FiLogIn className="text-lg" />
          <span>Login</span>
        </Link>

        {/* Mobile Menu Button */}{/* md:hidden=Mobile(Hides on desktop.) */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-primary text-3xl"  /* Hides the button on desktop */
          aria-label="Open menu"
          aria-expanded={isOpen}
        >
          <FiMenu />
        </button>

      </div>

      {/* Mobile Overlay */}    {/* - Adds a semi-transparent black background to the website.   #- Appears behind the sidebar using z-40. */}{/* md:hidden=Mobile(Hides on desktop.) */} 
      <div      
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${   /* z=40 z-index controls which element appears in front of another element. */
          isOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
        }`}
      />

      {/* Mobile Sidebar */} {/* md:hidden=Mobile(Hides on desktop.) */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[85%] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${   /*z=50 z-index controls which element appears in front of another element. */
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">

          <img
            src="/logo.png"
            alt="Camellia Trails Logo"
            className="h-12 w-auto object-contain"
          />

          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl text-primary"
            aria-label="Close menu"
          >
            <FiX />
          </button>

        </div>

        {/* Mobile Navigation Links */}
        <nav className="flex flex-col gap-2 px-5 py-6">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-4 py-3 font-medium transition ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-secondary hover:bg-gray-100 hover:text-accent'
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.name}</span>
            </NavLink>
          ))}

        </nav>
                {/* Mobile Login Button */}
        <div className="px-5">

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center justify-center gap-3 rounded-lg bg-accent px-5 py-3 font-semibold text-white shadow-md transition hover:bg-primary"
          >
            <FiLogIn className="text-xl" />
            Login
          </Link>

        </div>

        {/* Sidebar Social Links */}
        <div className="mx-5 border-t pt-6">

          <p className="mb-4 text-sm font-semibold text-gray-500">
            FOLLOW US
          </p>

          <div className="flex items-center gap-5">

            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <img
                  src={social.image}
                  alt={social.name}
                  className="h-8 w-8 object-contain transition hover:scale-110"
                />
              </a>
            ))}

          </div>

        </div>

      </aside>

    </header>
  )
}

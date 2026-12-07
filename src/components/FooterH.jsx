
import React from 'react'
import { Link } from 'react-router-dom'

export default function FooterH() {

  const navigationLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Itinerary', path: '/itinerary' },
    { name: 'Contact', path: '/contact' },
  ]

  const socialLinks = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/94774751061',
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
    <footer className="bg-[#173D32] text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Information */}
          <div>
            <img
              src="/logo.png"
              alt="Camellia Trails Logo"
              className="w-36 mb-4 object-contain"
            />

            <h3 className="text-[#D6B66C] font-semibold text-lg mb-3">
              Your Journey, Our Passion.
            </h3>

            <p className="text-gray-300 text-sm leading-7">  {/* leading-7: Line spacing. */}
              Discover the beauty of Sri Lanka with unforgettable travel
              experiences, authentic culture, and personalized journeys.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-[#D6B66C]">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#D6B66C] transition duration-300"  
                  >                             {/* transition- creates a smooth animation. */}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Director Information */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-[#D6B66C]">
              Your Local Guide
            </h3>

            <div className="flex items-start gap-4"> {/* flex-Arrange children horizontally..........  items-start-Align children to the top */}
              <img
                src="/duminda.jpg"
                alt="Duminda Wickramasinghe"
                className="w-20 h-24 rounded-lg object-cover"
              />

              <div>
                <h4 className="font-semibold text-white">
                  Duminda Wickramasinghe
                </h4>

                <p className="text-[#D6B66C] text-sm mb-2">
                  Director
                </p>

                <p className="text-gray-300 text-xs leading-6">
                  With nearly 20 years of hospitality experience, I'm
                  passionate about showing you the real beauty, culture
                  and warmth of Sri Lanka.
                </p>
              </div>
            </div>

            <p className="text-sm italic text-[#D6B66C] mt-4">
              Let us create memories that last a lifetime!
              <br />
              Travel with someone who cares!
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-[#D6B66C]">
              Get in Touch
            </h3>

            <div className="space-y-5">

              {/* Email */}
              <a
                href="mailto:camelliatrails@gmail.com"
                className="flex items-center gap-3 group"
              >
                <img
                  src="/assets/header_pictures/email.jpg"
                  alt="Email"
                  className="w-9 h-9 rounded-full object-cover"
                />

                <div>
                  <p className="text-gray-400 text-xs">Email</p>
                  <p className="text-sm text-gray-200 group-hover:text-[#D6B66C] transition">
                    camelliatrails@gmail.com
                  </p>
                </div>
              </a>

              {/* WhatsApp / Phone */}
              <a
                href="https://wa.me/94774751061"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <img
                  src="/assets/header_pictures/whatsapp.jpg"
                  alt="WhatsApp"
                  className="w-9 h-9 rounded-full object-cover"
                />

                <div>
                  <p className="text-gray-400 text-xs">
                    WhatsApp / Call
                  </p>
                  <p className="text-sm text-gray-200 group-hover:text-[#D6B66C] transition">
                    +94 77 475 1061
                  </p>
                </div>
              </a>

            </div>

            {/* Social Media */}
            <div className="mt-7">
              <p className="text-sm font-semibold mb-3">
                Follow Us
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="hover:-translate-y-1 transition duration-300"
                  >
                    <img
                      src={social.image}
                      alt={social.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Camellia Trails Pvt Ltd.
            All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Explore Sri Lanka with Us.
          </p>

        </div>

      </div>

    </footer>
  )
}

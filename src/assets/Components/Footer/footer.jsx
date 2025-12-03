import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-12 mt-20">
      <div className="max-w-6xl py-10 mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Column 1: Logo + description */}
        <div>
          <p className=''>Logo</p>
          <p className="text-sm text-gray-300 mt-4">
            We help brands grow online with data-driven digital marketing, SEO, and creative design.
          </p>
        </div>

        {/* Column 2: Main menu */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Main Menu</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#seo" className="hover:text-white">SEO Optimization</a></li>
            <li><a href="#social" className="hover:text-white">Social Media</a></li>
            <li><a href="#content" className="hover:text-white">Content Marketing</a></li>
          </ul>
        </div>

        {/* Column 4: Contact info */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Contact</h4>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>
              <span className="block">Email</span>
              <a href="mailto:info@example.com" className="hover:text-white">info@example.com</a>
            </li>
            <li>
              <span className="block">Phone</span>
              <a href="tel:+1234567890" className="hover:text-white">+1 (234) 567-890</a>
            </li>
            <li>
              <span className="block">Address</span>
              <address className="not-italic">123 Marketing St, City, Country</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8 border-t border-gray-800 pt-6">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Digital Marketing — All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
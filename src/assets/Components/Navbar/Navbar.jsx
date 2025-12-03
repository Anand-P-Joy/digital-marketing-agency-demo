// ...existing code...
import React, { useState } from 'react'
import logo from './images/logo.jpg' 
const navItems = ['Home', 'About', 'Services', 'Contact Us']

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header
      role="banner"
      className="w-full bg-white text-white shadow fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center ">
             
            <p className='text-2xl text-black'>Logo</p>
            <span className="font-semibold text-lg text-white">Digital Marketing</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="font-bold	 text-black hover:text-green-400 transition-colors"
              >
                {item}
              </a>
            ))}
            <button className="ml-4  rounded-2xl bg-green-400 text-black  px-4 py-2 hover:opacity-90 hover:bg-white transition-colors hover:border-1 border-green-400">
              Get In Touch
            </button>
          </nav>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle menu"
              className="p-2 rounded-md text-black hover:bg-amber-500/80 focus:outline-none"
            >
              {!open ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-amber-500  bg-white/90 backdrop-blur-md shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="block text-black px-2 py-2 rounded hover:bg-amber-600/70"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              className="w-full mt-2 rounded-2xl bg-green-400 text-white px-4 py-2 hover:opacity-90"
              onClick={() => setOpen(false)}
            >
              Get In Touch
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
// ...existing code...
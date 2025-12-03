import React from 'react'
import logo from './images/banner.png' 

function Hero() {
  return (
    <section className="w-full bg-gradient-to-r bg-gray-300 text-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
              Stay ahead of the curve with our forward-thinking
            </h1>
            <p className="text-lg text-black leading-relaxed">
              An award-winning SEO agency with disciplines in digital marketing, design, and website development. focused on understanding you.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:bg-green-500 transition-colors">
               Schedule Call
              </button>
              <button className="border-2 border-green-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-green-400 hover:text-black transition-colors">
                Learn More
              </button>
            </div>
          </div>

          {/* Right image placeholder */}
          <div className="flex justify-center">
            <img
               src={logo}  /* replace with your hero image */
              alt="Digital Marketing Hero"
              className="w-full max-w-md h-auto drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
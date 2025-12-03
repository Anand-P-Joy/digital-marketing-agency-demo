import React from 'react'

const Services = () => {
  return (
    <section className="w-full bg-gray-50 text-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Digital Marketing & SEO Services That Grow Traffic & Increase Revenue
            </h2>
          </div>

          {/* Right section with text and button */}
          <div className="flex flex-col justify-center space-y-6">
            <p className="text-sm text-gray-700 leading-relaxed">
              We are the top digital marketing agency for branding corp. We offer a full range of services to help clients improve their search engine rankings and drive more traffic to their websites in the digital world. With years of experience and a deep understanding of the ever-evolving online landscape, we stay at the forefront of industry trends and technologies.
            </p>
            <div className="flex gap-4">
              <button className="bg-green-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-green-500 transition-colors">
                Get Started
              </button>
              <button className="border-2 border-green-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-green-400 hover:text-black transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

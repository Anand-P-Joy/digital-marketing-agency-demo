import React from 'react'

const CallAction = () => {
  return (
    <section className="w-full bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8  rounded-3xl shadow-lg">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left content */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Ready to grow your business?
            </h2>
            <p className="text-lg text-gray-300 mt-4">
              Let's work together to achieve your digital marketing goals.
            </p>
          </div>

          {/* Right button */}
          <div className="flex-shrink-0">
            <button className="bg-green-400 text-black px-8 py-4 rounded-3xl font-bold text-lg hover:bg-green-500 transition-colors shadow-lg">
              Call Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallAction
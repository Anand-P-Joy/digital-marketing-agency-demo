import React from 'react'
import count from './images/client-count.png' 
import digital from './images/Digital-marketing.jpg' 
const About = () => {
  return (
    <div>
       <section className="w-full bg-gradient-to-r bg-white text-black py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left content */}
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-3xl font-bold leading-tight">
                    Provide the best service with out of the box ideas
                  </h2>
                </div>
                {/* Right image placeholder */}
                <div className="flex justify-center">
                  <p className="text-sm text-black leading-relaxed">
                    we are a passionate team of digital marketing enthusiasts dedicated to helping businesses succeed in the digital world. With years of experience and a deep understanding of the ever-evolving online landscape, we stay at the forefront of industry trends and technologies.
                  </p>
                </div>
              </div>
            </div>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left content */}
               <div className="flex">
                <img
                   src={count}  /* replace with your hero image */
                   alt="Digital Marketing Count"
                  className="w-full max-w-md h-auto drop-shadow-lg pt-18 pr-18 pb-18 pl-0 "
                            />
                </div>
                {/* Right image placeholder */}
                <div className="flex justify-center">
                      <img
                        src={digital}  /* replace with your hero image */
                              alt="Digital Marketing Hero"
                          className="  w-full max-w-md h-auto drop-shadow-lg rounded-2xl"
                            />
                </div>
              </div>
            </div>
          </section>
     </div>
  )
}

export default About

import React from 'react'

const ServiceList = () => {
  const services = [
    {
      id: 1,
      title: 'SEO Optimization',
      description: 'Boost your search engine rankings and drive organic traffic to your website with our proven SEO strategies.'
    },
    {
      id: 2,
      title: 'Social Media Marketing',
      description: 'Engage your audience and build brand loyalty through strategic social media campaigns and content.'
    },
    {
      id: 3,
      title: 'Content Marketing',
      description: 'Create compelling content that resonates with your audience and converts leads into customers.'
    }
  ]

  return (
    <section className="w-full bg-gray-50 text-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div className="flex items-end">
                <button className="inline-flex items-center gap-2 text-green-400 font-semibold hover:text-green-500 transition-colors">
                  Learn More
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceList
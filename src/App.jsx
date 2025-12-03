// ...existing code...
import React from 'react'
import Navbar from './assets/Components/Navbar/Navbar'
import Hero from './assets/Components/Hero/Hero'
import About from './assets/Components/About/About'
import Services from './assets/Components/Services/Services'
import ServiceList from './assets/Components/Servicelist/ServicesList'
import CallAction from './assets/Components/Callaction/CallAction'
import Footer from './assets/Components/Footer/footer'

const App = () => {
  return (
    <div className="pt-16"> {/* add top padding for the fixed header */}
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <ServiceList/>
      <CallAction/>
      <Footer/>
    </div>
    
  )
}

export default App
// ...existing code...
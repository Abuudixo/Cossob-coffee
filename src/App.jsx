import React from 'react'
import { Hero } from './Components/Hero'
import { About } from './Components/About'
import { Menu } from './Components/Menu'
import { WhyChooseUs } from './Components/WhyChooseUs'
import { Gallery } from './Components/Gallery'
import { Contact } from './Components/Contacts'
import { Footer } from './Components/Footer'
import { Navbar } from './Components/Nav'

const App = () => {
  return (
        <div className="min-h-screen bg-ossob-cream">
      <Navbar />
      <main>
        <Hero/>
        <About />
        <Menu />
        <WhyChooseUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

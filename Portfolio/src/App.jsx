import React from 'react'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import Skill from './components/Skill'
import Projects from './components/Projects'



function App() {
  return (
    <div className="bg-black w-full overflow-x-hidden">
      {/* no fixed height or transforms here */}
      <Nav />
      <HeroSection />
      <Skill />
      <Projects />
    </div>

  )
}

export default App

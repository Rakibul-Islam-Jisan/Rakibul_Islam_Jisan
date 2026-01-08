import React from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/layout/Hero'
import About from './components/layout/About'
import Work from './components/layout/Work'

const App = () => {
  return (
    <div className='min-h-screen overflow-x-hidden'>
      <Navbar/>
      <Hero/>
      <About/>
      {/* <Work/> */}
    </div>
  )
}

export default App

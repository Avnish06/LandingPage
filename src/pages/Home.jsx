import React from 'react'
import Container from './Container'
import Navbar from './Navbar'
import Hero from './Hero'


function Home() {
  return (
    <div className='Layout'>
      <div className="layout-lines-container">
         <div className="left-line" />
      <div className="right-line" />

      </div>
    <Container>
      <Navbar />
      <Hero />
    </Container>
    <div className='hero-img-container'>
      <div className='horizontal-line' />
     <img src='../hero-ui-v5.webp' className='hero-img' /> 
     </div>
    </div>
  )
}

export default Home

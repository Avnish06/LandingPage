import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import Container from './Container';


function Hero() {
  return (
    <Container>
    <div className='hero-root'>
    <div className='badge'>
    <p className='badges'> What are form  1099  filing requirements? </p>
     <svg width="16" height="16" fill="none">
        <path stroke="#1E1F25" stroke-linecap="round"
         stroke-linejoin="round" stroke-opacity=".5" 
         stroke-width="1.25" d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5">
        </path></svg>

    </div>
    <h1 className='hero-title'>Magically simplify<br /> accounting and taxes</h1>
    <p className='hero-subtitle'>
       Automated bookkeeping, effortless tax filing, real‑time insights.<br />
      
    </p>

    <div className='hero-cta'>
   <button className='btn'>Start free trial</button>
    <button className='btn-2'>Pricing<span><FaArrowRight /></span></button>


    </div>
    </div>
</Container>
  )
}

export default Hero

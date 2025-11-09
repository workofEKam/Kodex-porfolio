import React from 'react'
import { LayoutTextFlip } from './LayoutTextFlip'

function HeroSection() {
  return (
    <div className='flex items-center justify-center text-center px-4 h-screen w-full '>
      <div className='flex flex-col items-center gap-8'>
        <h1 className='text-[120px] text-transparent bg-clip-text bg-linear-to-r from-[#4d4b4b] via-[#fcfcfc] to-[#6b696c] leading-tight mb-8 mt-8'>
          Learning, Building, And<br /> Growing
        </h1>
            <LayoutTextFlip />
        </div>
       
    </div>
  )
}

export default HeroSection

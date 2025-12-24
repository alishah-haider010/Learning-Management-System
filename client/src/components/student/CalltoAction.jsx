import React from 'react'
import assets from '../../assets/assets'

const CalltoAction = () => {
  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px:8 md:px-0'>
      {/* Main Heading */}
      <h1 className='text-xl md:text-4xl text-gray-800 font-semibold'>
        Learn anything, anytime, anywhere.
      </h1>

      {/* Description */}
      <p className='text-gray-500 sm:text-sm'>
        A modern learning experience built for today's learners. Discover curated 
        courses, expert mentors, <br/> and flexible learning tools—accessible anytime, anywhere.
      </p>

      {/* Action Buttons */}
      <div className='flex items-center font-medium gap-6 mt-4'> 
        {/* Primary Button */}
        <button className='px-10 py-3 rounded-md text-white bg-blue-600'>
          Get Started
        </button>

        {/* Secondary Button with Icon */}
        <button className='flex items-center gap-2'>
          Learn more 
          <img src={assets.arrow_icon} alt="arrow_icon" />
        </button>
      </div>
    </div>
  )
}

export default CalltoAction


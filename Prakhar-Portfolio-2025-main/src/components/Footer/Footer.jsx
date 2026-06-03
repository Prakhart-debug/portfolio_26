import React from 'react'
import { Link } from 'react-router-dom'
const scytheLeft = '/scythe left.svg'
const scytheRight = '/scythe right.svg'

const Footer = () => {
  return (
    <div className="relative flex justify-center border-t border-bordermain py-6">
      {/* Center content (unchanged) */}
      <div className="flex w-full flex-row items-center justify-evenly md:w-1/4">
        <img src={scytheLeft} alt="" className="w-10 md:w-20" />
        <p className="text-center font-paragraph font-light text-skin-base">
          Crafted with love and ☕ by Prakhar Tripathi!
        </p>
        <img src={scytheRight} alt="" className="w-10 md:w-20" />
      </div>

      {/* Attribution button floated to the right */}
      <Link
        to="/icons"
        className="absolute bottom-4 right-4 rounded-md border border-skin-base px-2 py-1 text-xs transition hover:bg-skin-base hover:text-skin-inverted"
      >
        Icons
      </Link>
    </div>
  )
}

export default Footer

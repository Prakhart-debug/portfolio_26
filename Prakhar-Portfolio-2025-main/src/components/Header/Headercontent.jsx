import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
const scythe = '/ghilbi.png'

const Headercontent = () => {
  const interests = [
    'a ML Engineer',
    'a Data Scientist',
    'a Metal Head',
    'a Video Editor',
    'an Engineering Enthusiast',
    'a Guitarist',
  ]
  const [currentInterest, setCurrentInterest] = useState(interests[0])
  const indexRef = useRef(0)

  useEffect(() => {
    const intervalID = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % interests.length
      setCurrentInterest(interests[indexRef.current])
    }, 3000)
    return () => clearInterval(intervalID)
  }, [interests])

  return (
    <div className="w-full overflow-x-hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-start px-4 tracking-wider md:px-8">
        <div className="flex w-full flex-col items-start justify-between gap-10 py-16 text-skin-base md:flex-row md:items-center md:py-24">

          {/* LEFT SIDE (Text Section) */}
          <div className="flex flex-col items-start justify-start md:w-1/2">
            <h1 className="my-8 text-left text-6xl font-namefont text-skin-accent sm:text-8xl lg:text-10xl">
              Prakhar
              <br />&nbsp;&nbsp;&nbsp;Tripathi
            </h1>
            <div className="flex flex-col items-start justify-start pl-6 text-left font-paragraph text-lg tracking-wide text-skin-base sm:pl-12 sm:text-2xl lg:text-3xl">
              <p className="w-full">I'm a Front End Developer</p>
              <div className="flex w-full flex-col justify-start overflow-hidden text-left">
                <div className="flex items-center justify-start">
                  <p className="mr-2">and </p>
                  <div className="text-left md:w-2/3">
                    <motion.div
                      className="text-skin-accent"
                      key={currentInterest}
                      initial={{ opacity: 0, y: '100%' }}
                      animate={{ opacity: 1, y: '0%' }}
                      exit={{ opacity: 0, y: '100%' }}
                      transition={{ duration: 2 }}
                    >
                      {currentInterest}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Image Section) */}
          <div className="mt-4 flex items-center justify-center md:mt-0 md:w-1/2 md:justify-end">
            <img
              src={scythe}
              alt="Ghibli Art"
              className="w-4/5 max-w-xs rounded-2xl border border-themeborder object-contain shadow-md shadow-black/20 sm:w-2/3 sm:max-w-md md:mr-8 md:w-1/2 md:max-w-full"
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Headercontent

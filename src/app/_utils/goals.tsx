import AnimatedNumber from '@/components/animated-number'
import React from 'react'

const Goals = () => {
  return (
    <div className="bg-black text-background rounded-[30px] mx-3 md:mx-0 py-10 px-10 font-gothic">
        <div className="grid grid-cols-2 gap-5 xl:flex items-start justify-start xl:justify-between flex-wrap xl:gap-0">
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={2} />+</h2>
            <p>Years of Experience</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={200} />+</h2>
            <p>happy clients last year</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={1} end={200} />+</h2>
            <p>homes cleaned last year</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={95} />%</h2>
            <p>of our client hire us again</p>
          </div>
        </div>
      </div>
  )
}

export default Goals
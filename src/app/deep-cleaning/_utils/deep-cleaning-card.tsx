'use client';

import Image from 'next/image'
import React from 'react'
import {motion} from 'framer-motion'
import { Button } from '@/components/ui/button'
import ServiceDescription from '@/components/service-description';

const DeepCleaningCard = () => {

  const details: {heading: string, desc: React.ReactNode, icon: 'shield' | 'star-2' | 'home'}[] = [
    {
      heading:'Turtle-Clean Surface Dusting',
      desc: <p className='text-lg'>Thorough dusting of furniture, shelves, décor, and every surface that needs a gentle <span className='lg:block'>but effective refresh.</span></p>,
      icon: 'home',
    },
    {
      heading:'Kitchen & Bathroom Shine',
      desc: <p className='text-lg'>A hygienic wipe-down of countertops, sinks, tiles, and appliance exteriors - leaving <span className='lg:block'>your essential spaces spotless and sanitized.</span></p>,
      icon: 'shield',
    },
    {
      heading: "Floors Vacuum & Glow Mop",
      desc: <p className='text-lg'>Deep vacuuming of carpets and a sparkling mop finish on all hard floors throughout <span className='lg:block'>your home.</span></p>,
      icon: 'star-2',
    }

  ]
  
  return (
    <div className='flex flex-col lg:flex-row container px-3 gap-10 m-auto my-20'>
        <motion.div
          ref={null}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col w-full xl:w-3/12 items-start bg-linear-to-l from-background via-background/80 to-transparent rounded-[20px] p-6 xl:p-5 gap-6 xl:gap-10 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <Image
            src="/images/images-4x/card-3.webp"
            alt="card-3"
            height={200}
            width={200}
            className="object-contain w-full"
          />
          <h3 className="font-objectivity text-xl lg:text-2xl">
            Deep <span className="inline xl:block">Cleaning</span>
          </h3>
        </motion.div>
        <motion.div
          ref={null}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          >
          <ServiceDescription details={details}/>
        </motion.div>
    </div>
  )
}

export default DeepCleaningCard
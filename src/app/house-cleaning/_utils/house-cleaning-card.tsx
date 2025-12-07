'use client';

import Image from 'next/image'
import React from 'react'
import {motion} from 'framer-motion'
import { Button } from '@/components/ui/button'
import ServiceDescription from '@/components/service-description';

const HouseCleaningCard = () => {

  const details: {heading: string, desc: React.ReactNode, icon: 'shield' | 'star-2' | 'home'}[] = [
    {
      heading:'Complete Room Refresh',
      desc: <p className='text-lg'>Every space gets the Tidy Turtle touch - thoroughly cleaned bedrooms, living areas, <span className='lg:block'>and all common zones for a spotless, welcoming home</span></p>,
      icon: 'home',
    },
    {
      heading:'Eco-Safe Sanitization',
      desc: <p className='text-lg'>Deep sanitization of all high-touch surfaces using gentle, eco-friendly products that <span className="lg:block">are tough on germs and safe for your family.</span></p>,
      icon: 'shield',
    },
    {
      heading: "Premium Care Service",
      desc: <p className='text-lg'>Top-tier cleaning with professional equipment and skilled Tidy Turtle specialists <span className='lg:block'>dedicated to delivering an exceptional shine every time.</span></p>,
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
            src="/images/images-4x/card-1.webp"
            alt="card-3"
            height={200}
            width={200}
            className="object-contain w-full"
          />
          <h3 className="font-objectivity text-xl lg:text-2xl">
            House <span className="inline xl:block">Cleaning</span>
          </h3>
        </motion.div>
        <motion.div
          ref={null}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className='h-full'
          >
          <ServiceDescription details={details}/>
        </motion.div>
    </div>
  )
}

export default HouseCleaningCard
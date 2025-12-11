'use client';

import Image from 'next/image'
import React from 'react'
import {motion} from 'framer-motion'
import ServiceDescription from '@/components/service-description';

const OfficeCleaningCard = () => {

  const details: {heading: string, desc: React.ReactNode, icon: 'shield' | 'star-2' | 'home'}[] = [
    {
      heading:'Office Cleaning Solutions',
      desc: <p className='text-lg'>Daily, weekly, or monthly cleaning services designed to keep your workplace <span className="lg:block">organized, polished, and professional.</span></p>,
      icon: 'home',
    },
    {
      heading:'Workplace Sanitization',
      desc: <p className='text-lg'>Comprehensive sanitization of high-touch points, shared areas, and employee <span className='lg:block'>zone to maintain a healthy office environment.</span></p>,
      icon: 'shield',
    },
    {
      heading: "Flexible, Zero-Disruption Scheduling",
      desc: <p className='text-lg'>After-hours or custom-timed cleaning slots to ensure your business runs <span className='lg:block'>smoothly without interruptions.</span></p>,
      icon: 'star-2',
    }

  ]
  
  return (
    <div className='flex justify-between flex-col-reverse lg:flex-row container px-3 gap-10 m-auto my-20'>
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
        <motion.div
          ref={null}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col w-full xl:w-3/12 items-start bg-linear-to-r from-background via-background/80 to-transparent rounded-[30px] p-6 xl:p-5 gap-6 xl:gap-10 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300 self-end-safe">
          <Image
            src="/images/images-4x/card-2.webp"
            alt="card-3"
            width={1920}
            height={1080}
            quality={100}
            className="object-contain w-full"
          />
          <h3 className="font-objectivity text-xl lg:text-2xl">
            Office <span className="inline xl:block">Cleaning</span>
          </h3>
        </motion.div>
    </div>
  )
}

export default OfficeCleaningCard;
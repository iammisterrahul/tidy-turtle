'use client';

import {motion} from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const OurStory = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: false });
  return (
    <motion.div
     initial={{ opacity: 0, y: +50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: +50 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        ref={ref} 
    className='flex flex-col gap-5 items-start justify-center container px-3 md:px-0 m-auto my-10'>
        <h3 className='font-gothic text-background font-normal text-3xl xl:text-4xl mb-6 md:px-0'>
            Our Story
        </h3>
        <p className='font-objectivity text-md md:text-lg'>
            The Tidy Turtle was built with a clear vision: combine high-quality cleaning with a model that enriches communities and scales sustainably. From our very first launch, we&apos;ve focused on excellence, accountability, and growth — expanding across India as a team committed to making every city cleaner and better.
        </p>
    </motion.div>
  )
}

export default OurStory
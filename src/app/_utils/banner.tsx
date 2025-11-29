'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const Banner = () => {
  return (
    <div className='flex flex-row h-full items-center justify-between container m-auto relative'>
        <div className='my-4 flex flex-col gap-6'>
            <h3 className='font-[objectivity] font-bold text-4xl'>Reliable <span className='italic font-[times]'>Cleaning</span> Service</h3>
            <h2 className='font-[gothic] font-normal text-5xl leading-tight'>Let us take<br/>care of the<br/><span className='text-5xl font-bold text-background [-webkit-text-stroke-width:0.5px] [-webkit-text-stroke-color:black]'>mess.</span></h2>
            <Button variant='default' className='rounded-full group bg-white text-foreground font-light text-2xl w-fit px-5 flex items-center gap-3 hover:bg-foreground hover:text-background transition-colors h-auto'>
                Get free quote
                <Image src='/images/svg/arrow.svg' alt='arrow right' width={20} height={20} className='object-contain size-10 group-hover:translate-x-1 transition-transform' />
            </Button>
        </div>
        <div className='flex h-full relative'>
            <Image src='/images/images-4x/hero-1.webp' className='flex self-end w-full h-full object-contain' alt="Hero Image" width={500} height={300} />
            <div className='absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent'></div>
        </div>
        <div className='absolute bottom-0 w-full flex items-center justify-center'>
            <div className='w-fit flex items-center justify-center gap-2 bg-white px-4 pt-1 rounded-tr-3xl rounded-tl-3xl'>
                <Image src='/images/svg/google.svg' alt='google review' width={50} height={50} className='object-contain size-10' />
                <div className='flex flex-col'>
                    <span className='font-bold text-xl text-foreground'>4.8</span>
                    <span className='text-sm text-foreground/70 pb-1'>80 google reviews</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner
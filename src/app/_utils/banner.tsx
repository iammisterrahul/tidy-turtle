'use client'

import { Button } from '@/components/ui/button'
import Carousel from '@/components/ui/carousel'
import Image from 'next/image'
import React from 'react'

const Banner = () => {
  return (
    <div className='flex flex-col-reverse xl:flex-row h-full items-center justify-between container m-auto relative'>
        <div className='my-4 flex flex-col gap-2 mx-2 md:mx-0 xl:gap-6 py-20 xl:py-0'>
            <h3 className='font-[objectivity] font-bold text-3xl xl:text-4xl'>Reliable <span className='italic font-[times]'>Cleaning</span> Service</h3>
            <h2 className='block md:hidden font-[gothic] font-normal text-4xl xl:text-5xl leading-tight'>Let us take care of the <span className='text-4xl xl:text-5xl font-bold text-background [-webkit-text-stroke-width:0.5px] [-webkit-text-stroke-color:black]'>mess.</span></h2>
            <h2 className='hidden md:block font-[gothic] font-normal text-4xl xl:text-5xl leading-tight'>Let us take <br/>care of the <br/><span className='text-4xl xl:text-5xl font-bold text-background [-webkit-text-stroke-width:0.5px] [-webkit-text-stroke-color:black]'>mess.</span></h2>
            <Button variant='default' className='rounded-full group bg-white text-foreground font-light text-2xl w-fit px-5 flex items-center gap-3 hover:bg-foreground hover:text-background transition-colors h-auto'>
                Get free quote
                <Image src='/images/svg/arrow.svg' alt='arrow right' width={20} height={20} className='object-contain size-10 group-hover:translate-x-1 transition-transform' />
            </Button>
        </div>
        <div className='flex h-full relative xl:ml-30'>
            <Image src='/images/images-4x/hero-1.webp' className='flex self-end w-full h-full object-contain' alt="Hero Image" width={500} height={300} />
            {/* <Carousel images={[{src: '/images/images-4x/hero-1.webp'}, {src: '/images/images-4x/hero-2.webp'}]} showControls={false} /> */}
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
        <div>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
            <Image src='/images/svg/whatsapp.svg' alt='whatsapp' width={150} height={150} className='object-contain size-10 right-2 xl:size-20 absolute top-10 xl:right-0' />
            </a>
        </div>
    </div>
  )
}

export default Banner
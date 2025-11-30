import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react'

const HomeForm = () => {
  return (
    <div className='flex flex-col-reverse xl:flex-row h-full items-center justify-between container m-auto my-10 relative'>
        <div className='flex flex-col-reverse xl:grid xl:grid-cols-2 gap-5 w-full'>
          <div className='bg-background xl:bg-transparent pb-10 rounded-[20px] xl:rounded-none xl:pb-0 xl:bg-[url(/images/images-4x/form-wrapper.webp)] px-3 w-full bg-cover xl:pt-30 xl:px-24'>
            <p className='font-[objectivity] pt-10 xl:pt-0'>
              GET YOUR FREE ESTIMATE
            </p>
            <h3 className='text-4xl pt-4'>
              Get a Quote
            </h3>
            <form className='grid grid-cols-1 xl:grid-cols-2 gap-2 font-[objectivity] mt-5'>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='name'>
                  Your name
                </label>
                <input type="text" id='name' className='rounded-xl bg-white w-11/12 h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='email'>
                  Email
                </label>
                <input type="text" id='email' className='rounded-xl bg-white w-11/12 h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='phone'>
                  Phone
                </label>
                <input type="text" id='phone' className='rounded-xl bg-white w-11/12 h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='squareFootage'>
                  Total square footage
                </label>
                <input type="text" id='squareFootage' className='rounded-xl bg-white w-11/12 h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:col-span-2 xl:gap-0'>
                <label htmlFor='service'>
                  Choose a service
                </label>
                <input type="text" id='service' className='rounded-xl bg-white w-11/12 h-10 mt-2 mb-4 p-2' />
              </div>
              <p className='w-full text-xs xl:col-span-2'>
                By submitting this form, you agree to the processing of your personal data in accordance with the General Data Protection Regulation and our Privacy Policy.
              </p>
              <Button className='rounded-full bg-black text-white w-48 h-14 mt-2 flex flex-row justify-between items-center text-sm group cursor-pointer'>
                Get free quote
                <Image src="/images/svg/arrow-2.svg" alt="arrow right" width={16} height={16} className="ml-2 size-10 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
          <div className='flex flex-col items-start gap-5 px-3 w-full'>
            <Image src="/images/images-4x/card-5.webp" alt="card 5" width={600} height={800} className='object-contain w-full h-full' />
            <div className='bg-black text-white font-[objectivity] p-6 rounded-[20px] w-full'>
              <p className='font-[objectivity] text-2xl'>
                100% Satisfaction Guarantee
              </p>
              <div className='flex flex-row items-center justify-between mt-10'>
                <p className='text-xs xl:text-sm'>
                  Your satisfaction is our priority! We proudly offer a 100% Happiness Guarantee on all our cleanings.
                </p>
                <Image src="/images/svg/star.svg" alt="guarantee seal" width={100} height={100} className='object-contain size-10 mr-4' />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default HomeForm;
import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

const FormContainer = () => {
  return (
    <div className='bg-background h-full xl:bg-transparent pb-10 rounded-[20px] xl:rounded-none xl:pb-0 xl:h-[650px] xl:bg-[url(/images/images-4x/form-wrap.png)] bg-contain bg-center bg-no-repeat px-3 w-full xl:px-10 xl:py-10'>
            <p className='font-[objectivity] text-xs pt-10'>
              GET YOUR FREE ESTIMATE
            </p>
            <h3 className='text-4xl pt-4'>
              Get a Quote
            </h3>
            <form className='grid grid-cols-1 xl:grid-cols-2 gap-2 font-[objectivity] my-5'>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='name'>
                  Your name
                </label>
                <input type="text" id='name' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='email'>
                  Email
                </label>
                <input type="text" id='email' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='phone'>
                  Phone
                </label>
                <input type="text" id='phone' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:gap-0'>
                <label htmlFor='squareFootage'>
                  Total square footage
                </label>
                <input type="text" id='squareFootage' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' />
              </div>
              <div className='flex flex-col gap-1 xl:col-span-2 xl:gap-0'>
                <label htmlFor='service'>
                  Choose a service
                </label>
                <input type="text" id='service' className='rounded-xl bg-white w-full h-10 mt-2 mb-4 p-2' />
              </div>
              <p className='w-full text-xs xl:col-span-2'>
                By submitting this form, you agree to the processing of your personal data in accordance with the General Data Protection Regulation and our Privacy Policy.
              </p>
              <Button variant={'default'} type='button' className='rounded-full bg-black text-white w-48 h-14 mt-2 flex flex-row justify-between items-center text-sm group cursor-pointer'>
                Get free quote
                <Image src="/images/svg/arrow-2.svg" alt="arrow right" width={16} height={16} className="ml-2 size-10 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
  )
}

export default FormContainer
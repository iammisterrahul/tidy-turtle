import Image from 'next/image';
import React from 'react'

const ServiceDescription = ({details}: {details: {heading: string, desc: React.ReactNode, icon: 'shield' | 'star-2' | 'home'}[]}) => {
  
    const iconMap: {[key: string]: React.ReactNode} = {
      'shield': (
        <Image src='/images/svg/shield.svg' alt='shield' width={24} height={24} className='object-contain size-4 lg:size-7'/>
      ),
      'star-2': (
        <Image src='/images/svg/star-2.svg' alt='star-2' width={24} height={24} className='object-contain size-4 lg:size-7'/>
      ),
      'home': (
        <Image src='/images/svg/house-2.svg' alt='home' width={24} height={24} className='object-contain size-4 lg:size-7'/>
      ),
    };
  
    return (
    <div className='flex flex-col gap-10 justify-between items-start'>
        {details.map((item, index) => (
          <div className='flex flex-col gap-2' key={index}>
            <div className='flex flex-row items-center gap-2'>
                {iconMap[item.icon]}
                <h4 className='text-lg lg:text-2xl font-gothic font-normal'>{item.heading}</h4>
            </div>
            {item.desc}
          </div>
        ))}
    </div>
  )
}

export default ServiceDescription
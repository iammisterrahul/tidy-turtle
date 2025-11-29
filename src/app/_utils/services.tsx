import Image from 'next/image'
import React from 'react'

const Services = () => {
	const servicesContent = [
		{
			title: "Home Cleaning",
			description: "Comprehensive cleaning services for your home, including dusting, vacuuming, mopping, and bathroom sanitization."
		},
		{
			title: "Workplace Cleaning",
			description: "Professional office cleaning services to maintain a clean and healthy work environment, including desk cleaning, floor care, and restroom sanitation."
		},
		{
			title: "Shop Cleaning",
			description: "Specialized cleaning services for retail spaces, ensuring a welcoming atmosphere for customers with floor care, window cleaning, and shelf dusting."
		}
	]
  return (
    <div className='container m-auto py-20 grid grid-cols-3 gap-5'>
			{
				servicesContent.map((service, index) => (
					<div key={index} className='flex flex-col border w-full rounded-xl p-6 gap-4 shadow-xl hover:shadow-lg transition-shadow hover:scale-[1.02] duration-300'>
						<div className='flex justify-end'>
							<Image src='/images/svg/star.svg' alt='checkmark' width={30} height={30} className='object-contain size-10 mb-2' />
						</div>
						<h2 className='font-[objectivity] font-normal text-2xl mb-4'>{service.title}</h2>
						<p className='font-[objectivity] text-xs text-foreground/80'>{service.description}</p>
					</div>
				))
			}
		</div>
  )
}

export default Services
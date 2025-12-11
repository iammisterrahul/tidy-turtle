"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Services = () => {
  const servicesContent = [
    {
      title: "Home Cleaning",
      description:
        "Comprehensive cleaning services for your home, including dusting, vacuuming, mopping, and bathroom sanitization.",
    },
    {
      title: "Workplace Cleaning",
      description:
        "Professional office cleaning services to maintain a clean and healthy work environment, including desk cleaning, floor care, and restroom sanitation.",
    },
    {
      title: "Shop Cleaning",
      description:
        "Specialized cleaning services for retail spaces, ensuring a welcoming atmosphere for customers with floor care, window cleaning, and shelf dusting.",
    },
  ];
  return (
    <div className="container m-auto py-6 xl:py-20 grid grid-cols-1 mx-auto md:grid-cols-3 lg:grid-cols-3 gap-5">
      {servicesContent.map((service, index) => (
        <motion.div
          key={index}
          ref={null}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col w-11/12 mx-auto md:w-full rounded-[30px] group p-6 gap-2 shadow-lg hover:shadow-2xl hover:bg-linear-to-r hover:from-background hover:via-background/20 hover:to-transparent hover:scale-[1.02] transition-all duration-500"
        >
          <div className="flex justify-end">
            <Image
              src="/images/svg/star.svg"
              alt="checkmark"
              width={1920}
              height={1080}
              quality={100}
              className="object-contain size-10 mb-2"
            />
          </div>
          <h2 className="font-objectivity font-normal text-lg md:text-2xl ml-4">
            {service.title}
          </h2>
          <p className="font-objectivity text-xs text-foreground/80">
            {service.description}
          </p>
          <div className="flex justify-end">
            <Image
              src="/images/svg/arrow.svg"
              alt="arrow"
              width={1920}
              height={1080}
              quality={100}
              className="object-contain size-10 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Services;

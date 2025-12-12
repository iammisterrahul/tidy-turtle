"use client";

import FormContainer from "@/components/form-container";
import Image from "next/image";
import { motion } from "framer-motion";

const HomeForm = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="flex flex-col-reverse xl:flex-row h-full items-center justify-between container m-auto my-10 relative"
    >
      <div className="flex flex-col-reverse xl:grid xl:grid-cols-2 gap-5 xl:gap-3 w-full">
        <FormContainer />
        <div className="flex flex-col items-start gap-5 px-3 w-full">
          <Image
            src="/images/images-4x/card-5.webp"
            alt="card 5"
            width={1920}
            height={1080}
            quality={100}
            className="object-contain w-full h-full"
          />
          <div className="bg-black text-white font-objectivity p-6 xl:h-full rounded-[30px] w-full">
            <p className="font-objectivity text-2xl">
              100% Satisfaction Guarantee
            </p>
            <div className="flex flex-row items-center justify-between mt-10">
              <p className="text-xs xl:text-sm">
                Your satisfaction is our priority! We proudly offer a 100%
                Happiness Guarantee on all our cleanings.
              </p>
              <Image
                src="/images/svg/star.svg"
                alt="guarantee seal"
                width={100}
                height={100}
                quality={100}
                className="object-contain size-10 mr-4"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HomeForm;

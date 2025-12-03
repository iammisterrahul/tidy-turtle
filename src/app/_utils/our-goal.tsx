"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";

const OurGoal = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
      className="grid grid-cols-1 xl:grid-cols-2 my-20 px-3 mx-auto container gap-5 font-[objectivity]"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-row items-center justify-between">
          <h3 className="text-2xl xl:text-3xl pt-10">
            Our Goal is to WOW{" "}
            <span className="block">You With Every Clean</span>
          </h3>
          <Image
            src="/images/svg/star.svg"
            alt="star"
            width={30}
            height={30}
            className="justify-self-start self-start"
          />
        </div>
        <Button className="rounded-full bg-black text-white w-48 h-14 mt-2 flex flex-row justify-between items-center text-sm group cursor-pointer">
          Get free quote
          <Image
            src="/images/svg/arrow-2.svg"
            alt="arrow right"
            width={16}
            height={16}
            className="ml-2 size-10 group-hover:translate-x-1 transition-transform"
          />
        </Button>
      </div>
      <Image
        src="/images/svg/logo.svg"
        alt="logo"
        width={400}
        height={400}
        className="hidden xl:block object-contain size-30 self-center justify-self-end"
      />
    </motion.div>
  );
};

export default OurGoal;

"use client";

import ServiceListCard from "@/app/_utils/service-list-card";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AboutContent = ({ from = "home" }: { from: "home" | "about" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  return (
    <motion.div
      initial={{ opacity: 0, y: +50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: +50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      ref={ref}
      className="flex flex-col gap-10 px-3 self-center md:gap-20 lg:gap-0 lg:flex-row lg:items-start justify-between container m-auto my-20"
    >
      <div className="">
        <h3 className="font-gothic text-background font-normal text-3xl xl:text-4xl mb-6 md:px-0">
          About The Tidy Turtle
        </h3>
        <ServiceListCard from={from} />
      </div>
      <div className="lg:self-end lg:aspect-square">
        <Image
          src="/images/images-4x/card-6.webp"
          alt="about us image"
          width={1920}
          height={1080}
          quality={100}
          className="object-contain max-h-[700px] w-full xl:rounded-l-[30px]"
        />
      </div>
    </motion.div>
  );
};

export default AboutContent;

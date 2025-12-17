"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ServiceListCard from "./service-list-card";
import Goals from "./goals";

const WhoWeAre = () => {
  const ref = useRef(null);
  const ref2 = useRef(null);
  const inView = useInView(ref, { once: false });
  const inView2 = useInView(ref2, { once: false });

  return (
    <div className="container m-auto my-10 flex flex-col gap-6 xl:gap-8">
      <motion.div
        ref={ref}
        initial={{ width: 0 }}
        animate={inView ? { width: "10%" } : { width: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-2 bg-black"
      />
      <motion.div
        initial={{ opacity: 0, y: +50 }}
        animate={inView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: +50 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        ref={ref2}
        className="flex flex-col gap-10 lg:grid lg:grid-cols-2 mx-3 md:mx-0 my-2 lg:gap-7 2xl:gap-10"
      >
        <div className="flex flex-col gap-10">
          <h3 className="font-gothic font-normal text-background text-3xl xl:text-4xl">
            WHO WE ARE
          </h3>
          <p className="font-gothic font-light text-4xl xl:text-6xl">
            Delivers domestic commercial, and deep cleaning services
          </p>
          <div>
            <Button
              variant="default"
              className="rounded-full group bg-background text-foreground font-light text-md xl:text-md w-fit px-5 flex items-center gap-3 hover:bg-foreground hover:text-background transition-colors h-auto"
            >
              Get free quote
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={1920}
                height={1080}
                className="object-contain size-10 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </div>
        </div>
        <ServiceListCard from={'home'} />
        <div className="relative flex flex-col-reverse bg-background rounded-[30px]">
          <Image
            src="/images/images-4x/hero-3.webp"
            alt="who we are image"
            width={1920}
            height={1080}
            className="object-cover h-fit w-full"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent rounded-3xl"></div>
        </div>
        <div className="flex flex-col-reverse lg:grid lg:grid-rows-2 gap-5 lg:gap-2">
          <Image
            src="/images/images-4x/hero-4.png"
            alt="who we are image"
            width={1920}
            height={1080}
            className="w-full h-[300px] 2xl:h-[350px] object-cover object-bottom rounded-3xl"
          />
          <div className="bg-black rounded-[30px] p-6 flex flex-col gap-5 xl:justify-between">
            <div className="flex flex-row justify-between items-center">
              <h1 className="text-white font-gothic font-light text-2xl">
                Verified Review
              </h1>
              <Image
                src="/images/svg/verified.svg"
                alt="star"
                width={1920}
                height={1080}
                unoptimized
                className="object-contain size-10 m-2"
              />
            </div>
            <div className="text-4xl xl:text-6xl xl:pt-6 font-gothic text-white">
              100 +
              <p className="text-xs pt-5">
                Reviews from busy home and businesses
              </p>
              <div className="flex flex-row gap-4 pt-5">
                <div className="h-0.5 w-10 bg-white"></div>
                <div className="h-0.5 w-10 bg-background"></div>
                <div className="h-0.5 w-10 bg-white"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      <Goals />
    </div>
  );
};

export default WhoWeAre;

"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedNumber from "@/components/animated-number";

const WhoWeAre = () => {
  const ref = useRef(null);
  const ref2 = useRef(null);
  const inView = useInView(ref, { once: false });
  const inView2 = useInView(ref2, { once: false });
  const group1 = [
    "Clean Homes, Happy Hearts",
    "Book manage & pay online",
    "cleanliness Standards",
  ];

  const group2 = [
    "Chemicals free",
    "Eco-Friendly Cleaning",
    "Office and Workplace Cleaning",
  ];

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
        className="flex flex-col gap-10 xl:grid xl:grid-cols-2 mx-3 md:mx-0 my-2 xl:gap-7 2xl:gap-10"
      >
        <div className="flex flex-col gap-10">
          <h3 className="font-[gothic] font-normal text-background text-3xl xl:text-4xl">
            WHO WE ARE
          </h3>
          <p className="font-[gothic] font-light text-4xl xl:text-6xl">
            Delivers domestic commercial, and deep cleaning services
          </p>
          <div>
            <Button
              variant="default"
              className="rounded-full group bg-background text-foreground font-light text-xl xl:text-2xl w-fit px-5 flex items-center gap-3 hover:bg-foreground hover:text-background transition-colors h-auto"
            >
              Get free quote
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={20}
                height={20}
                className="object-contain size-10 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-10 xl:gap-14">
          <p className="font-[objectivity]">
            Slow and steady wins the race for clean. We provide meticulous,{" "}
            <br />
            dependable, and stress-free cleaning and housekeeping services.
          </p>
          <p className="font-[objectivity]">
            Like the turtle carrying its home with care, we treat your space{" "}
            <br />
            with the utmost respect, ensuring every corner is thoroughly and{" "}
            <br />
            reliably cleaned. For a sparkling space delivered with a steady,
            <br /> trustworthy hand.
          </p>
          <div className="grid grid-cols-2">
            <div className="flex flex-col gap-2">
              {group1.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs md:text-sm"
                >
                  <Image
                    src="/images/svg/check.svg"
                    alt="checkmark"
                    width={20}
                    height={20}
                    className="object-contain size-5"
                  />
                  <p className="font-[gothic]">{item}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {group2.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs md:text-sm"
                >
                  <Image
                    src="/images/svg/check.svg"
                    alt="checkmark"
                    width={20}
                    height={20}
                    className="object-contain size-5"
                  />
                  <p className="font-[gothic]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative bg-background rounded-[30px]">
          <Image
            src="/images/images-4x/hero-3.webp"
            alt="who we are image"
            width={500}
            height={300}
            className="object-cover h-fit w-full"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent rounded-3xl"></div>
        </div>
        <div className="flex flex-col-reverse xl:grid xl:grid-rows-2 gap-5 xl:gap-2">
          <Image
            src="/images/images-4x/hero-4.png"
            alt="who we are image"
            width={500}
            height={300}
            className="w-full h-[300px] 2xl:h-[350px] object-cover object-bottom rounded-3xl"
          />
          <div className="bg-black rounded-[20px] p-6 flex flex-col gap-5 xl:justify-between">
            <div className="flex flex-row justify-between items-center">
              <h1 className="text-white font-[gothic] font-light text-2xl">
                Verified Review
              </h1>
              <Image
                src="/images/svg/verified.svg"
                alt="star"
                width={100}
                height={20}
                className="object-contain size-10 m-2"
              />
            </div>
            <div className="text-4xl xl:text-6xl xl:pt-6 font-[gothic] text-white">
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
      <div className="bg-black text-background rounded-[30px] mx-3 md:mx-0 py-10 px-10 font-[gothic]">
        <div className="grid grid-cols-2 gap-5 xl:flex items-start justify-start xl:justify-between flex-wrap xl:gap-0">
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={4} />+</h2>
            <p>Years of Experience</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={4} />+</h2>
            <p>homes cleaned last year</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={1} end={500} />+</h2>
            <p>homes cleaned last year</p>
          </div>
          <div className="border-l border-white pl-5 flex flex-col gap-5">
            <h2 className="text-4xl xl:text-6xl"><AnimatedNumber duration={0.5} end={95} />%</h2>
            <p>of our client hire us again</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;

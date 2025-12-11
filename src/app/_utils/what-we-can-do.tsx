"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const WhatWeCanDo = () => {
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
        className="flex flex-col xl:flex-row flex-wrap items-center justify-between gap-10 md:mx-0 my-2 xl:gap-7 2xl:gap-10"
      >
        <div className="flex flex-col gap-10 px-3 md:px-0">
          <h3 className="font-gothic font-normal text-background text-3xl xl:text-4xl">
            OUR SERVICES
          </h3>
          <p className="font-gothic font-light text-4xl xl:text-5xl">
            Here&apos;s What We Can{" "}
            <span className="inline xl:block">Do For You</span>
          </p>
        </div>
        <div className="flex flex-col gap-3 xl:flex-row flex-wrap items-center justify-center self-center">
          <p className="font-gothic">200+ businesses 2 of 15</p>
          <Image
            src="/images/images-4x/people.webp"
            alt="people"
            width={1920}
            height={1080}
            quality={100}
            className="object-contain w-fit h-fit"
          />
        </div>
      </motion.div>
      <div className="py-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-center justify-center gap-6 xl:gap-5 mx-3 md:mx-0">
        <Link href="/house-cleaning">
          <motion.div
            ref={null}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col items-start bg-linear-to-r from-background via-background/30 to-transparent rounded-[30px] p-4 xl:p-5 gap-6 xl:gap-10 mx-3 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300 group"
          >
            <Image
              src="/images/images-4x/card-1.webp"
              alt="card-1"
              height={1080}
              width={1920}
              quality={100}
              className="object-contain w-full"
            />
            <h3 className="font-objectivity text-xl lg:text-2xl">
              House <span className="inline xl:block">Cleaning</span>
            </h3>
            <Button
              variant="default"
              className="self-center font-objectivity rounded-full group bg-white text-foreground font-light text-md w-fit px-5 flex items-center gap-3 group-hover:bg-foreground group-hover:text-background transition-colors h-auto cursor-pointer"
            >
              Learn more
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </motion.div>
        </Link>
        <Link href="/office-cleaning">
          <motion.div
            ref={null}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col items-start bg-linear-to-r from-background via-background/80 to-transparent rounded-[30px] p-4 xl:p-5 gap-6 xl:gap-10 mx-3 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300 group"
          >
            <Image
              src="/images/images-4x/card-2.webp"
              alt="card-2"
              height={1080}
              width={1920}
              quality={100}
              className="object-contain w-full"
            />
            <h3 className="font-objectivity text-xl lg:text-2xl">
              Office <span className="inline xl:block">Cleaning</span>
            </h3>
            <Button
              variant="default"
              className="self-center font-objectivity rounded-full group bg-white text-foreground font-light text-md w-fit px-5 flex items-center gap-3 group-hover:bg-foreground group-hover:text-background transition-colors h-auto cursor-pointer"
            >
              Learn more
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </motion.div>
        </Link>
        <Link href="/deep-cleaning">
          <motion.div
            ref={null}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col items-start bg-linear-to-l from-background via-background/80 to-transparent rounded-[30px] p-4 xl:p-5 gap-6 xl:gap-10 mx-3 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300 group"
          >
            <Image
              src="/images/images-4x/card-3.webp"
              alt="card-3"
              height={1080}
              width={1920}
              quality={100}
              className="object-contain w-full"
            />
            <h3 className="font-objectivity text-xl lg:text-2xl">
              Deep <span className="inline xl:block">Cleaning</span>
            </h3>
            <Button
              variant="default"
              className="self-center font-objectivity rounded-full group bg-white text-foreground font-light text-md w-fit px-5 flex items-center gap-3 group-hover:bg-foreground group-hover:text-background transition-colors h-auto cursor-pointer"
            >
              Learn more
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </motion.div>
        </Link>
        <Link href="/move-in-out-cleaning">
          <motion.div
            ref={null}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col items-start bg-linear-to-l from-background via-background/30 to-transparent rounded-[30px] p-4 xl:p-5 gap-6 xl:gap-10 mx-3 md:mx-0 shadow-2xl hover:scale-[1.02] transition-all duration-300 group"
          >
            <Image
              src="/images/images-4x/card-4.webp"
              alt="card-4"
              height={1080}
              width={1920}
              quality={100}
              className="object-contain w-full"
            />
            <h3 className="font-objectivity text-xl lg:text-2xl">
              Move In/Out <span className="inline xl:block">Cleaning</span>
            </h3>
            <Button
              variant="default"
              className="self-center font-objectivity rounded-full group bg-white text-foreground font-light text-md w-fit px-5 flex items-center gap-3 group-hover:bg-foreground group-hover:text-background transition-colors h-auto cursor-pointer"
            >
              Learn more
              <Image
                src="/images/svg/arrow.svg"
                alt="arrow right"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </motion.div>
        </Link>
      </div>
    </div>
  );
};

export default WhatWeCanDo;

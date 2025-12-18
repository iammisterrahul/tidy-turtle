"use client";

import { Button } from "@/components/ui/button";
import Carousel from "@/components/ui/carousel";
import Image from "next/image";
import React from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const Banner = ({
  image,
  noReview = false,
}: {
  image?: string;
  noReview: boolean;
}) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div className="flex flex-col-reverse lg:flex-row h-full items-center justify-between container m-auto relative">
      <div className="my-4 flex flex-col gap-6 mx-2 md:mx-0 py-20 lg:py-0">
        <div className="flex flex-col gap-6 -mt-50 md:mt-0 z-20">
          <motion.h3
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            ref={ref}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-objectivity lg:absolute lg:top-0 font-bold whitespace-nowrap text-xl lg:text-2xl"
          >
            Reliable <span className="italic font-[times]">Cleaning</span>{" "}
            Service
          </motion.h3>
          <motion.div
            className="flex flex-col gap-6 lg:min-w-[400px]"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            ref={ref}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="font-gothic font-normal text-3xl lg:text-5xl leading-8 lg:leading-14">
              Let us take <br />
              care of the <br />
              <span className="text-4xl xl:text-5xl font-bold text-background [-webkit-text-stroke-width:0.5px] [-webkit-text-stroke-color:black]">
                mess.
              </span>
            </h2>
            <Link href="/contact-us#form">
              <Button
                variant="default"
                className="rounded-full font-objectivity group bg-white text-foreground font-light text-md w-fit px-5 flex items-center gap-3 hover:bg-foreground hover:text-background transition-colors h-auto"
              >
                Get free quote
                <Image
                  src="/images/svg/arrow.svg"
                  alt="arrow right"
                  width={1920}
                  height={1080}
                  unoptimized
                  className="object-contain size-10 group-hover:translate-x-1 transition-transform"
                />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
      <div className="flex h-full w-fit relative xl:ml-30 z-10">
        {image ? (
          <Image
            src={image}
            className="flex self-end w-full h-full object-contain aspect-square"
            alt="Hero Image"
            width={1920}
            height={1080}
            unoptimized
          />
        ) : (
          <Carousel
            images={[
              { src: "/images/images-4x/hero-1.webp" },
              { src: "/images/images-4x/hero-6.webp" },
              { src: "/images/images-4x/hero-11.webp" },
              { src: "/images/images-4x/hero-12.webp" },
            ]}
            interval={5000}
            showControls={false}
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent"></div>
      </div>
      {noReview ? null : (
        <div className="absolute bottom-0 w-full flex items-center justify-center z-30">
          <div className="w-fit flex items-center justify-center gap-2 bg-white px-4 pt-1 rounded-tr-3xl rounded-tl-3xl">
            <Image
              src="/images/svg/google.svg"
              alt="google review"
              width={1920}
              height={1080}
              unoptimized
              className="object-contain size-10"
            />
            <div className="flex flex-col">
              <span className="font-bold text-objectivity text-xl text-foreground">
                4.8
              </span>
              <span className="text-xs text-gothic text-foreground/70 pb-1">
                80 google reviews
              </span>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col items-center justify-center gap-2 fixed top-40 right-5 xl:right-10 z-50 xl:gap-6">
        <a
          href="https://wa.me/+918606201067"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/images/svg/whatsapp.svg"
            alt="whatsapp"
            width={1920}
            height={1080}
            unoptimized
            className="object-contain size-10 right-2 xl:size-20 xl:right-0 xl:bottom-10"
          />
        </a>
        <a
          href="tel:+918606201067"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/images/svg/call.svg"
            alt="call"
            width={1920}
            height={1080}
            unoptimized
            className="object-contain size-14 right-2 xl:size-28 xl:right-0 xl:bottom-10"
          />
        </a>
      </div>
    </div>
  );
};

export default Banner;

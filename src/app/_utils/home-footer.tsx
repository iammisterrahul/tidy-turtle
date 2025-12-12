"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { motion, useInView } from "framer-motion";

const ServiceList = () => {
  return (
    <div className="bg-background rounded-[30px] p-8">
      <h3 className="text-xl xl:text-2xl text-white">SERVICES</h3>
      <div className="flex flex-row items-center justify-between pt-3">
        <div className="grid grid-rows-4 gap-2 text-xs lg:text-sm">
          <span className="whitespace-nowrap">House Cleaning</span>
          <span className="whitespace-nowrap">Office Cleaning</span>
          <span className="whitespace-nowrap">Apartment Cleaning</span>
          <span className="whitespace-nowrap">Dusting & Mopping</span>
        </div>
        <div className="grid grid-rows-4 gap-2 text-xs lg:text-sm">
          <span className="whitespace-nowrap">Deep Cleaning</span>
          <span className="whitespace-nowrap">Move in/out Cleaning</span>
          <span className="whitespace-nowrap">Post Construction Cleaning</span>
          <span className="whitespace-nowrap">Floor Cleaning</span>
        </div>
      </div>
    </div>
  );
};

const HomeFooter = ({ position = "start" }: { position?: "start" | "end" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  return (
    <Fragment>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        ref={ref}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start justify-center my-10 px-3 md:px-0 mx-auto container gap-3 font-objectivity"
      >
        {position === "start" && (
          <div className="hidden lg:block">
            <ServiceList />
          </div>
        )}
        <div className="block lg:hidden">
          <ServiceList />
        </div>
        <div className="rounded-[30px] p-8 justify-self-start md:justify-self-center">
          <h3 className="text-xl xl:text-2xl text-background">CONTACT INFO</h3>
          <p className="pt-3 text-sm">
            Door no-5D 5th Floor, BCG Residency tower, <br />
            Seaport - Airport Rd, opp. to CSEZ, Kakkanad, <br />
            Kochi, Kerala 682037 <br />
            <a href="mailto:info@thetidyturtle.com">
              info@thetidyturtle.com
            </a>{" "}
            <br />
            <a href="tel:+918606201067">+91 860 620 1067</a>
          </p>
        </div>
        <div className="rounded-[30px] p-8 justify-self-start md:justify-self-center lg:justify-self-end">
          <h3 className="text-xl xl:text-2xl text-background">COMPANY INFO</h3>
          <Link href="/about" className="block pt-3 text-sm">
            About Us
          </Link>
          <Link href="/contact-us" className="block pt-3 text-sm">
            Contact Us
          </Link>
          <div className="flex flex-row items-center justify-start">
            <a
              href="https://www.facebook.com/profile.php?id=61581950100903"
              target="_blank"
            >
              <Image
                src="/images/svg/facebook.svg"
                alt="facebook"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-6 mt-4 mr-4 cursor-pointer"
              />
            </a>
            <a
              href="https://www.instagram.com/thetidyturtle.in?utm_source=qr&igsh=MXFhcHdrOGFxcGNhNg%3D%3D"
              target="_blank"
            >
              <Image
                src="/images/svg/instagram.svg"
                alt="instagram"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-6 mt-4 mr-4 cursor-pointer"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/the-tidy-turtle-the-tidy-turtle-7385aa392/"
              target="_blank"
            >
              <Image
                src="/images/svg/linkedin.svg"
                alt="linkedin"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-6 mt-4 mr-4 cursor-pointer"
              />
            </a>
          </div>
        </div>
        {position === "end" && (
          <div className="hidden lg:block">
            <ServiceList />
          </div>
        )}
      </motion.div>
      <div className="font-objectivity text-center">
        © 2025 The Tidy Turtle. All rights reserved.
      </div>
    </Fragment>
  );
};

export default HomeFooter;

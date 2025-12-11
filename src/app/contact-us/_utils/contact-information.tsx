import FormContainer from "@/components/form-container";
import Image from "next/image";
import {Fragment} from "react";

const ContactInformation = () => {
  return (
    <Fragment>
    <div className="flex flex-col-reverse xl:flex-row h-full items-center justify-between container m-auto lg:my-20 relative">
      <div className="flex flex-col xl:grid xl:grid-cols-2 gap-5 items-center justify-center xl:gap-3 w-full">
        <FormContainer />
        <div className="flex flex-col items-start justify-center gap-12 h-full p-10 font-objectivity">
          <h3 className="text-4xl">Contact Information</h3>
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl text-background">Our Address</h2>
            <p>
              Door no-5D 5th Floor, BCG Residenct Tower, <br />
              Seaport - Airport Rd, opp. to CSEZ, Kakkanad, <br />
              Kochi, Kerala 682037
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl text-background">Email Us</h2>
            <a href="mailto:info@thetidyturtle.com">info@thetidyturtle.com</a>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl text-background">Call Us</h2>
            <a href="tel:+918606201067">+91 860 620 1067</a>
          </div>
          <div className="flex flex-row items-center justify-start">
            <a href="https://www.facebook.com/profile.php?id=61581950100903" target="_blank">
              <Image
                src="/images/svg/facebook.svg"
                alt="facebook"
                width={1920}
                height={1080}
                className="object-contain size-8 mt-4 mr-4 cursor-pointer"
              />
            </a>
            <a href="https://www.instagram.com/thetidyturtle.in?utm_source=qr&igsh=MXFhcHdrOGFxcGNhNg%3D%3D" target="_blank">
              <Image
                src="/images/svg/instagram.svg"
                alt="instagram"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 mt-4 mr-4 cursor-pointer"
              />
            </a>
            <a href="https://www.linkedin.com/in/the-tidy-turtle-the-tidy-turtle-7385aa392/" target="_blank">
              <Image
                src="/images/svg/linkedin.svg"
                alt="linkedin"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-8 mt-4 mr-4 cursor-pointer"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className='font-objectivity text-center'>
        © 2025 The Tidy Turtle. All rights reserved.
    </div>
    </Fragment>
  );
};

export default ContactInformation;

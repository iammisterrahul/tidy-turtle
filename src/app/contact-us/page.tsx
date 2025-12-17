import React, { Fragment } from "react";
import Banner from "@/app/_utils/banner";
import ContactInformation from "./_utils/contact-information";

const page = () => {
  return (
    <Fragment>
      <section className="h-fit xl:h-screen pt-28 lg:px-4 bg-background">
        <Banner noReview image="/images/images-4x/hero-5.webp" />
      </section>
      <div className="lg:px-4 md:mt-10">
        <ContactInformation />
      </div>
    </Fragment>
  );
};

export default page;

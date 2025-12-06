import React, { Fragment } from "react";
import Banner from "@/app/_utils/banner";
import AboutContent from "./_utils/about-content";
import OurStory from "./_utils/our-story";
import Goals from "../_utils/goals";
import HomeFooter from "../_utils/home-footer";
const page = () => {
  return (
    <Fragment>
      <section className="h-fit xl:h-screen pt-28 lg:px-4 bg-background">
        <Banner noReview image="/images/images-4x/hero-2.webp" />
      </section>
      <div className="lg:px-4">
      <AboutContent from="about" />
      <OurStory />
      <div className="container m-auto mt-10 mb-20">
        <Goals />
      </div>
      <HomeFooter position="end" />
      </div>
    </Fragment>
  );
};

export default page;

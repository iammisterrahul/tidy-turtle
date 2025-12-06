import { Fragment } from "react";
import Banner from "./_utils/banner";
import Services from "./_utils/services";
import WhoWeAre from "./_utils/who-we-are";
import WhatWeCanDo from "./_utils/what-we-can-do";
import HomeForm from "./_utils/home-form";
import OurGoal from "./_utils/our-goal";
import HomeFooter from "./_utils/home-footer";

export default function Home() {
  return (
    <Fragment>
      <section className="h-fit xl:h-screen pt-28 lg:px-4 bg-background">
          <Banner noReview={false} />
      </section>
      <section className="lg:px-4">
      <Services />
      <WhoWeAre />
      <WhatWeCanDo />
      <HomeForm />
      <OurGoal />
      <HomeFooter />
      </section>
    </Fragment>
  );
}

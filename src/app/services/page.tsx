import React, { Fragment } from 'react'
import Banner from '@/app/_utils/banner';
import HomeFooter from '../_utils/home-footer';
import HouseCleaningCard from '../house-cleaning/_utils/house-cleaning-card';
import OfficeCleaningCard from '../office-cleaning/_utils/office-cleaning-card';
import MoveInOutCleaningCard from '../move-in-out-cleaning/_utils/move-in-out-cleaning-card';
import DeepCleaningCard from '../deep-cleaning/_utils/deep-cleaning-card';

const page = () => {
  return (
    <Fragment>
    <section className="h-fit xl:h-screen pt-28 lg:px-4 bg-background">
        <Banner noReview image="/images/images-4x/hero-6.webp"/>
    </section>
    <div className="lg:px-4">
      <HouseCleaningCard />
      <OfficeCleaningCard />
      <DeepCleaningCard />
      <MoveInOutCleaningCard />
    <HomeFooter position='end'/>
    </div>
    </Fragment>
  )
}

export default page
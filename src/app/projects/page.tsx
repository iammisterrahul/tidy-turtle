import React, { Fragment } from 'react'
import Banner from '@/app/_utils/banner';
import HomeFooter from '../_utils/home-footer';

const page = () => {
  return (
    <Fragment>
    <section className="h-fit xl:h-screen pt-28 lg:px-4 bg-background">
        <Banner noReview image="/images/images-4x/hero-6.webp"/>
    </section>
    <div className="lg:px-4">
    <HomeFooter position='end'/>
    </div>
    </Fragment>
  )
}

export default page
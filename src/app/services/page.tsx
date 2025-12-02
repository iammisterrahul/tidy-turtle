import React, { Fragment } from 'react'
import Banner from '@/app/_utils/banner';
import HomeFooter from '../_utils/home-footer';

const page = () => {
  return (
    <Fragment>
    <section className="min-h-screen h-fit xl:h-screen pt-28 bg-background">
        <Banner noReview image="/images/images-4x/hero-6.webp"/>
    </section>
    <HomeFooter position='end'/>
    </Fragment>
  )
}

export default page
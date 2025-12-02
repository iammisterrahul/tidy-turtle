import React, { Fragment } from 'react'
import Banner from '@/app/_utils/banner';
import ContactInformation from './_utils/contact-information';

const page = () => {
  return (
    <Fragment>
    <section className="min-h-screen h-fit xl:h-screen pt-28 bg-background">
        <Banner noReview image="/images/images-4x/hero-5.webp"/>
    </section>
    <ContactInformation />
    </Fragment>
  )
}

export default page
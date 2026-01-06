import React from 'react'
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import DiscoverSection from './DiscoverSection'
import CallToAction from './CallToAction'
import Footer from './Footer'

const landing = () => {
  return (
    <div><HeroSection/>
    <FeaturesSection />
    <DiscoverSection />
    <CallToAction />
    <Footer />
    </div>
  )
}

export default landing
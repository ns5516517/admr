import WhoWeAre from '@/components/about/who-we-are'
import PageBanner from '@/components/shared/page-banner'
import React from 'react'

const AboutPage = () => {
  return (
	<>
		<PageBanner displayTitle='About Us' />
		<WhoWeAre />
	</>
  )
}

export default AboutPage
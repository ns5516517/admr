import Team from '@/components/about/team'
import WhoWeAre from '@/components/about/who-we-are'
import BrochureCta from '@/components/shared/brochure-cta'
import Faq from '@/components/shared/faq'
import PageBanner from '@/components/shared/page-banner'
import React from 'react'

const aboutFaqs = [
  {
    id: 'faq-1',
    question: 'What media and marketing verticals does ADMR Technologies cover?',
    answer:
      'We deliver end-to-end execution across four core verticals: strategic Media Buying, certified Releasing Agency operations, performance-driven Digital Marketing, and corporate Media PR.',
  },
  {
    id: 'faq-2',
    question: 'Do you handle both regional and national campaign rollouts?',
    answer:
      'Yes. Our network spans regional print dailies, OOH inventory, radio, television, and hyper-targeted digital channels across major Indian metros and global markets.',
  },
  {
    id: 'faq-3',
    question: 'How do you track campaign performance and ROI?',
    answer:
      'Every engagement includes granular analytical auditing, verified media delivery logs, tear-sheet post-audits for physical releases, and live attribution reporting for digital campaigns.',
  },
  {
    id: 'faq-4',
    question: 'Can we engage ADMR for a single vertical or an integrated mandate?',
    answer:
      'Both options are supported. You can partner with us for a focused release or performance mandate, or consolidate your entire omnichannel media ecosystem under one roof.',
  },
  {
    id: 'faq-5',
    question: 'How quickly can a new campaign brief be initiated?',
    answer:
      'Once you submit your brief or email our media desk, our directors typically respond within one business day with a tailored planning roadmap and rate evaluation.',
  },
]

const AboutPage = () => {
  return (
	<>
		<PageBanner displayTitle='About Us' />
		<WhoWeAre />
		<Team />
		<BrochureCta />
		<Faq
			heading='Frequently asked'
			highlight='questions'
			items={aboutFaqs}
			card={{
				title: 'Do you have more questions?',
				description:
					'Integrated media planning, certified releases, and performance campaigns tailored to your brand goals.',
				actionLabel: 'Shoot a Direct Mail',
				actionHref: 'mailto:support@admrtechnologies.co',
			}}
		/>
	</>
  )
}

export default AboutPage
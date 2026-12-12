"use client";

import {
	ScrollReveal,
	ScrollStaggerItem,
	getServiceGridStaggerStep,
	useViewportTier,
} from "@/components/shared/scroll-stagger";
import SectionHeading from "@/components/shared/section-heading";
import {
	ServiceCard,
	type ServiceCardItem,
} from "@/components/shared/service-card";
import agencyImg from "@/public/agency.webp";
import disImg from "@/public/dis.webp";
import markImg from "@/public/mark.webp";
import mediaImg from "@/public/media.webp";

const performanceMarketingItems: ServiceCardItem[] = [
	{
		title: "Performance Marketing Ecosystem",
		description:
			"Unified PPC auction telemetry, conversion tracking, and automated cross-channel bid orchestration.",
		image: markImg,
		imageAlt: "PPC Advertising Auction Telemetry & Bidding Dashboard",
		className: "col-span-full",
	},
	{
		title: "Google Search Ads",
		description:
			"High-intent search visibility and algorithmic keyword targeting with automated auction bidding designed to capture users at the exact moment of decision.",
		image: disImg,
		className: "md:col-span-3",
	},
	{
		title: "Meta Ads (IG & FB)",
		description:
			"Hyper-targeted demographic, psychographic, and custom lookalike retargeting across Meta properties with real-time conversion API integration.",
		image: mediaImg,
		className: "md:col-span-3",
	},
	{
		title: "Google Display Ads",
		description:
			"Visual banner advertising across the expansive Google Display Network with intelligent placement filters and automated creative resizing.",
		image: markImg,
		className: "md:col-span-3 lg:col-span-2",
	},
	{
		title: "YouTube Advertising",
		description:
			"In-stream and discovery video campaigns targeted by behavioral interest, high viewer retention thresholds, and Connected TV (CTV) ecosystem reach.",
		image: agencyImg,
		className: "md:col-span-3 lg:col-span-2",
	},
	{
		title: "X (Twitter) Advertising",
		description:
			"Real-time conversational trend dominance, breaking narrative amplification, and fast-response engagement synchronized with global events.",
		image: mediaImg,
		className: "md:col-span-3 lg:col-span-2",
	},
	{
		title: "LinkedIn Advertising",
		description:
			"Account-based marketing (ABM) directed specifically at enterprise decision-makers, verified B2B buyers, IT directors, and C-Suites.",
		image: disImg,
		className: "md:col-span-3 lg:col-span-2",
	},
	{
		title: "Lead Gen Campaigns",
		description:
			"High-conversion landing architectures, verified lead acquisition funnels, automated phone screening, and instantaneous CRM routing.",
		image: markImg,
		className: "md:col-span-3 lg:col-span-2",
	},
	{
		title: "Retargeting & Remarketing",
		description:
			"Multi-touch attribution remarketing to recover high-intent prospects and accelerate conversion cycles with personalized sequential messaging.",
		image: agencyImg,
		className: "md:col-span-3 lg:col-span-2",
	},
];

export default function DigitalMarketingServices() {
	const { isDesktop, isTablet } = useViewportTier();

	return (
		<section
			id="services"
			aria-labelledby="digital-marketing-services-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="digital-marketing-services-heading"
							highlight="Services"
							highlightClassName="not-italic"
						>
							Digital Marketing
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Performance-driven digital marketing solutions designed to
							increase brand awareness, generate quality leads, drive website
							traffic, and improve business growth.
						</p>
					</header>
				</ScrollReveal>

				<div className="flex flex-col gap-6">
					<h3 className="text-lg font-extrabold tracking-tight text-foreground md:text-xl">
						Performance Marketing Ecosystem
					</h3>

					<div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6">
						{performanceMarketingItems.map(({ className, ...item }, index) => (
							<ScrollStaggerItem
								key={item.title}
								staggerStep={getServiceGridStaggerStep(
									index,
									isDesktop,
									isTablet,
								)}
								className={className}
							>
								<ServiceCard {...item} />
							</ScrollStaggerItem>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

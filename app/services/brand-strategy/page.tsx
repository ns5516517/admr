import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import BrandAwarenessShowcase from "@/components/services/brand-awareness-showcase";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Brand Strategy",
	description:
		"End-to-end multi-channel publishing infrastructure across print dailies, linear broadcast, and high-speed syndication.",
};

const brandStrategyFaqs = [
	{
		id: "bs-faq-1",
		question: "What does ADMR Technologies include in a Brand Strategy mandate?",
		answer:
			"We cover brand positioning, audience architecture, visual identity systems, messaging frameworks, and omnichannel awareness roadmaps built for measurable market recall.",
	},
	{
		id: "bs-faq-2",
		question: "How do you connect brand awareness to measurable growth?",
		answer:
			"Every brand campaign is paired with reach frequency modeling, share-of-voice tracking, branded search lift, and downstream conversion attribution across digital and traditional media.",
	},
	{
		id: "bs-faq-3",
		question: "Do you handle both new brand launches and enterprise rebrands?",
		answer:
			"Yes. We architect go-to-market reveals for new ventures as well as phased identity refreshes and multi-market repositioning for established enterprises.",
	},
	{
		id: "bs-faq-4",
		question: "Can Brand Strategy integrate with Media Buying and PR?",
		answer:
			"Yes. Our strategy team works directly alongside our Media Buying, Releasing Agency, and Media PR desks so creative narrative and channel execution stay unified.",
	},
	{
		id: "bs-faq-5",
		question: "How long does it take to roll out a brand strategy?",
		answer:
			"Initial discovery, positioning, and creative direction typically take 2 to 4 weeks depending on market scope, followed immediately by phased campaign deployment.",
	},
];

export default function BrandStrategyPage() {
	return (
		<>
			<PageBanner
				displayTitle="BRAND STRATEGY"
				badge={{ label: "ARCHITECTING INTELLIGENT MEDIA" }}
				heading="Brand Awareness Marketing Built for"
				highlight="measurable growth."
				description="End-to-end multi-channel publishing infrastructure across print dailies, linear broadcast, and high-speed syndication."
				actions={[
					{
						label: "Initiate release order",
						href: "/contact#campaign-heading",
						variant: "default",
						icon: <ArrowRight aria-hidden="true" data-icon="inline-end" />,
					},
				]}
			/>
			<BrandAwarenessShowcase />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={brandStrategyFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Looking to sharpen brand positioning, creative systems, or omnichannel awareness? Reach our strategy desk directly.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

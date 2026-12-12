import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import DigitalMarketingServices from "@/components/services/digital-marketing-services";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Digital Marketing",
	description:
		"End-to-end multi-channel publishing infrastructure across print dailies, linear broadcast, and high-speed syndication.",
};

const digitalMarketingFaqs = [
	{
		id: "dm-faq-1",
		question: "Which digital advertising platforms do you manage?",
		answer:
			"We manage full-funnel campaigns across Google Search, Google Display Network, YouTube, Meta (Instagram & Facebook), LinkedIn, X (Twitter), and programmatic OTT channels.",
	},
	{
		id: "dm-faq-2",
		question: "How do you optimize campaigns for ROAS and lead quality?",
		answer:
			"We combine conversion API tracking, automated auction bidding, multi-touch attribution, and CRM-integrated lead scoring to shift budget continuously toward the highest-converting audiences.",
	},
	{
		id: "dm-faq-3",
		question: "Do you build dedicated landing pages for lead generation?",
		answer:
			"Yes. Our performance team designs high-conversion landing architectures, A/B-tested funnels, and instant CRM routing workflows tailored to each campaign vertical.",
	},
	{
		id: "dm-faq-4",
		question: "Can you run regional and hyper-local targeting across India?",
		answer:
			"Yes. We configure geofenced audience stacks, vernacular creatives, and city-level budget pacing across metro and Tier-2/3 markets.",
	},
	{
		id: "dm-faq-5",
		question: "What reporting cadence and transparency do clients receive?",
		answer:
			"Clients receive live telemetry dashboards, weekly optimization summaries, and verified spend-to-conversion audits every cycle.",
	},
];

export default function DigitalMarketingPage() {
	return (
		<>
			<PageBanner
				displayTitle="DIGITAL MARKETING"
				badge={{ label: "ARCHITECTING INTELLIGENT MEDIA" }}
				heading="Digital marketing. Engineered for"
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
			<DigitalMarketingServices />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={digitalMarketingFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Need a tailored digital acquisition roadmap, media mix, or ROAS forecast? Connect directly with our strategy desk.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

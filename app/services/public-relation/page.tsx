import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PublicRelationsServices from "@/components/services/public-relations-services";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Public Relation",
	description:
		"Build authentic connections with influential creators and celebrated voices. From creator collaborations to celebrity endorsements, make your brand resonate.",
};

const publicRelationsFaqs = [
	{
		id: "pr-faq-1",
		question: "How quickly can ADMR syndicate a press release across news wires?",
		answer:
			"Once approved, press releases are formatted, wire-checked, and distributed across regional, national, and international editorial desks within 24 hours.",
	},
	{
		id: "pr-faq-2",
		question: "Do you focus on earned editorial coverage or paid placements?",
		answer:
			"Our primary focus is authoritative earned editorial features, interviews, and leadership profiling in Tier-1 publications, supported by strategic wire distribution when required.",
	},
	{
		id: "pr-faq-3",
		question: "What does Crisis & Reputation Defense include?",
		answer:
			"It covers rapid 24/7 response protocols, holding statements, proactive narrative defense, media desk coordination, and search-page reputation recovery.",
	},
	{
		id: "pr-faq-4",
		question: "Can you manage on-ground press conferences and launch events?",
		answer:
			"Yes. We handle journalist invitations, accredited press registration, briefing kits, live event coordination, and post-event broadcast/print dispatch.",
	},
	{
		id: "pr-faq-5",
		question: "How does Digital PR support SEO and AI visibility?",
		answer:
			"High-authority editorial placements and structured news releases build organic domain authority, citation flow, and trusted brand references across search and AI engines.",
	},
];

export default function PublicRelationPage() {
	return (
		<>
			<PageBanner
				displayTitle="PUBLIC RELATION"
				badge={{ label: "CREATORS. CULTURE. CONNECTIONS." }}
				heading="Public Relations &"
				highlight="Reputation Governance"
				description="Build authentic connections with influential creators and celebrated voices. From creator collaborations to celebrity endorsements, make your brand resonate."
				actions={[
					{
						label: "Plan your campaign",
						href: "/contact#campaign-heading",
						variant: "default",
						icon: <ArrowRight aria-hidden="true" data-icon="inline-end" />,
					},
				]}
			/>
			<PublicRelationsServices />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={publicRelationsFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Need earned media outreach, crisis defense, or executive profiling? Connect directly with our PR desk.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

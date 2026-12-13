import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import CelebrityInfluencerShowcase from "@/components/services/celebrity-influencer-showcase";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Celebrity / Influencer",
	description:
		"Build authentic connections with influential creators and celebrated voices. From creator collaborations to celebrity endorsements, make your brand resonate.",
};

const celebrityInfluencerFaqs = [
	{
		id: "ci-faq-1",
		question: "How does ADMR select influencers for a brand campaign?",
		answer:
			"We evaluate creators using audience authenticity, engagement quality, demographic overlap, and historical conversion signals rather than vanity follower counts.",
	},
	{
		id: "ci-faq-2",
		question: "Do you manage end-to-end celebrity contracts and usage rights?",
		answer:
			"Yes. We handle matchmaking, fee negotiation, TVC and digital licensing windows, OOH rights, exclusivity clauses, and mandatory PR appearance schedules.",
	},
	{
		id: "ci-faq-3",
		question: "Are ASCI and regulatory disclosures handled automatically?",
		answer:
			"Yes. Every creator brief and deliverable undergoes compliance review for ASCI/FTC disclosure guidelines and brand safety before going live.",
	},
	{
		id: "ci-faq-4",
		question: "Can we track ROI and sales from influencer collaborations?",
		answer:
			"Yes. Campaigns include UTM attribution links, custom coupon codes, creator-level reach logs, and engagement-to-conversion reporting.",
	},
	{
		id: "ci-faq-5",
		question: "Do you produce TVCs and on-ground shoots with celebrities?",
		answer:
			"Yes. Our orchestration team coordinates full-scale production shoots, launch events, meet-and-greets, and 360° omnichannel campaign rollouts.",
	},
];

export default function CelebrityInfluencerPage() {
	return (
		<>
			<PageBanner
				displayTitle="CELEBRITY / INFLUENCER"
				badge={{ label: "CREATORS. CULTURE. CONNECTIONS." }}
				heading="Influencer Marketing &"
				highlight="Celebrity Endorsements."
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
			<CelebrityInfluencerShowcase />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={celebrityInfluencerFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Looking for creator shortlists, celebrity availability, or campaign budgets? Connect directly with our talent desk.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

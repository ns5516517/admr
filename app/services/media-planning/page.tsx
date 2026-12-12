import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import MediaPlanningShowcase from "@/components/services/media-planning-showcase";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Media Planning",
	description:
		"From algorithmic hostile-sentiment mitigation to A-List cultural festival takeover, we govern the institutional narrative space with millisecond newsroom precision.",
};

const mediaPlanningFaqs = [
	{
		id: "mp-faq-1",
		question: "Which channels are covered under Media Planning & Buying?",
		answer:
			"We plan and negotiate inventory across national television, print dailies, OOH billboards, transit and airport media, radio networks, cinema circuits, and programmatic digital.",
	},
	{
		id: "mp-faq-2",
		question: "How does ADMR secure competitive ad placement rates?",
		answer:
			"High-volume annual network commitments and direct publisher relationships give us preferred rate cards, prime-slot inventory, and bonus value-adds across metro and regional markets.",
	},
	{
		id: "mp-faq-3",
		question: "Do you handle certified ad releasing and post-audit verification?",
		answer:
			"Yes. Every physical and broadcast flight includes pre-release material coordination, on-air verification logs, and forensic tear-sheet post-audits.",
	},
	{
		id: "mp-faq-4",
		question: "Can campaigns be split across multiple states and languages?",
		answer:
			"Yes. We build multi-market schedules with regional language adaptations, city-level GRP targets, and synchronized launch dates across India.",
	},
	{
		id: "mp-faq-5",
		question: "How far in advance should a media buying flight be booked?",
		answer:
			"Print and digital flights can go live within 24 to 72 hours, while prime-time TV, cinema, and marquee OOH corridors are ideally locked 1 to 2 weeks ahead.",
	},
];

export default function MediaPlanningPage() {
	return (
		<>
			<PageBanner
				displayTitle="MEDIA PLANNING"
				badge={{ label: "ARCHITECTING INTELLIGENT MEDIA" }}
				heading="Media Planning"
				highlight="& Buying."
				description="From algorithmic hostile-sentiment mitigation to A-List cultural festival takeover, we govern the institutional narrative space with millisecond newsroom precision."
				actions={[
					{
						label: "Initiate release order",
						href: "/contact#campaign-heading",
						variant: "default",
						icon: <ArrowRight aria-hidden="true" data-icon="inline-end" />,
					},
				]}
			/>
			<MediaPlanningShowcase />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={mediaPlanningFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Need rate evaluations, multi-city media schedules, or certified release support? Reach our planning desk directly.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

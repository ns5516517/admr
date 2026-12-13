import type { Metadata } from "next";
import EventsManagementShowcase from "@/components/services/events-management-showcase";
import Faq from "@/components/shared/faq";
import PageBanner from "@/components/shared/page-banner";

export const metadata: Metadata = {
	title: "Events Management",
	description:
		"Seamless delegate registration, VIP media gala hospitality, and interactive brand activations built around every attendee.",
};

const eventsManagementFaqs = [
	{
		id: "em-faq-1",
		question: "What types of events does ADMR Technologies manage?",
		answer:
			"We execute enterprise leadership summits, product launches, VIP red-carpet galas, press conferences, experiential brand pavilions, and multi-city roadshows.",
	},
	{
		id: "em-faq-2",
		question: "How does your Zero-Queue QR & RFID check-in system work?",
		answer:
			"Delegates receive mobile wallet passes ahead of arrival and scan at self-serve or hosted kiosks for instant RFID badge printing and VIP zone routing.",
	},
	{
		id: "em-faq-3",
		question: "Do you handle media coverage and PR syndication at events?",
		answer:
			"Yes. Our on-ground press desk coordinates accredited journalists, broadcast interviews, photography, and rapid post-event media dispatch.",
	},
	{
		id: "em-faq-4",
		question: "Can sponsors get interactive pavilions and lead capture?",
		answer:
			"Yes. We build LED product walls, AR demo zones, live creator studios, and badge-scan lead capture integrated directly with sponsor CRM pipelines.",
	},
	{
		id: "em-faq-5",
		question: "Are recorded sessions available after the event concludes?",
		answer:
			"Yes. Every keynote and panel is captured in 4K with speaker decks and packaged for on-demand delegate replays and post-event digital campaigns.",
	},
];

export default function EventsManagementPage() {
	return (
		<>
			<PageBanner
				displayTitle="EVENTS MANAGEMENT"
				badge={{ label: "CREATORS. CULTURE. CONNECTIONS." }}
				heading="Live events. Engineered for"
				highlight="measurable impact."
				description="Seamless delegate registration, VIP media gala hospitality, and interactive brand activations built around every attendee."
				actions={[
					{
						label: "BOOK YOUR PASS",
						href: "/contact#campaign-heading",
						variant: "default",
					},
				]}
			/>
			<EventsManagementShowcase className="bg-foreground" />
			<Faq
				heading="Frequently asked"
				highlight="questions"
				items={eventsManagementFaqs}
				card={{
					title: "Do you have more questions?",
					description:
						"Planning a corporate summit, launch gala, or brand pavilion? Connect directly with our events production desk.",
					actionLabel: "Shoot a Direct Mail",
					actionHref: "mailto:support@admrtechnologies.co",
				}}
			/>
		</>
	);
}

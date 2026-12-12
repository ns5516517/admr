"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
	ScrollReveal,
	ScrollStaggerGrid,
	ScrollStaggerItem,
} from "@/components/shared/scroll-stagger";
import SectionHeading from "@/components/shared/section-heading";
import agencyImg from "@/public/agency.webp";
import disImg from "@/public/dis.webp";
import markImg from "@/public/mark.webp";
import mediaImg from "@/public/media.webp";
import whoWeAreImg from "@/public/who-we-are.jpg";

type PrServiceItem = {
	title: string;
	description: string;
	image: StaticImageData;
	meta?: string;
};

const prServices: PrServiceItem[] = [
	{
		title: "Press Release Distribution",
		description:
			"Drafting and syndicating sovereign press releases across top regional, national, and international news wires for immediate indexing, algorithmic crawling, and guaranteed terminal pickups.",
		image: mediaImg,
	},
	{
		title: "Media Coverage",
		description:
			"Securing authoritative editorial features and organic headlines in Tier-1 financial newspapers, industry periodicals, and marquee news channels without sponsored pay-for-play dilutions.",
		image: agencyImg,
	},
	{
		title: "Corporate PR",
		description:
			"Cultivating corporate goodwill, managing shareholder perception, and orchestrating governance narratives across enterprise lifecycles, IPO transitions, and strategic M&A integrations.",
		image: whoWeAreImg,
	},
	{
		title: "Brand PR Strategy",
		description:
			"Architecting long-term data-engine communication blueprints designed to establish absolute category leadership, defensible competitive moats, and sustained market differentiation.",
		image: markImg,
	},
	{
		title: "Product & Project Launch PR",
		description:
			"Coordinated press blitzes for new product reveals, landmark real-estate developments, Series funding rounds, and milestone events with embargoed press and non-disclosure briefings.",
		image: disImg,
	},
	{
		title: "Event PR & Press Conferences",
		description:
			"On-ground media coordination, live press junkets, accredited journalist registration management, and rapid post-event media dispatch directly to television and digital bureaus.",
		image: agencyImg,
	},
	{
		title: "Leadership Profiling",
		description:
			"Elevating Founders, CXOs, and managing partners into defining industry visionaries through ghostwritten thought-leadership op-eds, guest columns, and keynote alignments.",
		image: whoWeAreImg,
	},
	{
		title: "Interview & Feature Placement",
		description:
			"Securing one-on-one broadcast interviews, premier podcast appearances, and full-spread magazine personality profiles with senior editors and senior bureau chiefs.",
		image: disImg,
	},
	{
		title: "Digital PR & Backlinks",
		description:
			"Driving high-authority editorial references, organic do-follow link equity, and search-indexed news releases to boost domain rating, citation flow, and generative AI grounding.",
		image: markImg,
	},
	{
		title: "Crisis & Reputation Defense",
		description:
			"Rapid 24/7 issue response, holding statements, proactive narrative defense, hostile sentiment mitigation, and algorithmic search engine page-one reputation reclamation.",
		image: mediaImg,
		meta: "RESPONSE SLA: < 15 MINUTES",
	},
	{
		title: "Media Relations Desk",
		description:
			"Fostering personal relationships with chief editors, beat reporters, wire bureaus, and television producers maintained across 40+ national and global desks.",
		image: agencyImg,
		meta: "RELATIONS: 40+ ACTIVE BEATS",
	},
];

const coveredBeats = [
	"Tech & Fintech",
	"Enterprise",
	"Real Estate",
	"Core Infrastructure",
	"Consumer Brands",
	"Policy & Trade",
];

const totalGridItems = prServices.length + 1;

export default function PublicRelationsServices() {
	return (
		<section
			aria-labelledby="public-relations-services-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="public-relations-services-heading"
							highlight="Services"
							highlightClassName="not-italic"
						>
							Public Relations
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Strategic media relations and brand communication services to
							establish credibility, strengthen reputation, and create positive
							brand visibility.
						</p>
					</header>
				</ScrollReveal>

				<ScrollStaggerGrid className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-5 md:gap-6">
					{prServices.map(({ title, description, image, meta }, index) => (
						<ScrollStaggerItem
							key={title}
							index={index}
							total={totalGridItems}
							className="grid min-w-0"
						>
							<Card className="@container/pr-card group flex h-full min-w-0 flex-col gap-4 overflow-hidden rounded-none border border-border/40 bg-surface/50 p-4 shadow-xs ring-0 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-foreground/8 @min-[20rem]/pr-card:p-5">
								<div className="relative aspect-16/10 w-full overflow-hidden rounded-none bg-muted">
									<Image
										src={image}
										alt={title}
										fill
										sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
										className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
									/>
								</div>

								<div className="flex flex-1 flex-col gap-2">
									<h3 className="text-base leading-snug font-extrabold text-card-foreground @min-[20rem]/pr-card:text-lg">
										{title}
									</h3>
									<p className="text-xs leading-relaxed text-accent-foreground @min-[20rem]/pr-card:text-sm">
										{description}
									</p>
								</div>

								{meta && (
									<div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-[10px] font-bold tracking-wider uppercase">
										<span className="text-foreground">{meta}</span>
										<span className="inline-flex items-center gap-1 text-emerald">
											Specs
											<ArrowRight aria-hidden="true" className="size-3" />
										</span>
									</div>
								)}
							</Card>
						</ScrollStaggerItem>
					))}

					<ScrollStaggerItem
						index={prServices.length}
						total={totalGridItems}
						className="grid min-w-0"
					>
						<Card className="flex h-full min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-none border border-background/10 bg-page-banner p-6 text-background shadow-xs ring-0">
							<div className="flex flex-col gap-3">
								<div className="flex items-center justify-between gap-2">
									<p className="font-mono text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
										{"// Network Beats"}
									</p>
									<span
										aria-hidden="true"
										className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_var(--emerald)]"
									/>
								</div>

								<div>
									<p className="text-4xl font-extrabold tracking-tight text-background md:text-5xl">
										40+
									</p>
									<p className="mt-1 text-sm font-bold text-background/85">
										Active Beats Covered
									</p>
								</div>
							</div>

							<div className="flex flex-wrap gap-2">
								{coveredBeats.map((beat) => (
									<Badge
										key={beat}
										variant="outline"
										className="h-6 rounded-none border-background/15 bg-background/5 px-2.5 text-[10px] font-bold tracking-wider text-accent-foreground uppercase"
									>
										{beat}
									</Badge>
								))}
							</div>
						</Card>
					</ScrollStaggerItem>
				</ScrollStaggerGrid>
			</div>
		</section>
	);
}

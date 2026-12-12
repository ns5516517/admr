"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
	BookOpen,
	Film,
	LineChart,
	Radio,
	Signpost,
	Tv,
	type LucideIcon,
} from "lucide-react";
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

type MediaChannel = {
	title: string;
	category: string;
	description: string;
	highlights: string;
	icon: LucideIcon;
	image: StaticImageData;
};

type AllocationPillar = {
	step: string;
	title: string;
	image: StaticImageData;
};

const mediaChannels: MediaChannel[] = [
	{
		title: "Television Advertising",
		category: "Broadcast",
		description:
			"Prime-time slots and high-TRP commercial ad placements across national, regional, and specialty TV channels with granular dayparting.",
		highlights: "NATIONAL • REGIONAL GEC • NEWS • SPORTS",
		icon: Tv,
		image: disImg,
	},
	{
		title: "Print Media Advertising",
		category: "Print",
		description:
			"Front-page jackets, full-page wraps, classifieds, and bespoke editorial inserts in top national dailies, financial journals, and lifestyle magazines.",
		highlights: "MAINLINE DAILIES • FINANCIAL PAPERS • MAGAZINES",
		icon: BookOpen,
		image: agencyImg,
	},
	{
		title: "Radio Campaigns",
		category: "Audio",
		description:
			"High-frequency audio spots, sponsored RJ mentions, time-check sponsorships, and on-air contests across FM networks in Tier 1, 2, and 3 cities.",
		highlights: "DRIVE-TIME FREQUENCIES • RJ INTEGRATIONS",
		icon: Radio,
		image: mediaImg,
	},
	{
		title: "Outdoor & Transit Media (OOH & DOOH)",
		category: "Outdoor",
		description:
			"Highway hoardings, digital billboard displays, airport departures/arrivals networks, metro pillar wraps, and transit bus integrations.",
		highlights: "AIRPORT MEDIA • DOOH BILLBOARDS • METRO FLEETS",
		icon: Signpost,
		image: whoWeAreImg,
	},
	{
		title: "Cinema Advertising",
		category: "Cinema",
		description:
			"Unmissable on-screen cinema spots (interval and pre-movie) and on-ground experiential concessions across major multiplexes (PVR, INOX, Cinépolis).",
		highlights: "MULTIPLEX CHAINS • ON-GROUND FOYER KIOSKS",
		icon: Film,
		image: disImg,
	},
	{
		title: "Digital Media Buying",
		category: "Exchange",
		description:
			"Data-driven ad exchange buys, guaranteed direct-to-publisher sponsorships, and algorithmic bid optimization across global DSP ecosystems.",
		highlights: "DIRECT PUBLISHER BUYS • DSP PROGRAMMATIC",
		icon: LineChart,
		image: markImg,
	},
];

const allocationPillars: AllocationPillar[] = [
	{
		step: "01.",
		title: "GEOGRAPHIC TARGETING",
		image: whoWeAreImg,
	},
	{
		step: "02.",
		title: "ARBITRAGE & NEGOTIATION",
		image: agencyImg,
	},
	{
		step: "03.",
		title: "DATA-DRIVEN MIX",
		image: markImg,
	},
	{
		step: "04.",
		title: "POST-CAMPAIGN VERIFICATION",
		image: mediaImg,
	},
];

export default function MediaPlanningShowcase() {
	const boxRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: boxRef,
		offset: ["start 92%", "start 40%"],
	});

	const bgOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
	const bgY = useTransform(scrollYProgress, [0, 0.35], [24, 0]);
	const textOpacity = useTransform(scrollYProgress, [0.22, 0.6], [0, 1]);
	const textY = useTransform(scrollYProgress, [0.22, 0.6], [14, 0]);

	return (
		<section
			aria-labelledby="media-planning-heading"
			className="bg-surface text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-10 px-3 md:gap-12 lg:gap-14">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="media-planning-heading"
							highlight="& Buying"
							highlightClassName="not-italic"
						>
							Media Planning
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Strategic media planning and buying to ensure maximum brand
							visibility, audience reach, and cost-effective advertising across
							both traditional and digital platforms.
						</p>
					</header>
				</ScrollReveal>

				<ScrollStaggerGrid className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-5 md:gap-6">
					{mediaChannels.map(
						(
							{ title, category, description, highlights, icon: Icon, image },
							index,
						) => (
							<ScrollStaggerItem
								key={title}
								index={index}
								total={mediaChannels.length}
								className="grid min-w-0"
							>
								<Card className="@container/media-card group flex h-full min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card p-4 shadow-xs ring-0 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-foreground/8 @min-[20rem]/media-card:p-5">
									<div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-muted">
										<Image
											src={image}
											alt={title}
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
											className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
										/>
									</div>

									<div className="flex items-center justify-between gap-2">
										<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
											<Icon aria-hidden="true" className="size-4" />
										</span>
										<Badge
											variant="outline"
											className="h-6 rounded-md border-border bg-surface px-2.5 text-[10px] font-bold tracking-wider text-accent-foreground uppercase"
										>
											{category}
										</Badge>
									</div>

									<div className="flex flex-1 flex-col gap-2">
										<h3 className="text-base leading-snug font-extrabold text-card-foreground @min-[20rem]/media-card:text-lg">
											{title}
										</h3>
										<p className="text-xs leading-relaxed text-accent-foreground @min-[20rem]/media-card:text-sm">
											{description}
										</p>
									</div>

									<p className="pt-1 text-[10px] font-bold tracking-wider text-primary uppercase">
										{highlights}
									</p>
								</Card>
							</ScrollStaggerItem>
						),
					)}
				</ScrollStaggerGrid>

				<motion.div
					ref={boxRef}
					style={
						prefersReducedMotion
							? undefined
							: { opacity: bgOpacity, y: bgY }
					}
					className="flex flex-col gap-6 rounded-2xl bg-page-banner p-5 shadow-sm sm:p-6 md:p-8"
				>
					<motion.div
						style={
							prefersReducedMotion
								? undefined
								: { opacity: textOpacity, y: textY }
						}
						className="flex flex-col gap-1.5"
					>
						<p className="font-mono text-[11px] font-bold tracking-widest text-accent-foreground uppercase">
							{"// Smarter Planning & Wider Reach"}
						</p>
						<h3 className="text-lg font-extrabold tracking-tight text-background sm:text-xl md:text-2xl">
							Strategic Media Allocation Architecture
						</h3>
					</motion.div>

					<ScrollStaggerGrid className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
						{allocationPillars.map(({ step, title, image }, index) => (
							<ScrollStaggerItem
								key={title}
								index={index}
								total={allocationPillars.length}
								yOffset={18}
								className="grid min-w-0"
							>
								<div className="group flex h-full flex-col gap-3 rounded-xl border border-background/10 bg-background/5 p-3 transition-colors hover:border-background/20 hover:bg-background/8">
									<div className="relative aspect-16/10 w-full overflow-hidden rounded-lg bg-muted">
										<Image
											src={image}
											alt={title}
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
											className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
										/>
									</div>
									<p className="text-xs font-extrabold tracking-wider text-primary uppercase">
										{step} {title}
									</p>
								</div>
							</ScrollStaggerItem>
						))}
					</ScrollStaggerGrid>
				</motion.div>
			</div>
		</section>
	);
}

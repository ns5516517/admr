"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
	ArrowLeftRight,
	FileText,
	MapPin,
	Megaphone,
	Monitor,
	MousePointerClick,
	Newspaper,
	PlaySquare,
	Tv,
	type LucideIcon,
} from "lucide-react";
import {
	ScrollReveal,
	ScrollStaggerGrid,
	ScrollStaggerItem,
} from "@/components/shared/scroll-stagger";
import SectionHeading from "@/components/shared/section-heading";
import agencyImg from "@/public/agency.webp";

type AwarenessCapability = {
	title: string;
	description: string;
	icon: LucideIcon;
};

const capabilities: AwarenessCapability[] = [
	{
		title: "Google Display (GDN)",
		description:
			"Massive global context network spanning 35M+ apps and sites.",
		icon: Monitor,
	},
	{
		title: "Taboola Native Placements",
		description:
			"Sponsored editorial recommendations on world-tier publisher domains.",
		icon: FileText,
	},
	{
		title: "Outbrain Discovery Feed",
		description:
			"High-engagement content discovery units targeted by interest graphs.",
		icon: Newspaper,
	},
	{
		title: "Programmatic Ad Exchanges",
		description:
			"RTB algorithmic purchases with sub-second floor price arbitration.",
		icon: ArrowLeftRight,
	},
	{
		title: "Display & Interactive Banners",
		description: "Dynamic HTML5 creatives engineered for high CTR recall.",
		icon: MousePointerClick,
	},
	{
		title: "YouTube Brand Lift",
		description: "Non-skippable bumper flights and high-reach mastheads.",
		icon: PlaySquare,
	},
	{
		title: "OTT & Connected TV (CTV)",
		description:
			"Prime streaming video spots across premium OTT apps and Smart TVs.",
		icon: Tv,
	},
	{
		title: "Geofencing Real-Time Reach",
		description:
			"Real-world physical venue radius targeting with millimeter accuracy.",
		icon: MapPin,
	},
];

export default function BrandAwarenessShowcase() {
	const boxRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: boxRef,
		offset: ["start 92%", "start 35%"],
	});

	// 1. Dark container background reveals first
	const bgOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
	const bgY = useTransform(scrollYProgress, [0, 0.3], [24, 0]);

	// 2. Showcase image reveals next
	const imageOpacity = useTransform(scrollYProgress, [0.22, 0.58], [0, 1]);
	const imageScale = useTransform(scrollYProgress, [0.22, 0.58], [0.97, 1]);

	// 3. Sub-heading text reveals after the image
	const textOpacity = useTransform(scrollYProgress, [0.46, 0.78], [0, 1]);
	const textY = useTransform(scrollYProgress, [0.46, 0.78], [14, 0]);

	return (
		<section
			aria-labelledby="brand-awareness-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="brand-awareness-heading"
							highlight="Marketing"
							highlightClassName="not-italic"
						>
							Brand Awareness
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Build a brand your audience recognises and remembers. Reach the
							right people across display, video and connected TV with campaigns
							that inspire lasting recall.
						</p>
					</header>
				</ScrollReveal>

				<motion.div
					ref={boxRef}
					style={
						prefersReducedMotion
							? undefined
							: { opacity: bgOpacity, y: bgY }
					}
					className="flex flex-col gap-6 rounded-2xl bg-page-banner p-4 shadow-sm sm:p-6 md:p-8"
				>
					<motion.div
						style={
							prefersReducedMotion
								? undefined
								: { opacity: imageOpacity, scale: imageScale }
						}
						className="relative aspect-16/8 w-full max-h-126.5 overflow-hidden rounded-xl bg-muted"
					>
						<Image
							src={agencyImg}
							alt="Brand awareness creative workspace and campaign planning"
							fill
							sizes="(max-width: 1280px) 100vw, 1280px"
							className="object-cover"
						/>
					</motion.div>

					<motion.div
						style={
							prefersReducedMotion
								? undefined
								: { opacity: textOpacity, y: textY }
						}
						className="flex items-center gap-3"
					>
						<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald/15 text-emerald-400">
							<Megaphone aria-hidden="true" className="size-4" />
						</span>
						<h3 className="text-base font-extrabold tracking-tight text-background sm:text-lg md:text-xl">
							Branding &amp; Awareness Marketing
						</h3>
					</motion.div>

					<ScrollStaggerGrid className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
						{capabilities.map(({ title, description, icon: Icon }, index) => (
							<ScrollStaggerItem
								key={title}
								index={index}
								total={capabilities.length}
								yOffset={18}
								className="grid min-w-0"
							>
								<div className="flex items-start gap-3.5 rounded-xl border border-background/10 bg-background/5 p-4 transition-colors hover:border-background/20 hover:bg-background/8">
									<span className="grid size-9 shrink-0 place-items-center rounded-lg border border-emerald/25 bg-emerald/15 text-emerald-400">
										<Icon aria-hidden="true" className="size-4" />
									</span>
									<div className="flex min-w-0 flex-col gap-1">
										<h4 className="text-sm font-bold text-background">
											{title}
										</h4>
										<p className="text-xs leading-relaxed text-accent/70">
											{description}
										</p>
									</div>
								</div>
							</ScrollStaggerItem>
						))}
					</ScrollStaggerGrid>
				</motion.div>
			</div>
		</section>
	);
}

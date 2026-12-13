"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
	Armchair,
	Compass,
	Handshake,
	QrCode,
	Radio,
	Sparkles,
	Video,
	type LucideIcon,
} from "lucide-react";
import {
	ScrollReveal,
	ScrollStaggerGrid,
	ScrollStaggerItem,
} from "@/components/shared/scroll-stagger";
import SectionHeading from "@/components/shared/section-heading";
import agencyImg from "@/public/agency.webp";
import { cn } from "cn";

type EventHighlight = {
	title: string;
	description: string;
	icon: LucideIcon;
	tone: "primary" | "emerald";
};

const eventHighlights: EventHighlight[] = [
	{
		title: "Zero-Queue QR Check-In",
		description:
			"Instant RFID badge printing and mobile wallet pass verification at arrival.",
		icon: QrCode,
		tone: "primary",
	},
	{
		title: "VIP Red-Carpet & Gala Dinner",
		description:
			"Black-tie networking evening with national press and C-suite honorees.",
		icon: Sparkles,
		tone: "primary",
	},
	{
		title: "Reserved Keynote Seating",
		description:
			"Priority front-row sightlines for VIP delegates and corporate table guests.",
		icon: Armchair,
		tone: "primary",
	},
	{
		title: "Interactive Brand Pavilions",
		description:
			"Hands-on LED product walls, AR demos, and live creator studios.",
		icon: Radio,
		tone: "primary",
	},
	{
		title: "1-on-1 Delegate Matchmaking",
		description:
			"Pre-book private lounge meetings with speakers, investors, and partners.",
		icon: Handshake,
		tone: "primary",
	},
	{
		title: "On-Demand 4K Replays",
		description:
			"Every pass includes instant access to recorded sessions and speaker decks.",
		icon: Video,
		tone: "primary",
	},
];

export default function EventsManagementShowcase({className}:{className?:string}) {
	const boxRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: boxRef,
		offset: ["start 92%", "start 35%"],
	});

	const bgOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
	const bgY = useTransform(scrollYProgress, [0, 0.3], [24, 0]);
	const imageOpacity = useTransform(scrollYProgress, [0.22, 0.58], [0, 1]);
	const imageScale = useTransform(scrollYProgress, [0.22, 0.58], [0.97, 1]);
	const textOpacity = useTransform(scrollYProgress, [0.46, 0.78], [0, 1]);
	const textY = useTransform(scrollYProgress, [0.46, 0.78], [14, 0]);

	return (
		<section
			aria-labelledby="events-inspire-heading"
			className=	"bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="events-inspire-heading"
							highlight="That Inspire"
							highlightClassName="not-italic"
						>
							Events
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Everything delegates, speakers, and sponsors need—from zero-queue
							QR check-in to executive gala lounges and live media syndication.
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
					className={cn("flex flex-col gap-6 rounded-2xl bg-page-banner p-4 shadow-sm sm:p-6 md:p-8", className)}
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
							alt="Leadership summit keynote stage and corporate audience"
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
						<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald/15 text-emerald">
							<Compass aria-hidden="true" className="size-4" />
						</span>
						<h3 className="text-base font-extrabold tracking-tight text-background sm:text-lg md:text-xl">
							Attendee &amp; Gala Experience Highlights
						</h3>
					</motion.div>

					<ScrollStaggerGrid className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
						{eventHighlights.map(
							({ title, description, icon: Icon, tone }, index) => (
								<ScrollStaggerItem
									key={title}
									index={index}
									total={eventHighlights.length}
									yOffset={18}
									className="grid min-w-0"
								>
									<div className="flex items-start gap-3.5 rounded-xl border border-background/10 bg-background/5 p-4 transition-colors hover:border-background/20 hover:bg-background/8">
										<span
											className={
												tone === "emerald"
													? "grid size-9 shrink-0 place-items-center rounded-lg border border-emerald/25 bg-emerald/15 text-emerald"
													: "grid size-9 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/15 text-primary"
											}
										>
											<Icon aria-hidden="true" className="size-4" />
										</span>
										<div className="flex min-w-0 flex-col gap-1">
											<h4 className="text-sm font-bold text-background">
												{title}
											</h4>
											<p className="text-xs leading-relaxed text-accent/60">
												{description}
											</p>
										</div>
									</div>
								</ScrollStaggerItem>
							),
						)}
					</ScrollStaggerGrid>
				</motion.div>
			</div>
		</section>
	);
}

"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
	BarChart3,
	ClipboardList,
	ShieldCheck,
	Users,
	Video,
	type LucideIcon,
} from "lucide-react";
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

type InfluencerService = {
	title: string;
	description: string;
	icon: LucideIcon;
	image: StaticImageData;
};

type CelebrityPillar = {
	title: string;
	description: string;
	image: StaticImageData;
};

const influencerServices: InfluencerService[] = [
	{
		title: "Influencer Collaborations",
		description:
			"Partnering with nano, micro, macro, and celebrity creators selected via algorithmic engagement analysis rather than vanity follower counts.",
		icon: Users,
		image: mediaImg,
	},
	{
		title: "Creator Partnerships",
		description:
			"Structuring long-term brand ambassador arrangements that build compounding trust & authentic organic product integration.",
		icon: ShieldCheck,
		image: whoWeAreImg,
	},
	{
		title: "Campaign Planning & Execution",
		description:
			"End-to-end campaign architecture: creator briefs, rate negotiations, strict contract compliance, FTC/ASCI disclosures, and timeline controls.",
		icon: ClipboardList,
		image: agencyImg,
	},
	{
		title: "Content Creation & Promotions",
		description:
			"High-engagement short-form reels, authentic stories, unboxing narratives, and experiential co-creations engineered for viral shareability.",
		icon: Video,
		image: disImg,
	},
	{
		title: "Performance Tracking & ROI Attribution",
		description:
			"Real-time UTM parameter tracking, reach verification, engagement benchmark ratios, and coupon-code sales attribution reports.",
		icon: BarChart3,
		image: markImg,
	},
];

const celebrityPillars: CelebrityPillar[] = [
	{
		title: "Strategic Celebrity Matchmaking",
		description:
			"Evaluating psychographic brand alignment, category exclusivity, and audience overlap to identify the ideal public ambassador.",
		image: whoWeAreImg,
	},
	{
		title: "Contract & Rights Structuring",
		description:
			"Legal negotiation covering TVC usage rights, digital usage windows, OOH hoarding rights, social posts, and mandatory PR appearances.",
		image: agencyImg,
	},
	{
		title: "Campaign Orchestration",
		description:
			"Seamless turnkey coordination across high-production TVC shoots, launch events, meet-and-greets, and 360° collateral blitzes.",
		image: disImg,
	},
];

export default function CelebrityInfluencerShowcase() {
	const darkBoxRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: darkBoxRef,
		offset: ["start 92%", "start 45%"],
	});

	const bgOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
	const bgY = useTransform(scrollYProgress, [0, 0.35], [24, 0]);
	const textOpacity = useTransform(scrollYProgress, [0.22, 0.65], [0, 1]);
	const textY = useTransform(scrollYProgress, [0.22, 0.65], [14, 0]);

	return (
		<section
			aria-labelledby="celebrity-influencer-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-10 px-3 md:gap-12 lg:gap-14">
				<ScrollReveal>
					<header className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
						<SectionHeading
							as="h2"
							id="celebrity-influencer-heading"
							highlight="Celebrity Endorsements"
							highlightClassName="not-italic block"
						>
							Influencer Marketing &amp;
						</SectionHeading>
						<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
							Connecting brands with influential creators and top-tier
							celebrities to build authentic stories, strengthen audience trust,
							and amplify brand reach.
						</p>
					</header>
				</ScrollReveal>

				<div className="flex flex-col gap-6 rounded-2xl border border-border/50 bg-surface/60 p-5 sm:p-6 md:p-8">
					<ScrollReveal>
						<h3 className="text-lg font-extrabold tracking-tight text-foreground md:text-xl">
							Influencer Marketing Services
						</h3>
					</ScrollReveal>

					<ScrollStaggerGrid className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13.5rem),1fr))] gap-4">
						{influencerServices.map(
							({ title, description, icon: Icon, image }, index) => (
								<ScrollStaggerItem
									key={title}
									index={index}
									total={influencerServices.length}
									className="grid min-w-0"
								>
									<Card className="@container/inf-card group flex h-full min-w-0 flex-col gap-3.5 overflow-hidden rounded-xl border border-border/70 bg-card p-4 shadow-xs ring-0 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-foreground/8">
										<div className="flex items-start gap-2">
											<Icon
												aria-hidden="true"
												className="mt-0.5 size-4 shrink-0 text-primary"
											/>
											<h4 className="text-sm leading-snug font-extrabold text-card-foreground">
												{title}
											</h4>
										</div>

										<div className="relative aspect-5/4 w-full overflow-hidden rounded-lg bg-muted">
											<Image
												src={image}
												alt={title}
												fill
												sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
												className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
											/>
										</div>

										<p className="text-xs leading-relaxed text-accent-foreground">
											{description}
										</p>
									</Card>
								</ScrollStaggerItem>
							),
						)}
					</ScrollStaggerGrid>
				</div>

				<motion.div
					ref={darkBoxRef}
					style={
						prefersReducedMotion
							? undefined
							: { opacity: bgOpacity, y: bgY }
					}
					className="flex flex-col gap-8 rounded-2xl bg-page-banner p-5 shadow-sm sm:p-6 md:p-8 lg:p-10"
				>
					<motion.header
						style={
							prefersReducedMotion
								? undefined
								: { opacity: textOpacity, y: textY }
						}
						className="mx-auto flex max-w-xl flex-col items-center gap-2.5 text-center"
					>
						<h3 className="text-xl leading-tight font-extrabold tracking-tight text-background sm:text-2xl md:text-3xl">
							Celebrity Management
							<span className="block">&amp; Endorsement</span>
						</h3>
						<p className="text-pretty text-xs leading-relaxed text-accent-foreground sm:text-sm">
							Connecting brands with the right public icons to build instant
							stature, establish institutional trust, and command unyielding
							consumer mindshare.
						</p>
					</motion.header>

					<ScrollStaggerGrid className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-4 md:gap-5">
						{celebrityPillars.map(({ title, description, image }, index) => (
							<ScrollStaggerItem
								key={title}
								index={index}
								total={celebrityPillars.length}
								yOffset={18}
								className="grid min-w-0"
							>
								<div className="group flex h-full flex-col gap-4 rounded-xl border border-background/10 bg-background/5 p-5 transition-colors hover:border-background/20 hover:bg-background/8">
									<h4 className="text-sm font-extrabold text-background sm:text-base">
										{title}
									</h4>

									<div className="relative aspect-16/10 w-full overflow-hidden rounded-lg bg-muted">
										<Image
											src={image}
											alt={title}
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
											className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
										/>
									</div>

									<p className="text-xs leading-relaxed text-accent-foreground sm:text-sm">
										{description}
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

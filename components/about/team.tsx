"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
	type MotionValue,
} from "motion/react";
import TeamCard, { type TeamMember } from "./team-card";
import rajeshwarImg from "@/public/team/rajeshwar-verma.jpg";
import ananyaImg from "@/public/team/ananya-deshmukh.jpg";
import vikramadityaImg from "@/public/team/vikramaditya-nair.jpg";
import meeraImg from "@/public/team/meera-kapoor.jpg";

const desktopMediaQuery = "(min-width: 64rem)";
const subscribeDesktop = (callback: () => void) => {
	const media = window.matchMedia(desktopMediaQuery);
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
};
const isDesktopViewport = () => window.matchMedia(desktopMediaQuery).matches;
const serverDesktopViewport = () => false;

const teamMembers: TeamMember[] = [
	{
		name: "Rajeshwar Verma",
		role: "Managing Director",
		bio: "Leads enterprise client partnerships and integrated multi-market media strategy across India.",
		image: rajeshwarImg,
	},
	{
		name: "Ananya Deshmukh",
		role: "Head of Digital & Media",
		bio: "Directs performance marketing, omnichannel media buying, and data-backed attribution systems.",
		image: ananyaImg,
	},
	{
		name: "Vikramaditya Nair",
		role: "Creative Director",
		bio: "Shapes brand architecture, visual identity systems, and high-impact multi-format campaigns.",
		image: vikramadityaImg,
	},
	{
		name: "Meera Kapoor",
		role: "Head of PR & Events",
		bio: "Oversees public relations, celebrity collaborations, and large-scale corporate brand activations.",
		image: meeraImg,
	},
];

function DesktopStaggerCard({
	index,
	progress,
	children,
}: {
	index: number;
	progress: MotionValue<number>;
	children: ReactNode;
}) {
	const prefersReducedMotion = useReducedMotion();
	const start = index * 0.14;
	const end = Math.min(start + 0.48, 1);
	const opacity = useTransform(progress, [start, end], [0, 1]);
	const y = useTransform(progress, [start, end], [24, 0]);

	return (
		<motion.div
			className="grid min-w-0"
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

function CompactScrollTeamCard({ children }: { children: ReactNode }) {
	const cardRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: cardRef,
		offset: ["start 92%", "start 60%"],
	});
	const opacity = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
	const y = useTransform(scrollYProgress, [0, 0.85], [22, 0]);

	return (
		<motion.div
			ref={cardRef}
			className="grid min-w-0"
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

export default function Team() {
	const headerRef = useRef<HTMLElement>(null);
	const gridRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const isDesktop = useSyncExternalStore(
		subscribeDesktop,
		isDesktopViewport,
		serverDesktopViewport,
	);

	const { scrollYProgress: headerProgress } = useScroll({
		target: headerRef,
		offset: ["start 92%", "start 60%"],
	});
	const headerOpacity = useTransform(headerProgress, [0, 0.85], [0, 1]);
	const headerY = useTransform(headerProgress, [0, 0.85], [18, 0]);

	const { scrollYProgress: gridProgress } = useScroll({
		target: gridRef,
		offset: ["start 92%", "start 42%"],
	});

	return (
		<section
			aria-labelledby="team-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<motion.header
					ref={headerRef}
					style={
						prefersReducedMotion
							? undefined
							: { opacity: headerOpacity, y: headerY }
					}
					className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center"
				>
					<p className="text-xs font-extrabold tracking-widest text-secondary uppercase">
						Leadership &amp; Specialists
					</p>
					<h2
						id="team-heading"
						className="text-2xl leading-tight font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl xl:text-5xl"
					>
						Meet Our Team
					</h2>
					<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
						Experienced strategists, creative directors, and media specialists
						driving integrated growth for our partners.
					</p>
				</motion.header>

				<div
					ref={gridRef}
					className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-5 md:gap-6"
				>
					{teamMembers.map((member, index) =>
						isDesktop ? (
							<DesktopStaggerCard
								key={member.name}
								index={index}
								progress={gridProgress}
							>
								<TeamCard {...member} />
							</DesktopStaggerCard>
						) : (
							<CompactScrollTeamCard key={member.name}>
								<TeamCard {...member} />
							</CompactScrollTeamCard>
						),
					)}
				</div>
			</div>
		</section>
	);
}

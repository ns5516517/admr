"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import SectionHeading from "@/components/shared/section-heading";
import whoWeAreImg from "@/public/who-we-are.jpg";

export default function WhoWeAre() {
	const sectionRef = useRef<HTMLElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();

	const { scrollYProgress: textProgress } = useScroll({
		target: sectionRef,
		offset: ["start 95%", "start 55%"],
	});
	const { scrollYProgress: imageProgress } = useScroll({
		target: imageRef,
		offset: ["start 95%", "start 50%"],
	});

	const headingOpacity = useTransform(textProgress, [0, 0.55], [0, 1]);
	const headingY = useTransform(textProgress, [0, 0.55], [20, 0]);
	const bodyOpacity = useTransform(textProgress, [0.2, 0.85], [0, 1]);
	const bodyY = useTransform(textProgress, [0.2, 0.85], [20, 0]);
	const imgOpacity = useTransform(imageProgress, [0, 0.85], [0, 1]);
	const imgY = useTransform(imageProgress, [0, 0.85], [24, 0]);
	const imgScale = useTransform(imageProgress, [0, 1], [0.98, 1]);

	return (
		<section
			ref={sectionRef}
			aria-labelledby="who-we-are-heading"
			className="relative bg-surface text-foreground pt-10 md:pt-14 lg:pt-16 xl:pt-20"
		>
			<div className="container relative mx-auto flex flex-col items-center gap-8 px-3 md:gap-10 lg:gap-12">
				<div className="flex max-w-3xl flex-col items-center gap-4 text-center">
					<motion.div
						style={
							prefersReducedMotion
								? undefined
								: { opacity: headingOpacity, y: headingY }
						}
					>
						<SectionHeading as="h1" id="who-we-are-heading" highlight="Are">
							Who We
						</SectionHeading>
					</motion.div>
					<motion.p
						style={
							prefersReducedMotion
								? undefined
								: { opacity: bodyOpacity, y: bodyY }
						}
						className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base"
					>
						ADMR Technologies is an integrated media and marketing solutions
						company providing end-to-end services across Digital Marketing,
						Branding Strategy &amp; Creatives, Media Planning &amp; Buying, Public
						Relation, Influencer &amp; Celebrity Marketing and Event Management.
						Our objective is to help brands, businesses and organizations
						strengthen their market presence, reach the right audience, maximize
						advertising investments and build a strong brand identity through
						strategic planning and effective execution.
					</motion.p>
				</div>

				<motion.div
					ref={imageRef}
					style={
						prefersReducedMotion
							? undefined
							: { opacity: imgOpacity, y: imgY, scale: imgScale }
					}
					className="relative aspect-16/6 w-full overflow-hidden rounded-t-xl border border-border bg-muted shadow-sm"
				>
					<Image
						src={whoWeAreImg}
						alt="ADMR Technologies leadership and strategy team"
						fill
						sizes="(max-width: 1280px) 100vw, 1280px"
						className="object-cover"
						priority
					/>
				</motion.div>
			</div>
		</section>
	);
}

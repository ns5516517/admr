"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CheckCircle2, Download, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import brochureCtaBg from "@/public/brochure-cta-bg.jpg";
import { cn } from "cn";

export type BrochureCtaProps = {
	className?: string;
	badge?: string;
	heading?: string;
	description?: string;
	emailPlaceholder?: string;
	buttonLabel?: string;
};

export default function BrochureCta({
	className,
	badge = "2026 Product Brochure & Newsletter",
	heading = "Download our brochure & stay updated",
	description = "Get our complete overview PDF straight to your inbox and subscribe to our newsletter for product releases, insights, and key announcements.",
	emailPlaceholder = "Enter your email address",
	buttonLabel = "Subscribe & Download",
}: BrochureCtaProps) {
	const [email, setEmail] = useState("");
	const [submitted, setSubmitted] = useState(false);

	const sectionRef = useRef<HTMLElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start 92%", "start 35%"],
	});

	// Background image reveals in parallel across the full scroll range
	const imageOpacity = useTransform(scrollYProgress, [0, 0.85], [0.2, 1]);
	const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);
	const imageX = useTransform(scrollYProgress, [0, 1], [28, 0]);

	// Left-side content reveals line by line in parallel with the image
	const badgeOpacity = useTransform(scrollYProgress, [0, 0.32], [0, 1]);
	const badgeY = useTransform(scrollYProgress, [0, 0.32], [16, 0]);

	const headingOpacity = useTransform(scrollYProgress, [0.16, 0.5], [0, 1]);
	const headingY = useTransform(scrollYProgress, [0.16, 0.5], [18, 0]);

	const descOpacity = useTransform(scrollYProgress, [0.32, 0.68], [0, 1]);
	const descY = useTransform(scrollYProgress, [0.32, 0.68], [18, 0]);

	const formOpacity = useTransform(scrollYProgress, [0.48, 0.88], [0, 1]);
	const formY = useTransform(scrollYProgress, [0.48, 0.88], [18, 0]);

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!email.trim()) return;
		setSubmitted(true);
		setEmail("");
	}

	return (
		<section
			ref={sectionRef}
			aria-labelledby="brochure-cta-heading"
			className={cn(
				"relative overflow-hidden bg-surface text-foreground py-12 md:py-16 lg:py-20",
				className,
			)}
		>
			<motion.div
				aria-hidden="true"
				style={
					prefersReducedMotion
						? undefined
						: { opacity: imageOpacity, scale: imageScale, x: imageX }
				}
				className="pointer-events-none absolute inset-0"
			>
				<Image
					src={brochureCtaBg}
					alt=""
					fill
					sizes="100vw"
					quality={100}
					unselectable="off"
					unoptimized
					priority
					className="object-cover object-right select-none"
				/>
			</motion.div>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/85 via-background/60 to-transparent lg:hidden"
			/>

			<div className="container relative mx-auto px-3">
				<div className="flex max-w-xl flex-col items-start gap-4">
					<motion.div
						style={
							prefersReducedMotion
								? undefined
								: { opacity: badgeOpacity, y: badgeY }
						}
					>
						<Badge
							variant="outline"
							className="h-7 gap-1.5 rounded-full border-border/60 bg-card/90 px-3 text-xs font-semibold text-foreground shadow-xs backdrop-blur-xs"
						>
							<FileText
								aria-hidden="true"
								className="size-3.5 text-secondary"
							/>
							{badge}
						</Badge>
					</motion.div>

					<motion.h2
						id="brochure-cta-heading"
						style={
							prefersReducedMotion
								? undefined
								: { opacity: headingOpacity, y: headingY }
						}
						className="text-2xl leading-tight font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl"
					>
						{heading}
					</motion.h2>

					<motion.p
						style={
							prefersReducedMotion
								? undefined
								: { opacity: descOpacity, y: descY }
						}
						className="max-w-lg text-pretty text-sm leading-relaxed text-accent-foreground md:text-base"
					>
						{description}
					</motion.p>

					<motion.form
						onSubmit={handleSubmit}
						style={
							prefersReducedMotion
								? undefined
								: { opacity: formOpacity, y: formY }
						}
						className="mt-2 w-full max-w-lg"
					>
						<InputGroup className="h-auto min-h-14 w-full flex-wrap rounded-2xl border-border/70 bg-card p-1.5 shadow-sm sm:flex-nowrap">
							<InputGroupInput
								type="email"
								required
								value={email}
								onChange={(event) => {
									setEmail(event.target.value);
									if (submitted) setSubmitted(false);
								}}
								placeholder={emailPlaceholder}
								aria-label={emailPlaceholder}
								className="h-11 min-w-44 px-3.5 text-sm text-foreground placeholder:text-muted-foreground"
							/>
							<InputGroupAddon
								align="inline-end"
								className="w-full p-0 sm:w-auto sm:pr-0"
							>
								<Button
									type="submit"
									variant="secondary"
									size="xl"
									className="w-full shrink-0 rounded-xl px-5 font-bold sm:w-auto"
								>
									<Download aria-hidden="true" data-icon="inline-start" />
									{buttonLabel}
								</Button>
							</InputGroupAddon>
						</InputGroup>
					</motion.form>

					{submitted && (
						<p
							role="status"
							className="flex items-center gap-1.5 text-xs font-semibold text-success"
						>
							<CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
							Thanks! Check your inbox for the 2026 Product Brochure.
						</p>
					)}
				</div>
			</div>
		</section>
	);
}

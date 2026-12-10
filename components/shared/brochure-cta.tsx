"use client";

import Image from "next/image";
import { useState } from "react";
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

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!email.trim()) return;
		setSubmitted(true);
		setEmail("");
	}

	return (
		<section
			aria-labelledby="brochure-cta-heading"
			className={cn(
				"relative overflow-hidden bg-surface text-foreground py-12 md:py-16 lg:py-20",
				className,
			)}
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
				className="pointer-events-none object-cover object-right select-none"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/85 via-background/60 to-transparent lg:hidden"
			/>

			<div className="container relative mx-auto px-3">
				<div className="flex max-w-xl flex-col items-start gap-4">
					<Badge
						variant="outline"
						className="h-7 gap-1.5 rounded-full border-border/60 bg-card/90 px-3 text-xs font-semibold text-foreground shadow-xs backdrop-blur-xs"
					>
						<FileText aria-hidden="true" className="size-3.5 text-secondary" />
						{badge}
					</Badge>

					<h2
						id="brochure-cta-heading"
						className="text-2xl leading-tight font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl"
					>
						{heading}
					</h2>

					<p className="max-w-lg text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
						{description}
					</p>

					<form onSubmit={handleSubmit} className="mt-2 w-full max-w-lg">
						<InputGroup className="h-auto min-h-14 w-full flex-wrap rounded-2xl border-border/70 bg-card p-1.5 sm:flex-nowrap">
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
					</form>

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

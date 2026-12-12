"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "cn";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export type FaqItem = {
	id: string;
	question: string;
	answer: string;
};

export type FaqProps = {
	className?: string;
	heading: string;
	highlight?: string;
	items: FaqItem[];
	card: {
		title: string;
		description: string;
		actionLabel: string;
		actionHref: string;
	};
};

function FaqScrollBlock({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const blockRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: blockRef,
		offset: ["start 92%", "start 65%"],
	});
	const opacity = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
	const y = useTransform(scrollYProgress, [0, 0.85], [16, 0]);

	return (
		<motion.div
			ref={blockRef}
			className={className}
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

export default function Faq({
	className,
	heading,
	highlight,
	items,
	card,
}: FaqProps) {
	return (
		<section
			aria-labelledby="faq-heading"
			className={cn(
				"bg-surface text-foreground py-12 md:py-16 lg:py-20",
				className,
			)}
		>
			<div className="container mx-auto grid items-start gap-8 px-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12 xl:gap-16">
				<aside className="lg:sticky lg:top-8">
					<FaqScrollBlock>
						<Card className="@container/faq-card flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-6 text-center shadow-xs sm:p-8">
							<svg
								width="56"
								height="52"
								viewBox="0 0 56 52"
								fill="none"
								aria-hidden="true"
								className="shrink-0"
							>
								<path
									d="M10 4H46C49.3137 4 52 6.68629 52 10V32C52 35.3137 49.3137 38 46 38H29L18 48V38H10C6.68629 38 4 35.3137 4 32V10C4 6.68629 6.68629 4 10 4Z"
									stroke="var(--emerald)"
									strokeWidth="3.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M16 17H40"
									stroke="var(--primary)"
									strokeWidth="3.5"
									strokeLinecap="round"
								/>
								<path
									d="M16 25H30"
									stroke="var(--primary)"
									strokeWidth="3.5"
									strokeLinecap="round"
								/>
							</svg>

							<div className="flex flex-col gap-2">
								<h3 className="text-lg font-extrabold text-card-foreground @min-[18rem]/faq-card:text-xl">
									{card.title}
								</h3>
								<p className="text-xs leading-relaxed text-accent-foreground @min-[18rem]/faq-card:text-sm">
									{card.description}
								</p>
							</div>

							<Button
								size="xl"
								nativeButton={false}
								render={<Link href={card.actionHref} />}
								className="mt-1 w-full rounded-xl bg-emerald font-bold text-emerald-foreground hover:bg-emerald/90"
							>
								{card.actionLabel}
							</Button>
						</Card>
					</FaqScrollBlock>
				</aside>

				<div className="flex min-w-0 flex-col gap-6 md:gap-8">
					<FaqScrollBlock>
						<h2
							id="faq-heading"
							className="text-3xl leading-[1.1] font-extrabold tracking-tight text-emerald md:text-4xl lg:text-5xl"
						>
							{heading}
							{highlight && (
								<>
									{" "}
									<span className="text-primary">{highlight}</span>
								</>
							)}
						</h2>
					</FaqScrollBlock>

					<Accordion
						defaultValue={items[0] ? [items[0].id] : []}
						className="gap-3 overflow-visible rounded-none border-0"
					>
						{items.map((item) => (
							<FaqScrollBlock key={item.id}>
								<AccordionItem
									value={item.id}
									className="rounded-xl border border-transparent bg-card shadow-xs transition-colors data-open:border-emerald data-open:bg-card"
								>
									<AccordionTrigger className="items-center px-5 py-4 text-sm font-bold text-card-foreground hover:no-underline sm:text-base [&>[data-slot=accordion-trigger-icon]]:hidden">
										<span>{item.question}</span>
										<Plus
											aria-hidden="true"
											className="size-4 shrink-0 text-emerald transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45"
										/>
									</AccordionTrigger>
									<AccordionContent className="px-5 text-xs leading-relaxed text-accent-foreground sm:text-sm">
										{item.answer}
									</AccordionContent>
								</AccordionItem>
							</FaqScrollBlock>
						))}
					</Accordion>
				</div>
			</div>
		</section>
	);
}

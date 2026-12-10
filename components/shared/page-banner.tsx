import Link from "next/link";
import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type PageBannerAction = Omit<
	ComponentProps<typeof Button>,
	"children"
> & {
	label: string;
	href?: string;
	icon?: LucideIcon;
};

export type PageBannerProps = {
	className?: string;
	displayTitle: string;
	badge?: {
		label: string;
		className?: string;
	};
	heading?: string;
	highlight?: string;
	description?: string;
	actions?: PageBannerAction[];
};

export default function PageBanner({
	className,
	displayTitle,
	badge,
	heading,
	highlight,
	description,
	actions,
}: PageBannerProps) {
	const isVisible =
		Boolean(badge) ||
		Boolean(heading) ||
		Boolean(highlight) ||
		Boolean(description) ||
		Boolean(actions);
	return (
		<section
			className={cn(
				"relative overflow-clip bg-page-banner text-foreground pb-10 md:pb-14 lg:pb-16 xl:pb-20 pt-20 2xl:py-24",
				className,
			)}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 left-1/2 size-120 translate-x-[-65%] -translate-y-1/2 rounded-full bg-primary/1 blur-[140px]"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 left-1/2 size-110 translate-x-[-25%] -translate-y-1/2 rounded-full bg-secondary/1 blur-[140px]"
			/>

			<div className="container relative mx-auto flex flex-col items-center gap-6 px-3 text-center">
				<p className="text-3xl font-extrabold tracking-tight text-tertiary uppercase sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
					{displayTitle}
				</p>
				{isVisible && (
					<>
						{badge && (
							<Badge
								variant="secondary"
								className={cn(
									"h-8 gap-2 px-4 text-xs font-bold tracking-widest uppercase",
									badge.className,
								)}
							>
								<span
									aria-hidden="true"
									className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"
								/>
								{badge.label}
							</Badge>
						)}

						<div className="flex flex-col items-center gap-4">
							{heading && (
								<h1 className="max-w-4xl text-balance text-2xl leading-tight font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
									{heading}
									{highlight && (
										<>
											{" "}
											<span className="text-primary">{highlight}</span>
										</>
									)}
								</h1>
							)}
							{description && (
								<p className="max-w-2xl text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
									{description}
								</p>
							)}
						</div>

						{actions && actions.length > 0 && (
							<div className="flex flex-wrap items-center justify-center gap-3 pt-1">
								{actions.map(
									({
										label,
										href,
										icon: Icon,
										variant = "default",
										size = "xl",
										className: actionClassName,
										...buttonProps
									}) => (
										<Button
											key={label}
											variant={variant}
											size={size}
											nativeButton={!href}
											render={href ? <Link href={href} /> : undefined}
											className={cn("rounded-lg font-bold", actionClassName)}
											{...buttonProps}
										>
											{label}
											{Icon && (
												<Icon aria-hidden="true" data-icon="inline-end" />
											)}
										</Button>
									),
								)}
							</div>
						)}
					</>
				)}
			</div>
		</section>
	);
}

import Link from "next/link";
import React, { ComponentProps } from "react";
import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

type SectionHeaderButtonProps = ComponentProps<typeof Button> & {
	href?: string;
	label?: string;
};

type SectionHeaderProps = {
	className?: string;
	title: {
		label: string;
		div?: ComponentProps<"div">;
	};
	description?: {
		label: string;
		p?: ComponentProps<"p">;
	};
	button?: SectionHeaderButtonProps;
};

const SectionHeader = ({
	title,
	button,
	className,
	description,
}: SectionHeaderProps) => {
	const { className: titleClass, ...titleProps } = title.div ?? {};
	const { className: descClass, ...descriptionProps } = description?.p ?? {};
	const {
		variant = "link",
		size = "default",
		className: buttonClass,
		href,
		label = "Scale Performance",
		...buttonProps
	} = button ?? {};
	return (
		<div
			data-section-stack-header=""
			className={cn("flex gap-3 justify-between flex-wrap", className)}
		>
			<div className="flex flex-col">
				<div data-section-title-slot="">
					<div
						data-section-title=""
						className={cn(
							"font-normal text-foreground 2xl:text-6xl xl:text-5xl lg:text-4xl md:text-3xl text-2xl",
							titleClass,
						)}
						{...titleProps}
					>
						{title.label}
					</div>
				</div>
				{description?.label && (
					<p
						className={cn(
							"md:text-base text-sm font-normal text-accent-foreground max-w-175",
							descClass,
						)}
						{...descriptionProps}
					>
						{description.label}
					</p>
				)}
			</div>
			<div data-section-action-slot="" className="flex shrink-0 self-start">
				<Button
					data-section-action=""
					className={cn(
						"xl:text-2xl md:text-xl text-lg font-bold",
						buttonClass,
					)}
					variant={variant}
					size={size}
					nativeButton={!href}
					render={href ? <Link href={href} /> : undefined}
					{...buttonProps}
				>
					{label}
					<ArrowUpRight aria-hidden="true" />
				</Button>
			</div>
		</div>
	);
};

export default SectionHeader;

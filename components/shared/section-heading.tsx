import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

export type SectionHeadingProps = Omit<ComponentProps<"h2">, "children"> & {
	as?: HeadingTag;
	children: ReactNode;
	highlight?: string;
	highlightClassName?: string;
};

export default function SectionHeading({
	as: Tag = "h2",
	children,
	highlight,
	highlightClassName,
	className,
	...props
}: SectionHeadingProps) {
	return (
		<Tag
			className={cn(
				"font-extrabold 2xl:text-6xl xl:text-5xl lg:text-4xl md:text-3xl text-2xl text-secondary text-center",
				className,
			)}
			{...props}
		>
			{children}
			{highlight && (
				<>
					{" "}
					<span className={cn("italic text-primary", highlightClassName)}>
						{highlight}
					</span>
				</>
			)}
		</Tag>
	);
}

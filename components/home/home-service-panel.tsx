import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import SectionHeader from "@/components/shared/section-title";
import SectionImg from "@/components/shared/section-img";
import { cn } from "cn";

export type HomeServiceCapability = {
	title: string;
	description: string;
	icon: LucideIcon;
};

export type HomeServicePanelProps = {
	title: string;
	description: string;
	href: string;
	surface?: "surface" | "background";
	capabilities: HomeServiceCapability[];
	image?: StaticImageData;
};

export default function HomeServicePanel({
	title,
	description,
	href,
	surface = "background",
	capabilities,
	image,
}: HomeServicePanelProps) {
	return (
		<section
			className={cn(
				surface === "surface" ? "bg-surface" : "bg-background",
				"2xl:pt-20 xl:pt-16 lg:pt-12 md:pt-8 pt-6",
				!image && "2xl:pb-20 xl:pb-16 lg:pb-12 md:pb-8 pb-6",
			)}
		>
			<div className="container mx-auto px-2.5 flex flex-col 2xl:gap-14 xl:gap-12 lg:gap-10 gap-8">
				<div className="flex flex-col gap-7">
					<SectionHeader
						title={{ label: title }}
						description={{ label: description }}
						button={{ href, className: "text-secondary" }}
					/>

					<div className="grid sm:grid-cols-2 gap-3.5">
						{capabilities.map(({ title: itemTitle, description: itemDesc, icon: Icon }) => (
							<div
								key={itemTitle}
								className="flex items-start gap-3 rounded-xl border border-border/50 bg-card/80 p-4 shadow-xs"
							>
								<span className="grid size-7 shrink-0 place-items-center rounded-md bg-emerald/15 text-emerald">
									<Icon aria-hidden="true" className="size-4" />
								</span>
								<div className="flex min-w-0 flex-col gap-0.5">
									<div className="text-sm font-bold text-foreground">
										{itemTitle}
									</div>
									<p className="text-xs leading-relaxed font-normal text-accent-foreground">
										{itemDesc}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{image && <SectionImg src={image} />}
			</div>
		</section>
	);
}

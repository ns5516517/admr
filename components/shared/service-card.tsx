import Image, { type StaticImageData } from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "cn";

export type ServiceCardItem = {
	title: string;
	description?: string;
	image: StaticImageData | string;
	imageAlt?: string;
	className?: string;
};

export function ServiceCard({
	title,
	description,
	image,
	imageAlt,
	className,
}: ServiceCardItem) {
	return (
		<div className={cn("@container/service-card h-full min-w-0", className)}>
			<Card className="group flex h-full min-w-0 flex-col gap-0 overflow-hidden rounded-2xl border border-border/30 bg-surface/30 p-3.5 shadow-xs ring-0 transition-shadow duration-300 ease-out hover:shadow-lg hover:shadow-foreground/8 @min-[20rem]/service-card:p-4 @min-[48rem]/service-card:border-0 @min-[48rem]/service-card:bg-transparent @min-[48rem]/service-card:p-0 @min-[48rem]/service-card:shadow-none @min-[48rem]/service-card:hover:shadow-none">
				<div className="grid h-full min-w-0 flex-1 grid-cols-1 gap-3.5 @min-[32rem]/service-card:grid-cols-[minmax(0,10fr)_minmax(0,13fr)] @min-[32rem]/service-card:items-center @min-[32rem]/service-card:gap-4 @min-[48rem]/service-card:grid-cols-1 @min-[48rem]/service-card:gap-0">
					<div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-muted @min-[32rem]/service-card:aspect-16/11 @min-[32rem]/service-card:h-full @min-[32rem]/service-card:min-h-40 @min-[48rem]/service-card:aspect-16/7 @min-[48rem]/service-card:h-auto @min-[48rem]/service-card:max-h-126.5 @min-[48rem]/service-card:min-h-0 @min-[48rem]/service-card:rounded-2xl">
						<Image
							src={image}
							alt={imageAlt ?? title}
							fill
							sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
							className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
						/>
					</div>

					<div className="flex min-w-0 flex-col justify-center gap-1.5 px-0.5 pb-1 @min-[32rem]/service-card:py-1 @min-[48rem]/service-card:hidden">
						<h3 className="text-base leading-snug font-extrabold text-card-foreground @min-[20rem]/service-card:text-lg">
							{title}
						</h3>
						{description && (
							<p className="text-xs leading-relaxed text-accent-foreground @min-[20rem]/service-card:text-sm">
								{description}
							</p>
						)}
					</div>
				</div>
			</Card>
		</div>
	);
}

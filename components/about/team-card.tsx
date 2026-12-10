import Image, { type StaticImageData } from "next/image";
import { Card } from "@/components/ui/card";

export type TeamMember = {
	name: string;
	role: string;
	bio: string;
	image: StaticImageData | string;
};

export default function TeamCard({ name, role, bio, image }: TeamMember) {
	return (
		<Card className="@container/team-card group flex h-full min-w-0 flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-xs transition-shadow duration-300 ease-out hover:shadow-xl hover:shadow-foreground/8 ring-0">
			<div className="relative h-72 w-full overflow-hidden bg-muted @min-[16rem]/team-card:h-84 @min-[19rem]/team-card:h-96 @min-[22rem]/team-card:h-115">
				<Image
					src={image}
					alt={name}
					fill
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
					className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
				/>
			</div>

			<div className="flex flex-1 flex-col gap-1.5 p-4 @min-[17rem]/team-card:p-5 @min-[20rem]/team-card:p-6">
				<h3 className="text-base leading-snug font-extrabold text-card-foreground @min-[17rem]/team-card:text-lg">
					{name}
				</h3>
				<p className="text-[11px] font-bold tracking-wider text-primary uppercase @min-[17rem]/team-card:text-xs">
					{role}
				</p>
				<p className="pt-1 text-xs leading-relaxed text-accent-foreground @min-[17rem]/team-card:text-sm">
					{bio}
				</p>
			</div>
		</Card>
	);
}

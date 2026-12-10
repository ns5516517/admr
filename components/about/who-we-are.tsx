import Image from "next/image";
import SectionHeading from "@/components/shared/section-heading";
import whoWeAreImg from "@/public/who-we-are.jpg";

export default function WhoWeAre() {
	return (
		<section
			aria-labelledby="who-we-are-heading"
			className="relative bg-surface text-foreground pt-10 md:pt-14 lg:pt-16 xl:pt-20"
		>
			{/* <div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-background md:h-14 lg:h-16"
			/> */}
			<div className="container relative mx-auto flex flex-col items-center gap-8 px-3 md:gap-10 lg:gap-12">
				<div className="flex max-w-3xl flex-col items-center gap-4 text-center">
					<SectionHeading as="h1" id="who-we-are-heading" highlight="Are">
						Who We
					</SectionHeading>
					<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
						ADMR Technologies is an integrated media and marketing solutions
						company providing end-to-end services across Digital Marketing,
						Branding Strategy &amp; Creatives, Media Planning &amp; Buying, Public
						Relation, Influencer &amp; Celebrity Marketing and Event Management.
						Our objective is to help brands, businesses and organizations
						strengthen their market presence, reach the right audience, maximize
						advertising investments and build a strong brand identity through
						strategic planning and effective execution.
					</p>
				</div>

				<div className="relative aspect-16/6 w-full overflow-hidden rounded-t-xl border border-border bg-muted shadow-sm">
					<Image
						src={whoWeAreImg}
						alt="ADMR Technologies leadership and strategy team"
						fill
						sizes="(max-width: 1280px) 100vw, 1280px"
						className="object-cover"
						priority
					/>
				</div>
			</div>
		</section>
	);
}

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import CampaignBrief from "./campaign-brief";
import { LocationRevealCard, LocationsReveal } from "./locations-reveal";

export default function Campaign() {
	return (
		<LocationsReveal labelledBy="campaign-heading">
			<div className="container mx-auto grid items-start gap-8 px-2.5 py-6 text-foreground md:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-12 xl:gap-16 xl:py-16 2xl:gap-20 2xl:py-20">
				<LocationRevealCard index={0}>
					<div className="flex flex-col gap-5">
					<header className="space-y-3">
						<Badge
							variant="outline"
							className="h-7 rounded-md border-border bg-card px-3 text-[11px] font-extrabold tracking-widest text-foreground uppercase shadow-xs"
						>
							Enterprise Engagement Desk
						</Badge>
						<h2
							id="campaign-heading"
							className="text-2xl leading-tight font-extrabold tracking-tight md:text-3xl lg:text-4xl xl:text-5xl"
						>
							Connect With Our{" "}
							<span className="block text-primary">
								Strategy &amp; Intelligence Desk
							</span>
						</h2>
						<p className="max-w-prose text-sm leading-relaxed text-accent-foreground md:text-base">
							Whether seeking multi-city media acquisition, cognitive
							advertising pipelines, or regional campaign acceleration, our
							command personnel will coordinate direct strategy alignment.
						</p>
					</header>

					<Card className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6 ring-0">
						<div className="flex flex-col gap-4">
							<p className="text-xs font-extrabold tracking-widest text-accent-foreground uppercase">
								Direct Inquiries
							</p>
							<dl className="grid gap-3 text-sm">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<dt className="text-accent-foreground">
										Toll-Free Central Line:
									</dt>
									<dd className="font-bold text-foreground">
										<a href="tel:+919998277782" className="hover:underline">
											+91 - 99982 77782
										</a>
									</dd>
								</div>
								<div className="flex flex-wrap items-center justify-between gap-2">
									<dt className="text-accent-foreground">Agency &amp; PR Desk:</dt>
									<dd className="font-bold text-primary wrap-anywhere">
										<a
											href="mailto:support@admrtechnologies.co"
											className="hover:underline"
										>
											support@admrtechnologies.co
										</a>
									</dd>
								</div>
								<div className="flex flex-wrap items-center justify-between gap-2">
									<dt className="text-accent-foreground">Operational Hours:</dt>
									<dd className="font-semibold text-foreground">
										Mon – Sat, 09:30 – 19:00 IST
									</dd>
								</div>
							</dl>
						</div>
					</Card>

					<Card className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5 ring-0">
						<p className="text-xs leading-relaxed text-accent-foreground">
							<strong className="font-bold text-foreground">
								Priority Processing:
							</strong>{" "}
							Enterprise queries are automatically routed to our Noida Corporate
							HQ Command Room within 2 business hours.
						</p>
					</Card>
					</div>
				</LocationRevealCard>
				<LocationRevealCard index={1} showBackground>
					<CampaignBrief />
				</LocationRevealCard>
			</div>
		</LocationsReveal>
	);
}

import TeamCard, { type TeamMember } from "./team-card";
import rajeshwarImg from "@/public/team/rajeshwar-verma.jpg";
import ananyaImg from "@/public/team/ananya-deshmukh.jpg";
import vikramadityaImg from "@/public/team/vikramaditya-nair.jpg";
import meeraImg from "@/public/team/meera-kapoor.jpg";

const teamMembers: TeamMember[] = [
	{
		name: "Rajeshwar Verma",
		role: "Managing Director",
		bio: "Leads enterprise client partnerships and integrated multi-market media strategy across India.",
		image: rajeshwarImg,
	},
	{
		name: "Ananya Deshmukh",
		role: "Head of Digital & Media",
		bio: "Directs performance marketing, omnichannel media buying, and data-backed attribution systems.",
		image: ananyaImg,
	},
	{
		name: "Vikramaditya Nair",
		role: "Creative Director",
		bio: "Shapes brand architecture, visual identity systems, and high-impact multi-format campaigns.",
		image: vikramadityaImg,
	},
	{
		name: "Meera Kapoor",
		role: "Head of PR & Events",
		bio: "Oversees public relations, celebrity collaborations, and large-scale corporate brand activations.",
		image: meeraImg,
	},
];

export default function Team() {
	return (
		<section
			aria-labelledby="team-heading"
			className="bg-background text-foreground py-10 md:py-14 lg:py-16 xl:py-20"
		>
			<div className="container mx-auto flex flex-col gap-8 px-3 md:gap-10 lg:gap-12">
				<header className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center">
					<p className="text-xs font-extrabold tracking-widest text-secondary uppercase">
						Leadership &amp; Specialists
					</p>
					<h2
						id="team-heading"
						className="text-2xl leading-tight font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl xl:text-5xl"
					>
						Meet Our Team
					</h2>
					<p className="text-pretty text-sm leading-relaxed text-accent-foreground md:text-base">
						Experienced strategists, creative directors, and media specialists
						driving integrated growth for our partners.
					</p>
				</header>

				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-5 md:gap-6">
					{teamMembers.map((member) => (
						<TeamCard key={member.name} {...member} />
					))}
				</div>
			</div>
		</section>
	);
}

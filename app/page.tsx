import type { Metadata } from "next";
import {
	Armchair,
	ArrowLeftRight,
	BarChart3,
	BookOpen,
	Building2,
	ClipboardList,
	Compass,
	FileText,
	Film,
	Globe2,
	Handshake,
	LineChart,
	Link2,
	MapPin,
	Megaphone,
	MessageSquare,
	Mic,
	Monitor,
	MousePointerClick,
	Newspaper,
	PlaySquare,
	QrCode,
	Radio,
	Repeat,
	Rocket,
	Rss,
	Search,
	ShieldAlert,
	ShieldCheck,
	Signpost,
	Sparkles,
	Target,
	TrendingUp,
	Tv,
	UserCheck,
	Users,
	Video,
} from "lucide-react";
import Banner from "@/components/home/banner";
import Choose from "@/components/home/choose";
import HomeIntro from "@/components/home/home-intro";
import HomeSectionStack from "@/components/home/home-section-stack";
import HomeServicePanel from "@/components/home/home-service-panel";
import Locations from "@/components/home/locations";
import SectionHeading from "@/components/shared/section-heading";
import { siteOpenGraph, siteUrl } from "@/lib/site-metadata";
import agencyImg from "@/public/agency.webp";
import disImg from "@/public/dis.webp";
import mediaImg from "@/public/media.webp";
import whoWeAreImg from "@/public/who-we-are.jpg";

export const metadata: Metadata = siteUrl
	? {
			alternates: { canonical: siteUrl },
			openGraph: { ...siteOpenGraph, url: siteUrl },
		}
	: {};

export default function Home() {
	return (
		<>
			<HomeIntro />
			<Banner />
			<div className="choose-curtain">
				<section className="bg-background 2xl:pt-20 xl:pt-16 lg:pt-12 md:pt-8 pt-6 pb-2">
					<div className="container mx-auto px-2.5 flex flex-col justify-center items-center md:gap-4 gap-2">
						<SectionHeading as="h3" highlight="Unified Mastery.">
							Six Disciplines.
						</SectionHeading>
						<p className="xl:text-2xl lg:text-xl md:text-lg font-normal text-accent-foreground max-w-182.5 text-center">
							Bridging traditional heavyweight release channels with algorithmic
							digital targeting and strategic authority engineering.
						</p>
					</div>
				</section>
				<HomeSectionStack
					sections={[
						{
							id: "digital-marketing",
							surface: "background",
							content: (
								<HomeServicePanel
									surface="background"
									title="DIGITAL MARKETING"
									description="Performance-driven digital marketing solutions designed to increase brand awareness, generate quality leads, drive website traffic, and improve business growth."
									href="/services/digital-marketing"
									capabilities={[
										{
											title: "Google Search Ads",
											description:
												"High-intent search visibility and algorithmic keyword targeting with automated auction bidding designed to capture users at the exact moment of decision.",
											icon: Search,
										},
										{
											title: "Meta Ads (IG & FB)",
											description:
												"Hyper-targeted demographic, psychographic, and custom lookalike retargeting across Meta properties with real-time conversion API integration.",
											icon: Target,
										},
										{
											title: "Google Display Ads",
											description:
												"Visual banner advertising across the expansive Google Display Network with intelligent placement filters and automated creative resizing.",
											icon: Monitor,
										},
										{
											title: "YouTube Advertising",
											description:
												"In-stream and discovery video campaigns targeted by behavioral interest, high viewer retention thresholds, and Connected TV (CTV) ecosystem reach.",
											icon: PlaySquare,
										},
										{
											title: "X (Twitter) Advertising",
											description:
												"Real-time conversational trend dominance, breaking narrative amplification, and fast-response engagement synchronized with global events.",
											icon: MessageSquare,
										},
										{
											title: "LinkedIn Advertising",
											description:
												"Account-based marketing (ABM) directed specifically at enterprise decision-makers, verified B2B buyers, IT directors, and C-Suites.",
											icon: Building2,
										},
										{
											title: "Lead Gen Campaigns",
											description:
												"High-conversion landing architectures, verified lead acquisition funnels, automated phone screening, and instantaneous CRM routing.",
											icon: TrendingUp,
										},
										{
											title: "Retargeting & Remarketing",
											description:
												"Multi-touch attribution remarketing to recover high-intent prospects and accelerate conversion cycles with personalized sequential messaging.",
											icon: Repeat,
										},
									]}
								/>
							),
						},
						{
							id: "brand-strategy",
							surface: "surface",
							content: (
								<HomeServicePanel
									surface="surface"
									title="BRAND STRATEGY & CREATIVES"
									description="Build a brand your audience recognises and remembers. Reach the right people across display, video and connected TV with campaigns that inspire lasting recall."
									href="/services/brand-strategy"
									image={agencyImg}
									capabilities={[
										{
											title: "Google Display (GDN)",
											description:
												"Massive global context network spanning 35M+ apps and sites.",
											icon: Monitor,
										},
										{
											title: "Taboola Native Placements",
											description:
												"Sponsored editorial recommendations on world-tier publisher domains.",
											icon: FileText,
										},
										{
											title: "Outbrain Discovery Feed",
											description:
												"High-engagement content discovery units targeted by interest graphs.",
											icon: Newspaper,
										},
										{
											title: "Programmatic Ad Exchanges",
											description:
												"RTB algorithmic purchases with sub-second floor price arbitration.",
											icon: ArrowLeftRight,
										},
										{
											title: "Display & Interactive Banners",
											description:
												"Dynamic HTML5 creatives engineered for high CTR recall.",
											icon: MousePointerClick,
										},
										{
											title: "YouTube Brand Lift",
											description:
												"Non-skippable bumper flights and high-reach mastheads.",
											icon: PlaySquare,
										},
										{
											title: "OTT & Connected TV (CTV)",
											description:
												"Prime streaming video spots across premium OTT apps and Smart TVs.",
											icon: Tv,
										},
										{
											title: "Geofencing Real-Time Reach",
											description:
												"Real-world physical venue radius targeting with millimeter accuracy.",
											icon: MapPin,
										},
									]}
								/>
							),
						},
						{
							id: "media-planning",
							surface: "background",
							content: (
								<HomeServicePanel
									surface="background"
									title="MEDIA PLANNING & BUYING"
									description="Strategic media planning and buying to ensure maximum brand visibility, audience reach, and cost-effective advertising across both traditional and digital platforms."
									href="/services/media-planning"
									image={disImg}
									capabilities={[
										{
											title: "Television Advertising",
											description:
												"Prime-time slots and high-TRP commercial ad placements across national, regional, and specialty TV channels with granular dayparting.",
											icon: Tv,
										},
										{
											title: "Print Media Advertising",
											description:
												"Front-page jackets, full-page wraps, classifieds, and bespoke editorial inserts in top national dailies, financial journals, and lifestyle magazines.",
											icon: BookOpen,
										},
										{
											title: "Radio Campaigns",
											description:
												"High-frequency audio spots, sponsored RJ mentions, time-check sponsorships, and on-air contests across FM networks in Tier 1, 2, and 3 cities.",
											icon: Radio,
										},
										{
											title: "Outdoor & Transit Media (OOH & DOOH)",
											description:
												"Highway hoardings, digital billboard displays, airport departures/arrivals networks, metro pillar wraps, and transit bus integrations.",
											icon: Signpost,
										},
										{
											title: "Cinema Advertising",
											description:
												"Unmissable on-screen cinema spots (interval and pre-movie) and on-ground experiential concessions across major multiplexes (PVR, INOX, Cinépolis).",
											icon: Film,
										},
										{
											title: "Digital Media Buying",
											description:
												"Data-driven ad exchange buys, guaranteed direct-to-publisher sponsorships, and algorithmic bid optimization across global DSP ecosystems.",
											icon: LineChart,
										},
									]}
								/>
							),
						},
						{
							id: "public-relation",
							surface: "surface",
							content: (
								<HomeServicePanel
									surface="surface"
									title="PUBLIC RELATIONS SERVICES"
									description="Strategic media relations and brand communication services to establish credibility, strengthen reputation, and create positive brand visibility."
									href="/services/public-relation"
									image={mediaImg}
									capabilities={[
										{
											title: "Press Release Distribution",
											description:
												"Drafting and syndicating sovereign press releases across top regional, national, and international news wires for immediate indexing and terminal pickups.",
											icon: Rss,
										},
										{
											title: "Media Coverage",
											description:
												"Securing authoritative editorial features and organic headlines in Tier-1 financial newspapers, industry periodicals, and marquee news channels.",
											icon: Newspaper,
										},
										{
											title: "Corporate PR",
											description:
												"Cultivating corporate goodwill, managing shareholder perception, and orchestrating governance narratives across enterprise lifecycles.",
											icon: Building2,
										},
										{
											title: "Brand PR Strategy",
											description:
												"Architecting long-term communication blueprints designed to establish category leadership, defensible moats, and market differentiation.",
											icon: Compass,
										},
										{
											title: "Product & Project Launch PR",
											description:
												"Coordinated press blitzes for new product reveals, landmark developments, funding rounds, and milestone events with embargoed briefings.",
											icon: Rocket,
										},
										{
											title: "Event PR & Press Conferences",
											description:
												"On-ground media coordination, live press junkets, accredited journalist registration, and rapid post-event dispatch to TV and digital bureaus.",
											icon: Megaphone,
										},
										{
											title: "Leadership Profiling",
											description:
												"Elevating Founders, CXOs, and managing partners into defining industry visionaries through thought-leadership op-eds and keynotes.",
											icon: UserCheck,
										},
										{
											title: "Interview & Feature Placement",
											description:
												"Securing one-on-one broadcast interviews, premier podcast appearances, and full-spread magazine personality profiles with senior editors.",
											icon: Mic,
										},
										{
											title: "Digital PR & Backlinks",
											description:
												"Driving high-authority editorial references, organic do-follow link equity, and search-indexed releases to boost domain rating and AI grounding.",
											icon: Link2,
										},
										{
											title: "Crisis & Reputation Defense",
											description:
												"Rapid 24/7 issue response, holding statements, proactive narrative defense, and algorithmic search engine page-one reputation reclamation.",
											icon: ShieldAlert,
										},
										{
											title: "Media Relations Desk",
											description:
												"Fostering personal relationships with chief editors, beat reporters, wire bureaus, and television producers across 40+ national and global desks.",
											icon: Globe2,
										},
										{
											title: "40+ Active Beats Covered",
											description:
												"Dedicated coverage across Tech & Fintech, Enterprise, Real Estate, Core Infrastructure, Consumer Brands, and Policy & Trade.",
											icon: BarChart3,
										},
									]}
								/>
							),
						},
						{
							id: "celebrity-influencer",
							surface: "background",
							content: (
								<HomeServicePanel
									surface="background"
									title="CELEBRITY & INFLUENCER MARKETING"
									description="Connecting brands with influential creators and top-tier celebrities to build authentic stories, strengthen audience trust, and amplify brand reach."
									href="/services/celebrity-influencer"
									image={whoWeAreImg}
									capabilities={[
										{
											title: "Influencer Collaborations",
											description:
												"Partnering with nano, micro, macro, and celebrity creators selected via algorithmic engagement analysis rather than vanity follower counts.",
											icon: Users,
										},
										{
											title: "Creator Partnerships",
											description:
												"Structuring long-term brand ambassador arrangements that build compounding trust & authentic organic product integration.",
											icon: ShieldCheck,
										},
										{
											title: "Campaign Planning & Execution",
											description:
												"End-to-end campaign architecture: creator briefs, rate negotiations, strict contract compliance, FTC/ASCI disclosures, and timeline controls.",
											icon: ClipboardList,
										},
										{
											title: "Content Creation & Promotions",
											description:
												"High-engagement short-form reels, authentic stories, unboxing narratives, and experiential co-creations engineered for viral shareability.",
											icon: Video,
										},
										{
											title: "Performance Tracking & ROI Attribution",
											description:
												"Real-time UTM parameter tracking, reach verification, engagement benchmark ratios, and coupon-code sales attribution reports.",
											icon: BarChart3,
										},
										{
											title: "Strategic Celebrity Matchmaking",
											description:
												"Evaluating psychographic brand alignment, category exclusivity, and audience overlap to identify the ideal public ambassador.",
											icon: Sparkles,
										},
										{
											title: "Contract & Rights Structuring",
											description:
												"Legal negotiation covering TVC usage rights, digital usage windows, OOH hoarding rights, social posts, and mandatory PR appearances.",
											icon: FileText,
										},
										{
											title: "Campaign Orchestration",
											description:
												"Seamless turnkey coordination across high-production TVC shoots, launch events, meet-and-greets, and 360° collateral blitzes.",
											icon: Megaphone,
										},
									]}
								/>
							),
						},
						{
							id: "events-management",
							surface: "surface",
							content: (
								<HomeServicePanel
									surface="surface"
									title="EVENTS MANAGEMENT"
									description="Everything delegates, speakers, and sponsors need—from zero-queue QR check-in to executive gala lounges and live media syndication."
									href="/services/events-management"
									image={agencyImg}
									capabilities={[
										{
											title: "Zero-Queue QR Check-In",
											description:
												"Instant RFID badge printing and mobile wallet pass verification at arrival.",
											icon: QrCode,
										},
										{
											title: "VIP Red-Carpet & Gala Dinner",
											description:
												"Black-tie networking evening with national press and C-suite honorees.",
											icon: Sparkles,
										},
										{
											title: "Reserved Keynote Seating",
											description:
												"Priority front-row sightlines for VIP delegates and corporate table guests.",
											icon: Armchair,
										},
										{
											title: "Interactive Brand Pavilions",
											description:
												"Hands-on LED product walls, AR demos, and live creator studios.",
											icon: Radio,
										},
										{
											title: "1-on-1 Delegate Matchmaking",
											description:
												"Pre-book private lounge meetings with speakers, investors, and partners.",
											icon: Handshake,
										},
										{
											title: "On-Demand 4K Replays",
											description:
												"Every pass includes instant access to recorded sessions and speaker decks.",
											icon: Video,
										},
									]}
								/>
							),
						},
					]}
				/>
				<Choose />
			</div>
			<Locations />
		</>
	);
}

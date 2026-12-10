import { z } from "zod";

export const CAMPAIGN_INDUSTRIES = [
	{ value: "real-estate", label: "Real Estate & Infrastructure" },
	{ value: "retail", label: "Retail & FMCG" },
	{ value: "corporate", label: "Corporate Enterprises" },
	{ value: "healthcare", label: "Healthcare & Pharma" },
	{ value: "education", label: "Higher Education" },
	{ value: "hospitality", label: "Hospitality & Luxury" },
	{ value: "other", label: "Other" },
] as const;

export const CAMPAIGN_VERTICALS = [
	{ value: "media-buying", label: "Media Buying" },
	{ value: "releasing-agency", label: "Releasing Agency" },
	{ value: "digital-marketing", label: "Digital Marketing" },
	{ value: "media-pr", label: "Media PR" },
] as const;

export const campaignBriefSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, "Executive name must be at least 2 characters.")
		.max(120, "Executive name must be under 120 characters."),
	email: z
		.email("Please enter a valid corporate email address."),
	organization: z
		.string()
		.trim()
		.min(2, "Company / organization must be at least 2 characters.")
		.max(160, "Company / organization must be under 160 characters."),
	industry: z.string().trim().optional().default(""),
	vertical: z.string().trim().optional().default(""),
	scope: z
		.string()
		.trim()
		.max(3000, "Campaign scope must be under 3000 characters.")
		.optional()
		.default(""),
});

export type CampaignBriefInput = z.input<typeof campaignBriefSchema>;
export type CampaignBriefValues = z.output<typeof campaignBriefSchema>;

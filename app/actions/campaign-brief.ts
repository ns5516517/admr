"use server";

import {
	campaignBriefSchema,
	type CampaignBriefInput,
	type CampaignBriefValues,
} from "@/lib/schemas/campaign-brief";
import { sendTempCampaignBriefEmail } from "@/lib/temp-smtp";
import z from "zod";

export type SubmitCampaignBriefResult =
	| {
			success: true;
			message: string;
	  }
	| {
			success: false;
			error: string;
			fieldErrors?: Partial<Record<keyof CampaignBriefValues, string[]>>;
	  };

export async function submitCampaignBrief(
	input: CampaignBriefInput,
): Promise<SubmitCampaignBriefResult> {
	const parsed = campaignBriefSchema.safeParse(input);

	if (!parsed.success) {
		return {
			success: false,
			error: "Please check the highlighted fields and try again.",
			fieldErrors: z.flattenError(parsed.error).fieldErrors,
		};
	}

	try {
		// TODO: Replace temporary SMTP delivery with the production backend API call once available.
		await sendTempCampaignBriefEmail(parsed.data);

		return {
			success: true,
			message:
				"Your strategic brief has been transmitted. Our media directors will respond shortly.",
		};
	} catch (error) {
		console.error("[submitCampaignBrief] Failed to send brief:", error);

		return {
			success: false,
			error:
				"We could not transmit your brief right now. Please try again or email support@admrtechnologies.co directly.",
		};
	}
}

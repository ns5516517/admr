/**
 * TEMPORARY SMTP MAILER
 *
 * This module forwards home-page campaign brief submissions directly to the
 * client's inbox via SMTP until the real backend API is available.
 *
 * Removal checklist when real API ships:
 * 1. Replace `sendTempCampaignBriefEmail` in `app/actions/campaign-brief.ts` with the API call.
 * 2. Delete this file (`lib/temp-smtp.ts`).
 * 3. Remove `nodemailer`, `@types/nodemailer`, and SMTP_* env variables.
 */
import nodemailer from "nodemailer";
import {
	CAMPAIGN_INDUSTRIES,
	CAMPAIGN_VERTICALS,
	type CampaignBriefValues,
} from "@/lib/schemas/campaign-brief";

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function resolveLabel(
	options: ReadonlyArray<{ value: string; label: string }>,
	value: string,
): string {
	if (!value) return "Not specified";
	return options.find((item) => item.value === value)?.label ?? value;
}

function getSmtpConfig() {
	const host = process.env.SMTP_HOST;
	const port = Number(process.env.SMTP_PORT || "587");
	const user = process.env.SMTP_USER;
	const pass = process.env.SMTP_PASS;

	if (!host || !user || !pass || Number.isNaN(port)) {
		throw new Error(
			"Temporary SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in your environment.",
		);
	}

	const secure =
		process.env.SMTP_SECURE !== undefined
			? process.env.SMTP_SECURE === "true"
			: port === 465;

	return {
		host,
		port,
		secure,
		user,
		pass,
		from: process.env.SMTP_FROM || user,
		to: process.env.CAMPAIGN_RECIPIENT_EMAIL || user,
	};
}

export async function sendTempCampaignBriefEmail(data: CampaignBriefValues) {
	const config = getSmtpConfig();

	const transporter = nodemailer.createTransport({
		host: config.host,
		port: config.port,
		secure: config.secure,
		auth: {
			user: config.user,
			pass: config.pass,
		},
	});

	const industryLabel = resolveLabel(CAMPAIGN_INDUSTRIES, data.industry);
	const verticalLabel = resolveLabel(CAMPAIGN_VERTICALS, data.vertical);
	const scopeText = data.scope || "Not provided";

	const subject = `New Campaign Brief: ${data.organization} (${data.name})`;

	const text = [
		"New Campaign Brief Submission",
		"-----------------------------",
		`Executive Name: ${data.name}`,
		`Corporate Email: ${data.email}`,
		`Organization: ${data.organization}`,
		`Industry Sector: ${industryLabel}`,
		`Primary Media Vertical: ${verticalLabel}`,
		"",
		"Campaign Scope / Strategic Objectives:",
		scopeText,
	].join("\n");

	const html = `
		<div style="font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6; max-width: 640px;">
			<h2 style="margin: 0 0 16px; color: #111827;">New Campaign Brief Submission</h2>
			<table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
				<tbody>
					<tr>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: 600; width: 200px;">Executive Name</td>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(data.name)}</td>
					</tr>
					<tr>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: 600;">Corporate Email</td>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(data.email)}</td>
					</tr>
					<tr>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: 600;">Company / Organization</td>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(data.organization)}</td>
					</tr>
					<tr>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: 600;">Industry Sector</td>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(industryLabel)}</td>
					</tr>
					<tr>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: 600;">Primary Media Vertical</td>
						<td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(verticalLabel)}</td>
					</tr>
				</tbody>
			</table>
			<div style="padding: 12px; border: 1px solid #e5e7eb; background-color: #f9fafb; border-radius: 6px;">
				<div style="font-weight: 600; margin-bottom: 6px;">Campaign Scope / Strategic Objectives</div>
				<div style="white-space: pre-wrap;">${escapeHtml(scopeText)}</div>
			</div>
		</div>
	`;

	await transporter.sendMail({
		from: config.from,
		to: config.to,
		replyTo: data.email,
		subject,
		text,
		html,
	});
}

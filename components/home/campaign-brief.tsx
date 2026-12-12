"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const companyTypes = [
	{ value: "enterprise", label: "Private Enterprise" },
	{ value: "corporate", label: "Public Corporation" },
	{ value: "startup", label: "Startup / Scale-up" },
	{ value: "agency", label: "Agency / Partner" },
	{ value: "government", label: "Government / PSU" },
	{ value: "other", label: "Other Organization" },
];

const markets = [
	{ value: "india", label: "India" },
	{ value: "middle-east", label: "Middle East" },
	{ value: "north-america", label: "North America" },
	{ value: "europe", label: "Europe" },
	{ value: "apac", label: "APAC" },
	{ value: "global", label: "Global / Multi-Market" },
];

const services = [
	{ value: "digital-marketing", label: "Digital Marketing" },
	{ value: "media-buying", label: "Media Buying" },
	{ value: "releasing-agency", label: "Releasing Agency" },
	{ value: "media-pr", label: "Media PR" },
	{ value: "integrated", label: "Full-Stack Mandate" },
];

const labelClassName =
	"text-xs font-bold tracking-wide text-foreground uppercase";
const controlClassName = "w-full min-w-0 rounded-lg border-border bg-muted/50";

export default function CampaignBrief() {
	return (
		<Card className="@container/brief min-w-0 rounded-2xl border border-border p-4 shadow-xs sm:p-6 xl:p-8 ring-0">
			<form
				aria-label="Inquiry form"
				noValidate
				onSubmit={(event) => event.preventDefault()}
			>
				<FieldGroup className="gap-5">
					<header className="space-y-1">
						<h3 className="text-xl font-extrabold text-card-foreground sm:text-2xl">
							Inquiry form
						</h3>
						<p className="text-xs text-accent-foreground">
							Please provide required details marked with an asterisk (*)
						</p>
					</header>

					<div className="grid min-w-0 gap-4 @min-[25rem]/brief:grid-cols-2">
						<Field className="min-w-0 gap-2">
							<Label htmlFor="inquiry-first-name" className={labelClassName}>
								First name <span className="text-destructive">*</span>
							</Label>
							<Input
								id="inquiry-first-name"
								autoComplete="given-name"
								placeholder="e.g. Rahul"
								required
								className={controlClassName}
							/>
						</Field>

						<Field className="min-w-0 gap-2">
							<Label htmlFor="inquiry-last-name" className={labelClassName}>
								Last name <span className="text-destructive">*</span>
							</Label>
							<Input
								id="inquiry-last-name"
								autoComplete="family-name"
								placeholder="e.g. Verma"
								required
								className={controlClassName}
							/>
						</Field>
					</div>

					<Field className="min-w-0 gap-2">
						<Label htmlFor="inquiry-job-title" className={labelClassName}>
							Job title
						</Label>
						<Input
							id="inquiry-job-title"
							autoComplete="organization-title"
							placeholder="e.g. Head of Growth / Media Director"
							className={controlClassName}
						/>
					</Field>

					<div className="grid min-w-0 gap-4 @min-[25rem]/brief:grid-cols-2">
						<Field className="min-w-0 gap-2">
							<Label htmlFor="inquiry-email" className={labelClassName}>
								Email address <span className="text-destructive">*</span>
							</Label>
							<Input
								id="inquiry-email"
								type="email"
								autoComplete="email"
								placeholder="name@company.com"
								required
								className={controlClassName}
							/>
						</Field>

						<Field className="min-w-0 gap-2">
							<Label
								id="inquiry-company-label"
								htmlFor="inquiry-company"
								className={labelClassName}
							>
								Company name <span className="text-destructive">*</span>
							</Label>
							<Select items={companyTypes}>
								<SelectTrigger
									id="inquiry-company"
									aria-labelledby="inquiry-company-label"
									className={controlClassName}
								>
									<SelectValue placeholder="Organization or Entity" />
								</SelectTrigger>
								<SelectContent
									alignItemWithTrigger={false}
									align="start"
									className={"p-1.5"}
								>
									{companyTypes.map(({ value, label }) => (
										<SelectItem key={value} value={value}>
											{label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>

						<Field className="min-w-0 gap-2">
							<Label
								id="inquiry-market-label"
								htmlFor="inquiry-market"
								className={labelClassName}
							>
								Market <span className="text-destructive">*</span>
							</Label>
							<Select items={markets} defaultValue="india">
								<SelectTrigger
									id="inquiry-market"
									aria-labelledby="inquiry-market-label"
									className={controlClassName}
								>
									<SelectValue placeholder="Select market" />
								</SelectTrigger>
								<SelectContent
									alignItemWithTrigger={false}
									align="start"
									className={"p-1.5"}
								>
									{markets.map(({ value, label }) => (
										<SelectItem key={value} value={value}>
											{label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>

						<Field className="min-w-0 gap-2">
							<Label
								id="inquiry-service-label"
								htmlFor="inquiry-service"
								className={labelClassName}
							>
								Service <span className="text-destructive">*</span>
							</Label>
							<Select items={services} defaultValue="digital-marketing">
								<SelectTrigger
									id="inquiry-service"
									aria-labelledby="inquiry-service-label"
									className={controlClassName}
								>
									<SelectValue placeholder="Select service" />
								</SelectTrigger>
								<SelectContent
									alignItemWithTrigger={false}
									align="start"
									className={"p-1.5"}
								>
									{services.map(({ value, label }) => (
										<SelectItem key={value} value={value}>
											{label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>
					</div>

					<Field className="min-w-0 gap-2">
						<Label htmlFor="inquiry-comment" className={labelClassName}>
							Comment
						</Label>
						<Textarea
							id="inquiry-comment"
							placeholder="Briefly describe your objectives, targets, or location interests..."
							className={`${controlClassName} min-h-24 resize-y`}
						/>
					</Field>

					<div className="flex flex-col gap-3">
						<Label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed font-normal text-accent-foreground">
							<Checkbox
								id="inquiry-marketing-consent"
								className="mt-0.5 border-border bg-background"
							/>
							<span>
								I would like to receive communications from ADMR and associated
								agencies for marketing and media releases
							</span>
						</Label>

						<Label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed font-normal text-accent-foreground">
							<Checkbox
								id="inquiry-privacy-consent"
								required
								className="mt-0.5 border-border bg-background"
							/>
							<span>
								I have read and agree to the{" "}
								<Link
									href="/privacy-policy"
									className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
								>
									Privacy Policy
								</Link>
							</span>
						</Label>
					</div>

					<div className="flex justify-end pt-1">
						<Button
							type="submit"
							size="xl"
							className="rounded-lg bg-emerald px-8 font-bold tracking-wider text-emerald-foreground uppercase hover:bg-emerald/90"
						>
							Send
						</Button>
					</div>
				</FieldGroup>
			</form>
		</Card>
	);
}

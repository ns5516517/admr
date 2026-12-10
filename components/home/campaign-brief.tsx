"use client";

import { submitCampaignBrief } from "@/app/actions/campaign-brief";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
	CAMPAIGN_INDUSTRIES,
	CAMPAIGN_VERTICALS,
	campaignBriefSchema,
	type CampaignBriefInput,
	type CampaignBriefValues,
} from "@/lib/schemas/campaign-brief";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";

const labelClassName = "text-xs font-bold tracking-wide uppercase";
const controlClassName = "w-full min-w-0 rounded-lg border-border bg-muted/50";

const defaultValues: CampaignBriefInput = {
	name: "",
	email: "",
	organization: "",
	industry: "",
	vertical: "",
	scope: "",
};

export default function CampaignBrief() {
	const [isPending, startTransition] = useTransition();
	const [submitStatus, setSubmitStatus] = useState<{
		type: "success" | "error";
		text: string;
	} | null>(null);

	const form = useForm<CampaignBriefInput, unknown, CampaignBriefValues>({
		resolver: zodResolver(campaignBriefSchema),
		defaultValues,
	});

	function onSubmit(values: CampaignBriefValues) {
		setSubmitStatus(null);
		startTransition(async () => {
			const result = await submitCampaignBrief(values);

			if (result.success) {
				form.reset(defaultValues);
				setSubmitStatus({ type: "success", text: result.message });
				return;
			}

			if (result.fieldErrors) {
				for (const [fieldName, messages] of Object.entries(result.fieldErrors)) {
					const message = messages?.[0];
					if (message) {
						form.setError(fieldName as keyof CampaignBriefValues, {
							type: "server",
							message,
						});
					}
				}
			}

			setSubmitStatus({ type: "error", text: result.error });
		});
	}

	return (
		<Card className="@container/brief min-w-0 rounded-2xl border border-border p-4 shadow-sm sm:p-6 xl:p-8">
			<form
				aria-label="Campaign brief"
				noValidate
				onSubmit={form.handleSubmit(onSubmit)}
			>
				<FieldGroup className="gap-5">
					<div className="grid min-w-0 gap-4 @min-[25rem]/brief:grid-cols-2">
						<Controller
							name="name"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field
									data-invalid={fieldState.invalid}
									className="min-w-0 gap-2"
								>
									<Label htmlFor="campaign-name" className={labelClassName}>
										Executive name *
									</Label>
									<Input
										{...field}
										id="campaign-name"
										autoComplete="name"
										placeholder="e.g. Marcus Vance"
										aria-invalid={fieldState.invalid}
										disabled={isPending}
										className={controlClassName}
									/>
									<FieldError errors={[fieldState.error]} />
								</Field>
							)}
						/>

						<Controller
							name="email"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field
									data-invalid={fieldState.invalid}
									className="min-w-0 gap-2"
								>
									<Label htmlFor="campaign-email" className={labelClassName}>
										Corporate email *
									</Label>
									<Input
										{...field}
										id="campaign-email"
										type="email"
										autoComplete="email"
										placeholder="e.g. m.vance@enterprise.com"
										aria-invalid={fieldState.invalid}
										disabled={isPending}
										className={controlClassName}
									/>
									<FieldError errors={[fieldState.error]} />
								</Field>
							)}
						/>

						<Controller
							name="organization"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field
									data-invalid={fieldState.invalid}
									className="min-w-0 gap-2"
								>
									<Label
										htmlFor="campaign-organization"
										className={labelClassName}
									>
										Company / organization *
									</Label>
									<Input
										{...field}
										id="campaign-organization"
										autoComplete="organization"
										placeholder="e.g. Horizon Global Holdings"
										aria-invalid={fieldState.invalid}
										disabled={isPending}
										className={controlClassName}
									/>
									<FieldError errors={[fieldState.error]} />
								</Field>
							)}
						/>

						<Controller
							name="industry"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field
									data-invalid={fieldState.invalid}
									className="min-w-0 gap-2"
								>
									<Label
										id="campaign-industry-label"
										htmlFor="campaign-industry"
										className={labelClassName}
									>
										Industry sector
									</Label>
									<Select
										name={field.name}
										value={field.value || null}
										onValueChange={(value) => field.onChange(value ?? "")}
										items={CAMPAIGN_INDUSTRIES}
										disabled={isPending}
									>
										<SelectTrigger
											id="campaign-industry"
											aria-labelledby="campaign-industry-label"
											aria-invalid={fieldState.invalid}
											onBlur={field.onBlur}
											className={controlClassName}
										>
											<SelectValue placeholder="Select an industry" />
										</SelectTrigger>
										<SelectContent alignItemWithTrigger={false} align="start">
											{CAMPAIGN_INDUSTRIES.map(({ value, label }) => (
												<SelectItem key={value} value={value}>
													{label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FieldError errors={[fieldState.error]} />
								</Field>
							)}
						/>
					</div>

					<Controller
						name="vertical"
						control={form.control}
						render={({ field, fieldState }) => (
							<FieldSet
								data-invalid={fieldState.invalid}
								className="min-w-0 gap-2"
							>
								<FieldLegend
									id="campaign-vertical-label"
									className="mb-2 text-xs font-bold tracking-wide uppercase data-[variant=legend]:text-xs"
								>
									Primary media vertical
								</FieldLegend>
								<RadioGroup
									name={field.name}
									value={field.value}
									onValueChange={(value) => field.onChange(String(value))}
									onBlur={field.onBlur}
									disabled={isPending}
									aria-labelledby="campaign-vertical-label"
									aria-invalid={fieldState.invalid}
									className="grid-cols-2 gap-2 @min-[29rem]/brief:grid-cols-4"
								>
									{CAMPAIGN_VERTICALS.map(({ value, label }) => (
										<Label
											key={value}
											className="flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-border bg-muted/50 px-2.5 py-2 text-xs leading-snug has-data-checked:border-primary has-data-checked:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
										>
											<RadioGroupItem
												value={value}
												className="border-border bg-background after:hidden"
											/>
											<span>{label}</span>
										</Label>
									))}
								</RadioGroup>
								<FieldError errors={[fieldState.error]} />
							</FieldSet>
						)}
					/>

					<Controller
						name="scope"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field
								data-invalid={fieldState.invalid}
								className="min-w-0 gap-2"
							>
								<Label htmlFor="campaign-scope" className={labelClassName}>
									Campaign scope / strategic objectives
								</Label>
								<Textarea
									{...field}
									id="campaign-scope"
									placeholder="Provide targets, flight dates, regional priorities, or current media challenges…"
									aria-invalid={fieldState.invalid}
									disabled={isPending}
									className={`${controlClassName} min-h-24 resize-y`}
								/>
								<FieldError errors={[fieldState.error]} />
							</Field>
						)}
					/>

					{submitStatus && (
						<div
							role={submitStatus.type === "error" ? "alert" : "status"}
							className={
								submitStatus.type === "success"
									? "flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
									: "rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive"
							}
						>
							{submitStatus.type === "success" && (
								<CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
							)}
							<span>{submitStatus.text}</span>
						</div>
					)}

					<Button
						type="submit"
						variant="secondary"
						disabled={isPending}
						size="xl"
						className="w-full rounded-lg whitespace-normal font-bold disabled:opacity-75"
					>
						{isPending ? (
							<>
								Transmitting Brief...
								<Loader2
									aria-hidden="true"
									data-icon="inline-end"
									className="animate-spin"
								/>
							</>
						) : (
							<>
								Transmit Strategic Brief
								<Send aria-hidden="true" data-icon="inline-end" />
							</>
						)}
					</Button>
				</FieldGroup>
			</form>
		</Card>
	);
}

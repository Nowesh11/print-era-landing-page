"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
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
import {
  contactSection,
  enquiryFields as F,
  measurementUnits,
  spaceTypes,
} from "@/content/contact";
import { buildEnquiryMessage, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const size = z
  .string()
  .trim()
  .min(1, "Enter a number")
  .regex(/^\d+(\.\d+)?$/, "Use numbers only, e.g. 7 or 2.5")
  .refine((v) => Number(v) > 0, "Must be more than 0");

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name").max(F.name.maxLength),
  location: z
    .string()
    .trim()
    .min(2, "Where is the wall? A city is enough")
    .max(F.location.maxLength),
  width: size,
  height: size,
  unit: z.enum(measurementUnits as unknown as [string, ...string[]], {
    message: "Choose a unit",
  }),
  space: z.enum(spaceTypes as unknown as [string, ...string[]], {
    message: "Choose your space",
  }),
  idea: z.string().trim().max(F.idea.maxLength).optional(),
});
type Values = z.infer<typeof schema>;

const field =
  "h-12 rounded-xl border-line bg-white px-4 text-base text-ink shadow-[inset_0_1px_2px_color-mix(in_srgb,var(--color-slate-900)_5%,transparent)] placeholder:text-slate-400 focus-visible:border-brand-indigo focus-visible:ring-brand-indigo/20 md:text-[0.9375rem]";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1.5 text-xs font-medium text-destructive">
      {message}
    </p>
  ) : null;
}

export function EnquiryForm() {
  const uid = React.useId();
  const [sentHref, setSentHref] = React.useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { unit: "Feet", idea: "" },
    mode: "onTouched",
  });

  const onSubmit = (v: Values) => {
    const href = whatsappLink(
      buildEnquiryMessage({
        name: v.name,
        location: v.location,
        width: v.width,
        height: v.height,
        unit: v.unit as (typeof measurementUnits)[number],
        space: v.space,
        idea: v.idea,
      }),
    );
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof Values) => (errors[k] ? id(`${k}-err`) : undefined);

  if (sentHref) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2
          className="size-10 text-brand-indigo"
          aria-hidden="true"
        />
        <h3 className="text-2xl font-semibold">Your enquiry is ready</h3>
        <p className="text-ink-body">
          WhatsApp has opened with your details. Press send, then attach a photo
          of your wall in the chat.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={sentHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" />
              Didn&rsquo;t open? Open WhatsApp
            </a>
          </Button>
          <Button variant="outline" onClick={() => setSentHref(null)}>
            Edit my details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label
            htmlFor={id("name")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.name.label}
          </Label>
          <Input
            id={id("name")}
            autoComplete="name"
            placeholder={F.name.placeholder}
            maxLength={F.name.maxLength}
            aria-invalid={!!errors.name}
            aria-describedby={err("name")}
            className={field}
            {...register("name")}
          />
          <FieldError id={id("name-err")} message={errors.name?.message} />
        </div>
        <div>
          <Label
            htmlFor={id("location")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.location.label}
          </Label>
          <Input
            id={id("location")}
            autoComplete="address-level2"
            placeholder={F.location.placeholder}
            maxLength={F.location.maxLength}
            aria-invalid={!!errors.location}
            aria-describedby={err("location")}
            className={field}
            {...register("location")}
          />
          <FieldError
            id={id("location-err")}
            message={errors.location?.message}
          />
        </div>
        <div>
          <Label
            htmlFor={id("width")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.width.label}
          </Label>
          <Input
            id={id("width")}
            inputMode="decimal"
            placeholder={F.width.placeholder}
            aria-invalid={!!errors.width}
            aria-describedby={err("width")}
            className={field}
            {...register("width")}
          />
          <FieldError id={id("width-err")} message={errors.width?.message} />
        </div>
        <div>
          <Label
            htmlFor={id("height")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.height.label}
          </Label>
          <Input
            id={id("height")}
            inputMode="decimal"
            placeholder={F.height.placeholder}
            aria-invalid={!!errors.height}
            aria-describedby={err("height")}
            className={field}
            {...register("height")}
          />
          <FieldError id={id("height-err")} message={errors.height?.message} />
        </div>
        <div>
          <Label
            htmlFor={id("unit")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.unit.label}
          </Label>
          <Controller
            control={control}
            name="unit"
            render={({ field: f }) => (
              <Select value={f.value} onValueChange={f.onChange}>
                <SelectTrigger
                  id={id("unit")}
                  onBlur={f.onBlur}
                  aria-invalid={!!errors.unit}
                  aria-describedby={err("unit")}
                  className={cn(field, "w-full data-[size=default]:h-12")}
                >
                  <SelectValue placeholder="Choose a unit" />
                </SelectTrigger>
                <SelectContent>
                  {measurementUnits.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError id={id("unit-err")} message={errors.unit?.message} />
        </div>
        <div>
          <Label
            htmlFor={id("space")}
            className="mb-2 text-sm font-semibold text-ink"
          >
            {F.space.label}
          </Label>
          <Controller
            control={control}
            name="space"
            render={({ field: f }) => (
              <Select value={f.value ?? ""} onValueChange={f.onChange}>
                <SelectTrigger
                  id={id("space")}
                  onBlur={f.onBlur}
                  aria-invalid={!!errors.space}
                  aria-describedby={err("space")}
                  className={cn(field, "w-full data-[size=default]:h-12")}
                >
                  <SelectValue placeholder="Choose your space" />
                </SelectTrigger>
                <SelectContent>
                  {spaceTypes.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError id={id("space-err")} message={errors.space?.message} />
        </div>
      </div>
      <div>
        <Label
          htmlFor={id("idea")}
          className="mb-2 text-sm font-semibold text-ink"
        >
          {F.idea.label}{" "}
          <span className="font-normal text-ink-muted">(optional)</span>
        </Label>
        <Textarea
          id={id("idea")}
          rows={4}
          placeholder={F.idea.placeholder}
          maxLength={F.idea.maxLength}
          aria-invalid={!!errors.idea}
          aria-describedby={err("idea")}
          className={cn(field, "h-auto min-h-28 py-3")}
          {...register("idea")}
        />
        <FieldError id={id("idea-err")} message={errors.idea?.message} />
      </div>
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-13 w-full text-base"
      >
        <MessageCircle data-icon="inline-start" />
        {contactSection.submitLabel}
        <ArrowUpRight data-icon="inline-end" />
        <span className="sr-only">(opens WhatsApp)</span>
      </Button>
      <p className="text-center text-xs text-ink-muted">
        {contactSection.helper}
      </p>
    </form>
  );
}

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
import { useLocale, useUi } from "@/components/locale-provider";
import type { UiStrings } from "@/i18n/ui";
import { buildEnquiryMessage, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const unitValues = measurementUnits.map((u) => u.value) as [
  string,
  ...string[],
];
const spaceValues = spaceTypes.map((s) => s.value) as [string, ...string[]];

function makeSchema(m: UiStrings["form"]) {
  const size = z
    .string()
    .trim()
    .min(1, m.enterNumber)
    .regex(/^\d+(\.\d+)?$/, m.numbersOnly)
    .refine((v) => Number(v) > 0, m.moreThanZero);
  return z.object({
    name: z.string().trim().min(2, m.name).max(F.name.maxLength),
    location: z.string().trim().min(2, m.location).max(F.location.maxLength),
    width: size,
    height: size,
    unit: z.enum(unitValues, { message: m.chooseUnit }),
    space: z.enum(spaceValues, { message: m.chooseSpace }),
    idea: z.string().trim().max(F.idea.maxLength).optional(),
  });
}
type Values = z.infer<ReturnType<typeof makeSchema>>;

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
  const locale = useLocale();
  const ui = useUi();
  const schema = React.useMemo(() => makeSchema(ui.form), [ui]);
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
      buildEnquiryMessage(
        {
          name: v.name,
          location: v.location,
          width: v.width,
          height: v.height,
          unit:
            measurementUnits.find((u) => u.value === v.unit)?.label[locale] ??
            v.unit,
          space:
            spaceTypes.find((s) => s.value === v.space)?.label[locale] ??
            v.space,
          idea: v.idea,
        },
        locale,
      ),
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
        <h3 className="text-2xl font-semibold">
          {contactSection.sent.title[locale]}
        </h3>
        <p className="text-ink-body">{contactSection.sent.body[locale]}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={sentHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" />
              {contactSection.sent.retry[locale]}
            </a>
          </Button>
          <Button variant="outline" onClick={() => setSentHref(null)}>
            {contactSection.sent.edit[locale]}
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
            {F.name.label[locale]}
          </Label>
          <Input
            id={id("name")}
            autoComplete="name"
            placeholder={F.name.placeholder[locale]}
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
            {F.location.label[locale]}
          </Label>
          <Input
            id={id("location")}
            autoComplete="address-level2"
            placeholder={F.location.placeholder[locale]}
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
            {F.width.label[locale]}
          </Label>
          <Input
            id={id("width")}
            inputMode="decimal"
            placeholder={F.width.placeholder[locale]}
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
            {F.height.label[locale]}
          </Label>
          <Input
            id={id("height")}
            inputMode="decimal"
            placeholder={F.height.placeholder[locale]}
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
            {F.unit.label[locale]}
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
                  <SelectValue placeholder={ui.form.chooseUnit} />
                </SelectTrigger>
                <SelectContent>
                  {measurementUnits.map((u) => (
                    <SelectItem key={u.value} value={u.value}>
                      {u.label[locale]}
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
            {F.space.label[locale]}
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
                  <SelectValue placeholder={ui.form.chooseSpace} />
                </SelectTrigger>
                <SelectContent>
                  {spaceTypes.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label[locale]}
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
          {F.idea.label[locale]}{" "}
          <span className="font-normal text-ink-muted">
            ({ui.form.optional})
          </span>
        </Label>
        <Textarea
          id={id("idea")}
          rows={4}
          placeholder={F.idea.placeholder[locale]}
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
        {contactSection.submitLabel[locale]}
        <ArrowUpRight data-icon="inline-end" />
        <span className="sr-only">{ui.opensWhatsapp}</span>
      </Button>
      <p className="text-center text-xs text-ink-muted">
        {contactSection.helper[locale]}
      </p>
    </form>
  );
}

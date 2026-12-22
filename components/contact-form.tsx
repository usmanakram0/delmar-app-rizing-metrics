"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const services = [
  "Roofing",
  "Siding",
  "Gutters",
  "Decks",
  "Commercial",
  "Storm damage",
  "Other",
];

const fieldClassName =
  "mt-2 h-12 rounded-xl border-white/12 bg-white/4 px-4 text-sm dark:bg-white/4";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState<string | null>(null);
  const [serviceError, setServiceError] = useState(false);

  if (sent) {
    return (
      <div className="glass-card rounded-2xl p-8">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Request received
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold">
          Thanks. This demo form stays on the page.
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          No message was sent. For a real estimate, call Delmar Roofing and
          Siding and a person will follow up during business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setService(null);
            setServiceError(false);
          }}
          className="mt-6 inline-flex h-11 items-center rounded-full border border-white/15 px-5 text-sm">
          Send another demo request
        </button>
      </div>
    );
  }

  return (
    <form
      className="glass-card rounded-2xl p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        if (!service) {
          setServiceError(true);
          return;
        }
        setSent(true);
      }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="City" name="city" required />
      </div>

      <div className="mt-4">
        <label htmlFor="service" className="block text-sm">
          Service
        </label>
        <Combobox
          items={services}
          name="service"
          value={service}
          onValueChange={(value) => {
            setService(value);
            setServiceError(false);
          }}>
          <ComboboxInput
            id="service"
            placeholder="Search or choose a service"
            aria-required="true"
            aria-invalid={serviceError || undefined}
            className={`${fieldClassName} w-full`}
          />
          <ComboboxContent className="rounded-xl">
            <ComboboxEmpty>No matching service.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        {serviceError ? (
          <p className="mt-2 text-xs text-destructive">
            Choose a service to continue.
          </p>
        ) : null}
      </div>

      <label htmlFor="details" className="mt-4 block text-sm">
        Project details
        <Textarea
          id="details"
          name="details"
          required
          rows={5}
          className="mt-2 min-h-32 rounded-xl border-white/12 bg-white/4 px-4 py-3 text-sm dark:bg-white/4"
          placeholder="Tell us what the property needs."
        />
      </label>
      <button
        type="submit"
        className="btn-glow mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground">
        Request a Free Estimate
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={name} className="block text-sm">
      {label}
      <Input
        id={name}
        name={name}
        type={type}
        required={required}
        className={fieldClassName}
      />
    </label>
  );
}

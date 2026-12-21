"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  checklistItems,
  recommendedRequirementCategory,
  requirementCategories,
} from "@/content/requirements";
import { placements } from "@/data/placements";
import { site } from "@/data/site";
import { durationLabel, formatLongDate } from "@/lib/format";

const stepLabels = ["Placement", "About you", "Documents", "Review"];

const occupations = [
  "Student",
  "Medical or nursing student",
  "Doctor, nurse or clinician",
  "Teacher or educator",
  "Gap-year traveller",
  "Church or community group member",
  "Other",
];

const editLink =
  "mt-2 rounded-sm text-sm font-semibold text-primary-dark underline underline-offset-4 transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

type FormState = {
  placement: string;
  volunteerType: string;
  startDate: string;
  weeks: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  birthDate: string;
  occupation: string;
  emergencyName: string;
  emergencyPhone: string;
  motivation: string;
  documents: Record<string, boolean>;
  agreed: boolean;
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function ageFrom(iso: string) {
  const birth = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return 0;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

function makeReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const suffix = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `KB-${stamp}-${suffix}`;
}

function buildInitialForm(initialPlacement: string): FormState {
  const startPlacement = placements.find(
    (placement) => placement.slug === initialPlacement,
  );
  return {
    placement: startPlacement?.slug ?? "",
    volunteerType: startPlacement
      ? recommendedRequirementCategory(startPlacement.category)
      : "student",
    startDate: "",
    weeks: startPlacement ? String(startPlacement.durationMinWeeks) : "",
    fullName: "",
    email: "",
    phone: "",
    country: "",
    birthDate: "",
    occupation: "Student",
    emergencyName: "",
    emergencyPhone: "",
    motivation: "",
    documents: {},
    agreed: false,
  };
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm font-medium text-danger" role="alert">
      {message}
    </p>
  );
}

export function ApplyFlow({ initialPlacement }: { initialPlacement: string }) {
  const [form, setForm] = useState<FormState>(() =>
    buildInitialForm(initialPlacement),
  );
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);

  const selectedPlacement = placements.find(
    (placement) => placement.slug === form.placement,
  );
  const selectedCategory =
    requirementCategories.find(
      (category) => category.id === form.volunteerType,
    ) ?? requirementCategories[0];
  const selectedDocuments = checklistItems(selectedCategory);
  const minDate = todayIso();

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handlePlacementChange = (slug: string) => {
    const next = placements.find((placement) => placement.slug === slug);
    setForm((current) => ({
      ...current,
      placement: slug,
      volunteerType: next
        ? recommendedRequirementCategory(next.category)
        : current.volunteerType,
      weeks: next ? String(next.durationMinWeeks) : current.weeks,
      documents: {},
    }));
    setErrors({});
  };

  const handleTypeChange = (id: string) => {
    setForm((current) => ({
      ...current,
      volunteerType: id,
      documents: {},
    }));
    setErrors({});
  };

  const validate = (target: number) => {
    const next: Record<string, string> = {};

    if (target === 0) {
      if (!form.placement) next.placement = "Choose a placement.";
      if (!form.startDate) {
        next.startDate = "Choose a start date.";
      } else if (form.startDate < minDate) {
        next.startDate = "Choose a date from today onwards.";
      }
      const weeks = Number(form.weeks);
      if (!form.weeks || Number.isNaN(weeks)) {
        next.weeks = "Enter the number of weeks.";
      } else if (
        selectedPlacement &&
        (weeks < selectedPlacement.durationMinWeeks ||
          weeks > selectedPlacement.durationMaxWeeks)
      ) {
        next.weeks = `This host accepts ${selectedPlacement.durationMinWeeks} to ${selectedPlacement.durationMaxWeeks} weeks.`;
      }
    }

    if (target === 1) {
      if (form.fullName.trim().length < 2) next.fullName = "Enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = "Enter a valid email address.";
      }
      if (form.phone.trim().length < 6) {
        next.phone = "Enter a phone number with country code.";
      }
      if (form.country.trim().length < 2) {
        next.country = "Enter your country of residence.";
      }
      if (!form.birthDate) {
        next.birthDate = "Enter your date of birth.";
      } else if (ageFrom(form.birthDate) < 18) {
        next.birthDate = "Volunteers must be 18 or older.";
      }
      if (form.emergencyName.trim().length < 2) next.emergencyName = "Enter an emergency contact name.";
      if (form.emergencyPhone.trim().length < 6) {
        next.emergencyPhone = "Enter an emergency contact phone.";
      }
      if (form.motivation.trim().length < 30) {
        next.motivation = "Tell the host a little more (at least 30 characters).";
      }
    }

    if (target === 2) {
      const missing = selectedDocuments.filter(
        (item) => item.required && !form.documents[item.id],
      );
      if (missing.length > 0) {
        next.documents = `Tick the ${missing.length} required ${
          missing.length === 1 ? "item" : "items"
        } above before you continue.`;
      }
    }

    if (target === 3) {
      if (!form.agreed) {
        next.agreed =
          "Confirm that you accept the code of conduct and safeguarding rules.";
      }
    }

    return next;
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goNext = () => {
    const next = validate(step);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStep((current) => Math.min(current + 1, 3));
    scrollTop();
  };

  const goBack = () => {
    setErrors({});
    setStep((current) => Math.max(current - 1, 0));
    scrollTop();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    for (let index = 0; index < 3; index += 1) {
      const next = validate(index);
      if (Object.keys(next).length > 0) {
        setErrors(next);
        setStep(index);
        scrollTop();
        return;
      }
    }

    const finalErrors = validate(3);
    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      return;
    }

    const ref = makeReference();

    try {
      const raw = window.localStorage.getItem("karibu-applications");
      const list = raw ? (JSON.parse(raw) as unknown[]) : [];
      list.push({
        ref,
        submittedAt: new Date().toISOString(),
        ...form,
        placementTitle: selectedPlacement?.title ?? "",
        volunteerTypeLabel: selectedCategory.name,
      });
      window.localStorage.setItem("karibu-applications", JSON.stringify(list));
    } catch {
      // The preview still shows the confirmation even if storage is blocked.
    }

    setReference(ref);
    scrollTop();
  };

  const tickedRequired = selectedDocuments.filter(
    (item) => item.required && form.documents[item.id],
  ).length;
  const requiredTotal = selectedDocuments.filter(
    (item) => item.required,
  ).length;
  const tickedAll = selectedDocuments.filter(
    (item) => form.documents[item.id],
  ).length;

  if (reference) {
    return (
      <div className="card mt-8 mb-8 overflow-hidden">
        <div className="border-b border-line bg-primary-light p-6 sm:p-8">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-card bg-primary text-white">
            <CheckCircle2
              className="h-6 w-6"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-ink">
            Application saved.
          </h2>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-ink">
            Your reference is{" "}
            <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-sm font-semibold text-ink">
              {reference}
            </span>
            . This is a preview: your application is stored on this device only
            and has not been sent to the host yet.
          </p>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-[22px] font-semibold text-ink">
              What you applied for
            </h3>
            <dl className="mt-4 space-y-3 text-base">
              {[
                ["Placement", selectedPlacement?.title ?? "Not selected"],
                ["Host", selectedPlacement?.hostName ?? "Not selected"],
                [
                  "Dates",
                  `${form.startDate ? formatLongDate(form.startDate) : "Not set"} · ${form.weeks} weeks`,
                ],
                ["Volunteer type", selectedCategory.name],
                ["Applicant", `${form.fullName} · ${form.email}`],
                [
                  "Required documents ticked",
                  `${tickedRequired} of ${requiredTotal}`,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-0.5 border-b border-line pb-3 last:border-b-0"
                >
                  <dt className="text-[13px] font-semibold text-ink-muted">
                    {label}
                  </dt>
                  <dd className="font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-heading text-[22px] font-semibold text-ink">
              What happens next
            </h3>
            <ol className="mt-4 space-y-4">
              {[
                {
                  title: "Host review",
                  body: "When the live site launches, the host reviews your file, usually within [X] working days.",
                },
                {
                  title: "Invitation letter",
                  body: "If the host accepts you, you receive an invitation letter and next steps by email.",
                },
                {
                  title: "Application fee",
                  body: `One-time fee of US$${site.applicationFeeUsd} (KES ${site.applicationFeeKes}). Payments are not live yet.`,
                },
                {
                  title: "Keep collecting documents",
                  body: "Use your checklist to tick off each document before you book flights.",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-dark text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-ink">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-base leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line bg-background p-6 sm:p-8">
          <Link
            href={`/requirements/checklist?type=${form.volunteerType}`}
            className="btn-primary"
          >
            Open my document checklist
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
          <Link href="/placements" className="btn-secondary">
            Browse more placements
          </Link>
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setForm(buildInitialForm(initialPlacement));
              setStep(0);
              setErrors({});
              setReference(null);
              scrollTop();
            }}
          >
            Start a new application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card mt-8 mb-8 overflow-hidden">
      <div className="border-b border-line p-5 sm:p-7">
        <ol className="grid grid-cols-4 gap-2 sm:gap-4">
          {stepLabels.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? "step" : undefined}
            >
              <div
                className={`h-1.5 rounded-full ${
                  index <= step ? "bg-primary" : "bg-line"
                }`}
              />
              <p
                className={`mt-2 text-[13px] font-semibold sm:text-sm ${
                  index === step
                    ? "text-ink"
                    : index < step
                      ? "text-primary-dark"
                      : "text-ink-muted"
                }`}
              >
                {index + 1}. {label}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="p-5 sm:p-7">
          {step === 0 ? (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Choose your placement and dates
                </h2>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">
                  Pick a placement. Listings are sample data. You can come back
                  and edit this before you submit.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="placement" className="label">
                    Placement
                  </label>
                  <select
                    id="placement"
                    className="field"
                    value={form.placement}
                    onChange={(event) =>
                      handlePlacementChange(event.target.value)
                    }
                    aria-invalid={Boolean(errors.placement)}
                  >
                    <option value="">Select a placement…</option>
                    {placements.map((placement) => (
                      <option key={placement.slug} value={placement.slug}>
                        {placement.title} · {placement.town}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.placement} />
                </div>

                {selectedPlacement ? (
                  <div className="rounded-xl border border-line bg-background p-4 sm:col-span-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge-sample">Sample listing</span>
                      {selectedPlacement.childFacing ? (
                        <span className="badge-teal">
                          <ShieldCheck
                            className="h-4 w-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          Child-facing checks
                        </span>
                      ) : null}
                      {selectedPlacement.clinical ? (
                        <span className="badge-teal">Kenyan licence needed</span>
                      ) : null}
                    </div>
                    <p className="mt-2.5 text-base text-ink">
                      <span className="font-semibold">
                        {selectedPlacement.hostName}
                      </span>{" "}
                      · {selectedPlacement.hostType}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          className="h-4 w-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {selectedPlacement.town}, {selectedPlacement.county}
                      </span>
                      <span>
                        Stay:{" "}
                        {durationLabel(
                          selectedPlacement.durationMinWeeks,
                          selectedPlacement.durationMaxWeeks,
                        )}
                      </span>
                    </p>
                  </div>
                ) : null}

                <div>
                  <label htmlFor="volunteerType" className="label">
                    Volunteer type
                  </label>
                  <select
                    id="volunteerType"
                    className="field"
                    value={form.volunteerType}
                    onChange={(event) => handleTypeChange(event.target.value)}
                  >
                    {requirementCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    This sets the documents we ask for in step 3.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startDate" className="label">
                      Start date
                    </label>
                    <input
                      id="startDate"
                      type="date"
                      className="field"
                      min={minDate}
                      value={form.startDate}
                      onChange={(event) =>
                        update("startDate", event.target.value)
                      }
                      aria-invalid={Boolean(errors.startDate)}
                    />
                    <FieldError message={errors.startDate} />
                  </div>
                  <div>
                    <label htmlFor="weeks" className="label">
                      Length (weeks)
                    </label>
                    <input
                      id="weeks"
                      type="number"
                      inputMode="numeric"
                      className="field"
                      min={selectedPlacement?.durationMinWeeks ?? 1}
                      max={selectedPlacement?.durationMaxWeeks ?? 52}
                      value={form.weeks}
                      onChange={(event) => update("weeks", event.target.value)}
                      aria-invalid={Boolean(errors.weeks)}
                    />
                    <FieldError message={errors.weeks} />
                  </div>
                </div>
              </div>

              <p className="rounded-xl bg-primary-light p-4 text-sm leading-relaxed text-ink">
                Travelling as a church, university or community group of 5 to 20
                people? Choose{" "}
                <button
                  type="button"
                  className="rounded-sm font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={() => handleTypeChange("church")}
                >
                  Church or faith group
                </button>{" "}
                as your volunteer type. Group trips need a group invitation
                letter.
              </p>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  About you
                </h2>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">
                  The host uses these details to contact you and plan your stay.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="label">
                    Full name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    className="field"
                    placeholder="As shown on your passport"
                    value={form.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  <FieldError message={errors.fullName} />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="field"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  <FieldError message={errors.email} />
                </div>
                <div>
                  <label htmlFor="phone" className="label">
                    Phone (with country code)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className="field"
                    placeholder="+44 7700 900000"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  <FieldError message={errors.phone} />
                </div>
                <div>
                  <label htmlFor="country" className="label">
                    Country of residence
                  </label>
                  <input
                    id="country"
                    type="text"
                    autoComplete="country-name"
                    className="field"
                    placeholder="e.g. Germany"
                    value={form.country}
                    onChange={(event) => update("country", event.target.value)}
                    aria-invalid={Boolean(errors.country)}
                  />
                  <FieldError message={errors.country} />
                </div>
                <div>
                  <label htmlFor="birthDate" className="label">
                    Date of birth
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    className="field"
                    max={minDate}
                    value={form.birthDate}
                    onChange={(event) =>
                      update("birthDate", event.target.value)
                    }
                    aria-invalid={Boolean(errors.birthDate)}
                  />
                  <FieldError message={errors.birthDate} />
                </div>
                <div>
                  <label htmlFor="occupation" className="label">
                    You are a…
                  </label>
                  <select
                    id="occupation"
                    className="field"
                    value={form.occupation}
                    onChange={(event) =>
                      update("occupation", event.target.value)
                    }
                  >
                    {occupations.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="emergencyName" className="label">
                    Emergency contact name
                  </label>
                  <input
                    id="emergencyName"
                    type="text"
                    className="field"
                    value={form.emergencyName}
                    onChange={(event) =>
                      update("emergencyName", event.target.value)
                    }
                    aria-invalid={Boolean(errors.emergencyName)}
                  />
                  <FieldError message={errors.emergencyName} />
                </div>
                <div>
                  <label htmlFor="emergencyPhone" className="label">
                    Emergency contact phone
                  </label>
                  <input
                    id="emergencyPhone"
                    type="tel"
                    className="field"
                    placeholder="+44 7700 900000"
                    value={form.emergencyPhone}
                    onChange={(event) =>
                      update("emergencyPhone", event.target.value)
                    }
                    aria-invalid={Boolean(errors.emergencyPhone)}
                  />
                  <FieldError message={errors.emergencyPhone} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="motivation" className="label">
                    Why this placement?
                  </label>
                  <textarea
                    id="motivation"
                    rows={5}
                    className="field resize-y"
                    placeholder="Tell the host about your skills and experience, and what you hope to give and learn. If you travel as a group, add the group size and leader name."
                    value={form.motivation}
                    onChange={(event) =>
                      update("motivation", event.target.value)
                    }
                    aria-invalid={Boolean(errors.motivation)}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <FieldError message={errors.motivation} />
                    <p className="ml-auto mt-1.5 text-sm text-ink-muted">
                      {form.motivation.trim().length} characters (min 30)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Your documents
                </h2>
                <p className="mt-1 max-w-2xl text-base leading-relaxed text-ink-muted">
                  Tick the documents you already have for a{" "}
                  <span className="font-medium text-ink">
                    {selectedCategory.name.toLowerCase()}
                  </span>{" "}
                  placement. In this preview nothing is uploaded: the live site
                  asks you to upload scans after you submit.
                </p>
              </div>

              {errors.documents ? (
                <p
                  className="rounded-xl border border-danger/30 bg-surface p-3.5 text-sm font-medium text-danger"
                  role="alert"
                >
                  {errors.documents}
                </p>
              ) : null}

              <ul className="space-y-2.5">
                {selectedDocuments.map((item) => {
                  const isOn = Boolean(form.documents[item.id]);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={isOn}
                        onClick={() =>
                          update("documents", {
                            ...form.documents,
                            [item.id]: !isOn,
                          })
                        }
                        className={`flex min-h-11 w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          isOn
                            ? "border-primary/50 bg-primary-light"
                            : "border-line bg-surface hover:border-primary/40"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                            isOn
                              ? "border-primary bg-primary text-white"
                              : "border-ink-muted/50 bg-surface text-transparent"
                          }`}
                        >
                          <Check
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-medium text-ink">
                              {item.label}
                            </span>
                            {item.required ? (
                              <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-[13px] font-semibold text-primary-dark">
                                Required
                              </span>
                            ) : (
                              <span className="rounded-full border border-line bg-background px-2.5 py-0.5 text-[13px] font-medium text-ink-muted">
                                If it applies
                              </span>
                            )}
                          </span>
                          {item.note ? (
                            <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">
                              {item.note}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="flex items-start gap-2.5 rounded-xl border border-line bg-background p-4 text-sm leading-relaxed text-ink-muted">
                <FileText
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  Not sure what you need?{" "}
                  <Link
                    href={`/requirements/checklist?type=${form.volunteerType}`}
                    className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Open the detailed checklist
                  </Link>{" "}
                  for timing, rules and notes.
                </span>
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Review and submit
                </h2>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">
                  Check your details before you send the application to the
                  host.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-background p-4">
                  <h3 className="text-[13px] font-semibold text-primary-dark">
                    Placement
                  </h3>
                  <p className="mt-2 text-base font-semibold text-ink">
                    {selectedPlacement?.title ?? "No placement selected"}
                  </p>
                  <p className="mt-1 text-base text-ink-muted">
                    {selectedPlacement?.hostName} · {selectedPlacement?.town}
                  </p>
                  <p className="mt-1 text-base text-ink-muted">
                    {form.startDate ? formatLongDate(form.startDate) : "No date"}{" "}
                    · {form.weeks ? `${form.weeks} weeks` : "No length"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className={editLink}
                  >
                    Edit placement
                  </button>
                </div>

                <div className="rounded-xl border border-line bg-background p-4">
                  <h3 className="text-[13px] font-semibold text-primary-dark">
                    Volunteer
                  </h3>
                  <p className="mt-2 text-base font-semibold text-ink">
                    {form.fullName || "No name"}
                  </p>
                  <p className="mt-1 text-base text-ink-muted">
                    {form.email} · {form.phone}
                  </p>
                  <p className="mt-1 text-base text-ink-muted">
                    {form.country} · {form.occupation}
                  </p>
                  <p className="mt-1 text-base text-ink-muted">
                    Emergency: {form.emergencyName} ({form.emergencyPhone})
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className={editLink}
                  >
                    Edit personal details
                  </button>
                </div>

                <div className="rounded-xl border border-line bg-background p-4 sm:col-span-2">
                  <h3 className="text-[13px] font-semibold text-primary-dark">
                    Documents and motivation
                  </h3>
                  <p className="mt-2 text-base text-ink-muted">
                    <span className="font-medium text-ink">
                      {selectedCategory.name}:
                    </span>{" "}
                    {tickedAll} of {selectedDocuments.length} ticked.
                    Required items: {tickedRequired} of {requiredTotal}.
                  </p>
                  <p className="mt-2 whitespace-pre-line rounded-xl border border-line bg-surface p-3.5 text-base leading-relaxed text-ink">
                    {form.motivation}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className={editLink}
                  >
                    Edit documents
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-line p-4">
                <label className="flex items-start gap-3 text-base leading-relaxed text-ink">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 shrink-0 accent-primary"
                    checked={form.agreed}
                    onChange={(event) =>
                      update("agreed", event.target.checked)
                    }
                    aria-invalid={Boolean(errors.agreed)}
                  />
                  <span>
                    I confirm these details are correct. I accept the volunteer
                    code of conduct and, for child-facing roles, the
                    safeguarding rules.
                  </span>
                </label>
                <FieldError message={errors.agreed} />
              </div>

              <p className="flex items-start gap-2.5 rounded-xl bg-primary-light p-4 text-sm leading-relaxed text-ink">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  Preview: your application is saved on this device only. No
                  payment is taken and no data leaves your browser.
                </span>
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-background p-5 sm:px-7">
          {step > 0 ? (
            <button type="button" onClick={goBack} className="btn-secondary">
              <ArrowLeft
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Back
            </button>
          ) : (
            <span className="text-sm text-ink-muted">
              Step {step + 1} of {stepLabels.length}
            </span>
          )}

          {step < 3 ? (
            <button type="button" onClick={goNext} className="btn-primary">
              Continue
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          ) : (
            <button type="submit" className="btn-primary">
              <Send
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Submit application
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

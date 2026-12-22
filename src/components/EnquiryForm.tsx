"use client";

import { useMemo, useState } from "react";
import { SITE, mailLink, waLink } from "@/lib/site";

/**
 * "Start a project" — a short brief in three steps. Each step is small enough
 * to finish; by the end we know what, how many, where and when. It sends to
 * WhatsApp (instant, no backend needed) or by email.
 */

const KINDS = [
  "Store fixtures",
  "Home furniture",
  "Office furniture",
  "School / institutional",
  "Custom metalwork",
  "Something else",
];
const SCALES = ["One piece", "A room or a store", "Several stores / sites", "A large order"];
const TIMELINES = ["As soon as possible", "In 1–2 months", "In 3–6 months", "Just exploring"];

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    kind: "",
    scale: "",
    brief: "",
    timeline: "",
    name: "",
    company: "",
    phone: "",
    email: "",
    city: "",
  });

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  const message = useMemo(() => {
    const L = [`Hi ${SITE.name}, here are the details of my project.`, ""];
    if (f.kind) L.push(`Looking for: ${f.kind}`);
    if (f.scale) L.push(`Size of project: ${f.scale}`);
    if (f.brief) L.push(`Details: ${f.brief}`);
    if (f.timeline) L.push(`Timeline: ${f.timeline}`);
    L.push("");
    if (f.name) L.push(`Name: ${f.name}`);
    if (f.company) L.push(`Company: ${f.company}`);
    if (f.city) L.push(`City: ${f.city}`);
    if (f.phone) L.push(`Phone: ${f.phone}`);
    if (f.email) L.push(`Email: ${f.email}`);
    return L.join("\n");
  }, [f]);

  const steps = ["What you need", "Details & timing", "Your details"];
  const canNext = step === 0 ? Boolean(f.kind) : step === 1 ? true : Boolean(f.name && (f.phone || f.email));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        {/* progress */}
        <ol className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-4">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.65rem] ${
                  i === step
                    ? "bg-brand text-ivory"
                    : i < step
                      ? "bg-gold text-brand-deep"
                      : "border border-line text-ink-muted"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </span>
              <span className={`text-[0.72rem] tracking-[0.08em] uppercase ${i === step ? "text-ink" : "text-ink-muted"}`}>
                {s}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 space-y-8">
          {step === 0 && (
            <>
              <Field label="What do you need made?">
                <div className="flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <Chip key={k} on={f.kind === k} onClick={() => set("kind", k)}>
                      {k}
                    </Chip>
                  ))}
                </div>
              </Field>
              <Field label="How big is the project?">
                <div className="flex flex-wrap gap-2">
                  {SCALES.map((k) => (
                    <Chip key={k} on={f.scale === k} onClick={() => set("scale", k)}>
                      {k}
                    </Chip>
                  ))}
                </div>
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field
                label="Tell us about it"
                hint="What, how many, sizes, finishes, a brand you're matching. Drawings and photos can follow on WhatsApp or email."
              >
                <textarea
                  value={f.brief}
                  onChange={(e) => set("brief", e.target.value)}
                  rows={6}
                  placeholder="e.g. Wall units and display tables for 12 apparel stores, steel and timber, drawings ready…"
                  className="w-full border border-line bg-ivory px-3.5 py-3 text-sm outline-none focus:border-brand"
                />
              </Field>
              <Field label="When do you need it?">
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <Chip key={t} on={f.timeline === t} onClick={() => set("timeline", t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Your name" value={f.name} onChange={(v) => set("name", v)} required />
                <Input label="Company / brand" value={f.company} onChange={(v) => set("company", v)} />
                <Input label="Phone / WhatsApp" value={f.phone} onChange={(v) => set("phone", v)} type="tel" />
                <Input label="Email" value={f.email} onChange={(v) => set("email", v)} type="email" />
                <Input label="City" value={f.city} onChange={(v) => set("city", v)} />
              </div>

              <div className="border border-line bg-sand p-5">
                <p className="text-[0.7rem] tracking-[0.12em] uppercase text-ink-muted">What happens next</p>
                <ul className="mt-3 space-y-2">
                  {[
                    "We read your brief and reply with questions or ideas",
                    "We draw it up, and nothing is built until you approve",
                    "You get a clear quote and lead time",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm text-ink-soft">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-muted">
                  Usually within one working day. We don&apos;t pass your details to anyone else.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={canNext ? waLink(message) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!canNext}
                  className={`flex flex-1 items-center justify-center gap-2 px-6 py-4 text-[0.72rem] tracking-[0.14em] uppercase transition-colors ${
                    canNext ? "bg-brand text-ivory hover:bg-brand-soft" : "pointer-events-none bg-line text-ink-muted"
                  }`}
                >
                  Send on WhatsApp
                </a>
                <a
                  href={canNext ? mailLink(`Project enquiry — ${f.name}${f.company ? `, ${f.company}` : ""}`, message) : undefined}
                  aria-disabled={!canNext}
                  className={`flex flex-1 items-center justify-center px-6 py-4 text-[0.72rem] tracking-[0.14em] uppercase transition-colors ${
                    canNext
                      ? "border border-brand text-brand hover:bg-brand-mist/60"
                      : "pointer-events-none border border-line text-ink-muted"
                  }`}
                >
                  Send by email
                </a>
              </div>
              {!canNext && <p className="text-xs text-ink-muted">Add your name and a phone number or email so we can reply.</p>}
            </>
          )}
        </div>

        {/* nav */}
        <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="text-[0.72rem] tracking-[0.12em] uppercase text-ink-soft disabled:opacity-30"
          >
            ← Back
          </button>
          {step < 2 && (
            <button
              onClick={() => setStep((s) => Math.min(2, s + 1))}
              disabled={!canNext}
              className="bg-brand px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-ivory transition-colors hover:bg-brand-soft disabled:bg-line disabled:text-ink-muted"
            >
              Continue →
            </button>
          )}
        </div>
      </div>

      {/* live summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-line bg-sand p-6">
          <p className="eyebrow text-ink-muted">Your brief so far</p>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              ["Need", f.kind],
              ["Size", f.scale],
              ["Details", f.brief],
              ["Timeline", f.timeline],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">{k}</dt>
                  <dd className="mt-0.5 line-clamp-4 text-ink">{v}</dd>
                </div>
              ))}
          </dl>
          {!f.kind && (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Answer a few questions and your brief builds up here. It takes about two minutes.
            </p>
          )}
        </div>

        <div className="mt-5 border border-line p-6">
          <p className="font-display text-xl text-ink">Prefer to just talk?</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Message us on WhatsApp with a drawing or a photo. That is often faster than filling in anything.
          </p>
          <a
            href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border border-brand px-5 py-3 text-[0.7rem] tracking-[0.12em] uppercase text-brand transition-colors hover:bg-brand-mist/60"
          >
            Open WhatsApp
          </a>
          <p className="mt-3 text-xs text-ink-muted">{SITE.hours}</p>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- small pieces ---------------- */

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-ink">{label}</h2>
      {hint && <p className="mt-1.5 text-sm text-ink-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`border px-4 py-2 text-sm transition-colors ${
        on
          ? "border-brand bg-brand text-ivory"
          : "border-line text-ink-soft hover:border-brand hover:text-brand"
      }`}
    >
      {children}
    </button>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
        {label}
        {required && <span className="text-gold-ink"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-brand"
      />
    </label>
  );
}

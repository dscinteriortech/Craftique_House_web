"use client";

import { useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/catalogue";
import { FABRICS } from "@/lib/options";
import { SITE, mailLink, waLink } from "@/lib/site";

/**
 * "Start a project enquiry" — the structured project brief.
 *
 * Deliberately a multi-step form: each step is small enough to finish, and by
 * the time someone reaches the end you have their dimensions, timeline
 * and style. Submits to WhatsApp (instant, no backend needed) or by email.
 *
 * The room dimensions captured here are exactly the inputs the future
 * configurator/room-planner will need, so this form doubles as its front door.
 */

const ROOM_TYPES = ["Living room", "Family / TV room", "Bedroom", "Study", "Office / reception", "Other"];
const LAYOUTS = [
  { id: "straight", label: "Against one wall", hint: "A straight run of seating" },
  { id: "l-shape", label: "L-shape / corner", hint: "Wraps into a corner" },
  { id: "u-shape", label: "U-shape", hint: "Seating on three sides" },
  { id: "floating", label: "Floating in the room", hint: "Not against a wall" },
  { id: "unsure", label: "Not sure yet", hint: "Help me decide" },
];
const TIMELINES = ["As soon as possible", "In 1–2 months", "In 3–6 months", "Just exploring"];
const PRIORITIES = [
  "Seating for a big family",
  "Storage inside the furniture",
  "Kids- and pet-friendly fabric",
  "Recline / lounging",
  "Formal, for guests",
  "Small space — every cm counts",
];

export function RoomEnquiryForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    roomType: "",
    width: "",
    depth: "",
    layout: "",
    priorities: [] as string[],
    fabrics: [] as string[],
    timeline: "",
    product: "",
    name: "",
    phone: "",
    email: "",
    city: "",
    notes: "",
  });

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) =>
    setF((p) => ({ ...p, [k]: v }));

  const toggleIn = (k: "priorities" | "fabrics", v: string) =>
    setF((p) => ({
      ...p,
      [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v],
    }));

  /** Suggest models that physically fit the stated wall. */
  const suggestions = useMemo(() => {
    const w = Number(f.width);
    if (!w || w < 100) return [];
    return PRODUCTS.filter((p) => p.category === "sofas" && p.width && p.width <= w)
      .sort((a, b) => (b.width ?? 0) - (a.width ?? 0))
      .slice(0, 3);
  }, [f.width]);

  const message = useMemo(() => {
    const L = [`Hi ${SITE.name}, here are the details of my project.`, ""];
    if (f.roomType) L.push(`Room: ${f.roomType}`);
    if (f.width) L.push(`Available width: ${f.width} cm`);
    if (f.depth) L.push(`Available depth: ${f.depth} cm`);
    if (f.layout) L.push(`Layout: ${LAYOUTS.find((l) => l.id === f.layout)?.label}`);
    if (f.priorities.length) L.push(`Priorities: ${f.priorities.join(", ")}`);
    if (f.fabrics.length) L.push(`Fabric interest: ${f.fabrics.join(", ")}`);
    if (f.timeline) L.push(`Timeline: ${f.timeline}`);
    if (f.product) L.push(`Model of interest: ${f.product}`);
    if (f.notes) L.push(`Notes: ${f.notes}`);
    L.push("");
    if (f.name) L.push(`Name: ${f.name}`);
    if (f.city) L.push(`City: ${f.city}`);
    if (f.phone) L.push(`Phone: ${f.phone}`);
    if (f.email) L.push(`Email: ${f.email}`);
    return L.join("\n");
  }, [f]);

  const steps = ["Your room", "What it needs to do", "Style & timing", "Your details"];
  const canNext =
    step === 0 ? Boolean(f.roomType) :
    step === 1 ? true :
    step === 2 ? true :
    Boolean(f.name && (f.phone || f.email));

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
                    ? "bg-emerald-800 text-bone"
                    : i < step
                      ? "bg-gold-500 text-emerald-900"
                      : "border border-line text-ink-muted"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </span>
              <span
                className={`text-[0.72rem] tracking-[0.08em] uppercase ${
                  i === step ? "text-ink" : "text-ink-muted"
                }`}
              >
                {s}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 space-y-8">
          {/* ---- step 0 ---- */}
          {step === 0 && (
            <>
              <Field label="Which room is this for?">
                <div className="flex flex-wrap gap-2">
                  {ROOM_TYPES.map((r) => (
                    <Chip key={r} on={f.roomType === r} onClick={() => set("roomType", r)}>
                      {r}
                    </Chip>
                  ))}
                </div>
              </Field>

              <Field
                label="How much space do you have?"
                hint="Rough numbers are fine — we'll confirm on a call. Measure the wall the furniture will sit against."
              >
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 text-sm text-ink-soft">
                    Width
                    <input
                      type="number"
                      inputMode="numeric"
                      value={f.width}
                      onChange={(e) => set("width", e.target.value)}
                      placeholder="320"
                      className="w-24 border border-line bg-bone px-3 py-2 outline-none focus:border-emerald-800"
                    />
                    cm
                  </label>
                  <label className="flex items-center gap-2 text-sm text-ink-soft">
                    Depth
                    <input
                      type="number"
                      inputMode="numeric"
                      value={f.depth}
                      onChange={(e) => set("depth", e.target.value)}
                      placeholder="200"
                      className="w-24 border border-line bg-bone px-3 py-2 outline-none focus:border-emerald-800"
                    />
                    cm
                  </label>
                </div>

                {suggestions.length > 0 && (
                  <div className="mt-5 border border-gold-300 bg-gold-50 p-4">
                    <p className="text-[0.7rem] tracking-[0.1em] uppercase text-emerald-800">
                      These already fit {f.width} cm
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {suggestions.map((p) => (
                        <li key={p.code} className="text-sm">
                          <span className="text-ink">
                            {p.name}{" "}
                            <span className="text-ink-muted">
                              · {Math.round(p.width!)} cm
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-xs text-ink-muted">
                      And anything else in the portfolio can be resized to suit.
                    </p>
                  </div>
                )}
              </Field>

              <Field label="How should it sit in the room?">
                <div className="grid gap-2 sm:grid-cols-2">
                  {LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => set("layout", l.id)}
                      className={`border p-3.5 text-left transition-colors ${
                        f.layout === l.id
                          ? "border-emerald-800 bg-emerald-50"
                          : "border-line hover:border-ink-muted"
                      }`}
                    >
                      <span className="block text-sm text-ink">{l.label}</span>
                      <span className="mt-0.5 block text-xs text-ink-muted">{l.hint}</span>
                    </button>
                  ))}
                </div>
              </Field>
            </>
          )}

          {/* ---- step 1 ---- */}
          {step === 1 && (
            <>
              <Field label="What matters most?" hint="Pick as many as apply.">
                <div className="flex flex-wrap gap-2">
                  {PRIORITIES.map((p) => (
                    <Chip
                      key={p}
                      on={f.priorities.includes(p)}
                      onClick={() => toggleIn("priorities", p)}
                    >
                      {p}
                    </Chip>
                  ))}
                </div>
              </Field>

              <Field
                label="Anything specific we should know?"
                hint="Stairs or lift restrictions, an awkward corner, a colour you're matching, a deadline."
              >
                <textarea
                  value={f.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  rows={5}
                  placeholder="We have a narrow staircase and the sofa needs to come apart…"
                  className="w-full border border-line bg-bone px-3.5 py-3 text-sm outline-none focus:border-emerald-800"
                />
              </Field>

              <Field label="Is there a model you already like?" hint="Optional.">
                <input
                  list="craftique-models"
                  value={f.product}
                  onChange={(e) => set("product", e.target.value)}
                  placeholder="Start typing a name or code, e.g. S101"
                  className="w-full border border-line bg-bone px-3.5 py-2.5 text-sm outline-none focus:border-emerald-800"
                />
                <datalist id="craftique-models">
                  {PRODUCTS.map((p) => (
                    <option key={p.code} value={`${p.name} (${p.code})`} />
                  ))}
                </datalist>
              </Field>
            </>
          )}

          {/* ---- step 2 ---- */}
          {step === 2 && (
            <>
              <Field label="Which fabrics are you drawn to?" hint="Pick any that appeal — we can post swatches.">
                <div className="grid gap-2 sm:grid-cols-2">
                  {FABRICS.map((fab) => (
                    <button
                      key={fab.id}
                      onClick={() => toggleIn("fabrics", fab.name)}
                      className={`flex items-center gap-3 border p-2.5 text-left transition-colors ${
                        f.fabrics.includes(fab.name)
                          ? "border-emerald-800 bg-emerald-50"
                          : "border-line hover:border-ink-muted"
                      }`}
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-full ring-1 ring-line"
                        style={{ backgroundColor: fab.hex }}
                      />
                      <span>
                        <span className="block text-sm text-ink">{fab.name}</span>
                        <span className="block text-xs text-ink-muted">{fab.material}</span>
                      </span>
                    </button>
                  ))}
                </div>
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

          {/* ---- step 3 ---- */}
          {step === 3 && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Your name" value={f.name} onChange={(v) => set("name", v)} required />
                <Input label="City" value={f.city} onChange={(v) => set("city", v)} />
                <Input label="Phone / WhatsApp" value={f.phone} onChange={(v) => set("phone", v)} type="tel" />
                <Input label="Email" value={f.email} onChange={(v) => set("email", v)} type="email" />
              </div>

              <div className="border border-line bg-bone-dark p-5">
                <p className="text-[0.7rem] tracking-[0.12em] uppercase text-ink-muted">
                  What we&apos;ll send back
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    "A layout suggestion for your dimensions",
                    "Two or three pieces that fit the space",
                    "Fabric swatches posted to you on request",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm text-ink-soft">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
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
                    canNext
                      ? "bg-emerald-800 text-bone hover:bg-emerald-700"
                      : "pointer-events-none bg-line text-ink-muted"
                  }`}
                >
                  Send on WhatsApp
                </a>
                <a
                  href={
                    canNext
                      ? mailLink(
                          `Project enquiry — ${f.name}${f.city ? `, ${f.city}` : ""}`,
                          message,
                        )
                      : undefined
                  }
                  aria-disabled={!canNext}
                  className={`flex flex-1 items-center justify-center px-6 py-4 text-[0.72rem] tracking-[0.14em] uppercase transition-colors ${
                    canNext
                      ? "border border-emerald-800 text-emerald-800 hover:bg-emerald-50"
                      : "pointer-events-none border border-line text-ink-muted"
                  }`}
                >
                  Send by email
                </a>
              </div>
              {!canNext && (
                <p className="text-xs text-ink-muted">
                  Add your name and a phone number or email so we can reply.
                </p>
              )}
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
          {step < 3 && (
            <button
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              disabled={!canNext}
              className="bg-emerald-800 px-7 py-3.5 text-[0.72rem] tracking-[0.14em] uppercase text-bone transition-colors hover:bg-emerald-700 disabled:bg-line disabled:text-ink-muted"
            >
              Continue →
            </button>
          )}
        </div>
      </div>

      {/* live summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-line bg-bone-dark p-6">
          <p className="eyebrow text-ink-muted">Your brief so far</p>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              ["Room", f.roomType],
              ["Space", f.width ? `${f.width} cm${f.depth ? ` × ${f.depth} cm` : ""}` : ""],
              ["Layout", LAYOUTS.find((l) => l.id === f.layout)?.label ?? ""],
              ["Priorities", f.priorities.join(", ")],
              ["Fabrics", f.fabrics.join(", ")],
              ["Timeline", f.timeline],
              ["Model", f.product],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                    {k}
                  </dt>
                  <dd className="mt-0.5 text-ink">{v}</dd>
                </div>
              ))}
          </dl>

          {!f.roomType && (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Answer a few questions and your brief builds up here. It takes about
              two minutes.
            </p>
          )}
        </div>

        <div className="mt-5 border border-line p-6">
          <p className="font-display text-xl text-ink">Prefer to just talk?</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Message us on WhatsApp with a photo of the room. That is often faster
            than filling in anything.
          </p>
          <a
            href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border border-emerald-800 px-5 py-3 text-[0.7rem] tracking-[0.12em] uppercase text-emerald-800 transition-colors hover:bg-emerald-50"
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
          ? "border-emerald-800 bg-emerald-800 text-bone"
          : "border-line text-ink-soft hover:border-emerald-800 hover:text-emerald-800"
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
        {required && <span className="text-gold-500"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-sm outline-none focus:border-emerald-800"
      />
    </label>
  );
}

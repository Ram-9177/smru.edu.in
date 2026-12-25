"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { FaCheckCircle, FaExclamationTriangle, FaPaperPlane, FaPhoneAlt, FaEnvelope, FaTimes } from "@/components/icons";
import { DESK_PUBLIC_API } from "@/lib/shared/site-constants";
import {
  fetchLeadForm,
  dropStaleAnswers,
  leadSource,
  optionsFor,
  submitLead,
  validateLeadAnswers,
  type LeadAnswers,
  type LeadField,
  type LeadForm,
  type ThankYou,
} from "@/lib/leads/lead-form";

type Contact = { phone: string; phoneHref: string; email: string; hours?: string };

type Props = {
  open: boolean;
  onClose: () => void;
  /** The Desk form to show (a Leads session's key). */
  formKey: string;
  /** Shown above the form while it loads and beside it after; the Desk's own title replaces it once loaded. */
  heading: string;
  /** Short facts beside the form (dates, fee), from this site's own records. */
  facts?: { label: string; value: string }[];
  /** Shown whenever the Desk cannot be reached or the form is closed, so a lead is never lost. */
  contact: Contact;
  /** Called when ONE Desk has saved the lead. */
  onSaved?: () => void;
  /** Called when ONE Desk cannot show the form: unreachable, not made yet, or closed. */
  onUnavailable?: () => void;
  /** Called when the answers were sent but ONE Desk's hourly limit refused them. */
  onLimit?: () => void;
  /** The words on the last button, after sending. */
  doneLabel?: string;
};

type Phase =
  | { name: "loading" }
  | { name: "unavailable" }
  | { name: "closed"; message?: string }
  | { name: "form" }
  | { name: "sending" }
  | { name: "done"; reference: string; thankYou: ThankYou };

// One copy per page load: reopening the pop-up does not ask the Desk again unless the form changed under us.
const formCache = new Map<string, LeadForm>();

// Keeps "2026–27" and similar ranges on one line: a word joiner on each side of the dash.
const keepRanges = (text: string) => text.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");
const paragraphs = (text: string) => text.split(/\n{2,}/).map((p) => p.split("\n"));

function Field({ field, value, error, onChange, describedBy }: { field: LeadField; value: string | boolean | undefined; error?: string; onChange: (v: string | boolean) => void; describedBy: string }) {
  const id = `lead-${field.id}`;
  const base =
    "w-full rounded-lg border bg-white px-4 py-3 text-[15px] font-semibold text-[#0d315c] placeholder:font-medium placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#019e6e]/25 " +
    (error ? "border-red-400 focus:border-red-500" : "border-[#cfe0f5] focus:border-[#019e6e]");
  const common = { id, name: field.id, required: field.required, "aria-invalid": Boolean(error), "aria-describedby": describedBy };
  const label = (
    <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-[#0d315c]/75">
      {field.label}
      {field.required && <span className="ml-1 text-[#c2410c]" aria-hidden="true">*</span>}
    </span>
  );
  const help = field.help ? <span className="mt-1 block text-xs font-medium text-slate-500">{field.help}</span> : null;
  const err = error ? <span id={`${id}-error`} role="alert" className="mt-1.5 block text-xs font-bold text-red-600">{error}</span> : null;
  const text = typeof value === "string" ? value : "";

  if (field.type === "checkbox") {
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" {...common} checked={value === true} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#019e6e]" />
          <span className="text-sm font-semibold text-[#0d315c]">{field.label}{field.required && <span className="ml-1 text-[#c2410c]" aria-hidden="true">*</span>}</span>
        </label>
        {help}{err}
      </div>
    );
  }
  if (field.type === "radio") {
    return (
      <fieldset className={field.width === "half" ? "" : "sm:col-span-2"} aria-describedby={describedBy}>
        <legend className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-[#0d315c]/75">
          {field.label}{field.required && <span className="ml-1 text-[#c2410c]" aria-hidden="true">*</span>}
        </legend>
        <div className="flex flex-wrap gap-2">
          {field.options?.map((o) => (
            <label key={o.value} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors ${text === o.value ? "border-[#019e6e] bg-[#019e6e] text-white" : "border-[#cfe0f5] bg-white text-[#0d315c] hover:border-[#019e6e]/60"}`}>
              <input type="radio" name={field.id} value={o.value} checked={text === o.value} onChange={() => onChange(o.value)} className="sr-only" />
              {o.label}
            </label>
          ))}
        </div>
        {help}{err}
      </fieldset>
    );
  }
  return (
    <label htmlFor={id} className={field.width === "half" ? "block" : "block sm:col-span-2"}>
      {label}
      {field.type === "select" ? (
        <select {...common} value={text} onChange={(e) => onChange(e.target.value)} className={`${base} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%230d315c' stroke-width='2' fill='none'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          <option value="">{field.placeholder || "Select"}</option>
          {field.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} value={text} rows={3} maxLength={field.maxLength} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} className={base} />
      ) : (
        <input
          {...common}
          type={field.type === "tel" ? "tel" : field.type}
          inputMode={field.type === "tel" ? "tel" : field.type === "number" ? "decimal" : undefined}
          autoComplete={field.type === "email" ? "email" : field.type === "tel" ? "tel-national" : field.id.toLowerCase().includes("name") ? "name" : undefined}
          value={text}
          min={field.min}
          max={field.max}
          step={field.step ?? (field.type === "number" ? "any" : undefined)}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
      {help}{err}
    </label>
  );
}

export default function LeadFormModal({ open, onClose, formKey, heading, facts = [], contact, onSaved, onUnavailable, onLimit, doneLabel = "Close" }: Props) {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [form, setForm] = useState<LeadForm | null>(null);
  const [answers, setAnswers] = useState<LeadAnswers>({});
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const formId = useId();

  const load = useCallback(async (fresh = false) => {
    setPhase({ name: "loading" });
    const cached = fresh ? undefined : formCache.get(formKey);
    const loaded = cached ?? (await fetchLeadForm(DESK_PUBLIC_API, formKey));
    if (!loaded) {
      onUnavailable?.();
      return setPhase({ name: "unavailable" });
    }
    formCache.set(formKey, loaded);
    setForm(loaded);
    if (loaded.status === "closed") onUnavailable?.();
    setPhase(loaded.status === "closed" ? { name: "closed", message: loaded.closedMessage } : { name: "form" });
  }, [formKey, onUnavailable]);

  // Open: remember where focus was, lock the page behind, load the form. Close: give everything back.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    // The page scrolls on <html> (globals.css), so that is what must stop while the pop-up is open.
    const page = document.documentElement;
    const overflow = page.style.overflowY;
    page.style.overflowY = "hidden";
    if (phase.name !== "done") void load();
    return () => {
      page.style.overflowY = overflow;
      returnFocus.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && phase.name !== "sending") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href], input:not(.sr-only), select, textarea, [tabindex]:not([tabindex='-1'])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, phase.name, onClose]);

  // Focus the first thing to fill (or the result) whenever the content changes.
  useEffect(() => {
    if (!open) return;
    const root = dialogRef.current;
    const target =
      root?.querySelector<HTMLElement>("[data-autofocus]") ??
      root?.querySelector<HTMLElement>("form input:not([tabindex='-1']):not(.sr-only), form select, form textarea") ??
      root?.querySelector<HTMLElement>("button");
    target?.focus();
  }, [open, phase.name]);

  if (!open) return null;

  const setAnswer = (id: string, value: string | boolean) => {
    // a list that follows this answer (the programmes of a school) loses a choice that is no longer in it
    setAnswers((prev) => (form ? dropStaleAnswers(form, { ...prev, [id]: value }) : { ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => { const next = { ...prev }; delete next[id]; return next; });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form) return;
    const found = validateLeadAnswers(form, answers, consent);
    setErrors(found);
    setNotice("");
    if (Object.keys(found).length) {
      const firstId = form.fields.find((f) => found[f.id])?.id;
      dialogRef.current?.querySelector<HTMLElement>(firstId ? `[name="${firstId}"]` : "#lead-consent")?.focus();
      return;
    }
    // Send to ONE Desk, then act on its answer.
    setPhase({ name: "sending" });
    const result = await submitLead(DESK_PUBLIC_API, form, answers, { consent, honeypot, ...leadSource(window.location, document.referrer) });
    if (result.kind === "saved") {
      onSaved?.();
      return setPhase({ name: "done", reference: result.reference, thankYou: result.thankYou });
    }
    if (result.kind === "invalid") {
      setErrors(result.fieldErrors);
      setNotice(result.message || "Please check the highlighted answers.");
      return setPhase({ name: "form" });
    }
    if (result.kind === "form_changed") {
      formCache.delete(formKey);
      await load(true);
      return setNotice(result.message || "This form was just updated. Please check your answers and submit again.");
    }
    if (result.kind === "closed") {
      onUnavailable?.();
      return setPhase({ name: "closed", message: result.message });
    }
    // Many students can share one internet address (a campus, a mobile network) and reach the Desk's limit together.
    if (result.kind === "rate_limited") onLimit?.();
    // Not sent: ask the Desk again the next time the pop-up opens, instead of trusting the copy kept in memory.
    else formCache.delete(formKey);
    setNotice(
      result.kind === "rate_limited"
        ? result.message || "Too many attempts from this connection. Please try again later, or call us."
        : result.message || "We could not send this just now. Please try again, or call us.",
    );
    setPhase({ name: "form" });
  };

  const sending = phase.name === "sending";
  const title = form?.title || heading;
  const contactBlock = (
    <div className="space-y-2 text-sm font-bold">
      <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-[#ffaf3a]"><FaPhoneAlt aria-hidden="true" /> {contact.phone}</a>
      <a href={`mailto:${contact.email}`} className="flex items-center gap-2 break-all hover:text-[#ffaf3a]"><FaEnvelope aria-hidden="true" /> {contact.email}</a>
      {contact.hours && <p className="text-xs font-semibold opacity-70">{contact.hours}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center p-0 sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-[#06182e]/70 backdrop-blur-sm" onClick={() => !sending && onClose()} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex w-full max-w-4xl max-h-[94vh] supports-[height:1dvh]:max-h-[94dvh] overflow-hidden bg-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.55)] rounded-t-2xl sm:rounded-2xl"
      >
        {/* Side panel: what this is, and a human to call */}
        <aside className="relative hidden w-[17rem] shrink-0 md:flex flex-col justify-between bg-[#0d315c] p-7 text-white overflow-x-hidden overflow-y-auto [@media(max-height:500px)]:p-5">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#019e6e]/25 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ffaf3a]">St. Mary&apos;s University</p>
            <p className="mt-3 text-xl font-black leading-snug">{keepRanges(heading)}</p>
            {facts.length > 0 && (
              <dl className="mt-6 space-y-4">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-white/55">{f.label}</dt>
                    <dd className="text-sm font-bold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="relative mt-8 border-t border-white/15 pt-5 [@media(max-height:500px)]:mt-4 [@media(max-height:500px)]:pt-3">
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/55">Talk to a counsellor</p>
            {contactBlock}
          </div>
        </aside>

        {/* Three parts: the heading and the send button stay in place; only the questions between them scroll. */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#eef4fb] px-6 py-5 sm:px-8">
            <div>
              {heading !== title && <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#017a55] md:hidden">{keepRanges(heading)}</p>}
              <h2 id={titleId} className="text-xl sm:text-2xl font-black tracking-tight text-[#0d315c]">
                {phase.name === "done" ? phase.thankYou.title : title}
              </h2>
            </div>
            <button type="button" onClick={onClose} disabled={sending} aria-label="Close" className="shrink-0 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0d315c] disabled:opacity-40">
              <FaTimes aria-hidden="true" />
            </button>
          </header>

          <div className="lead-form-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
            {phase.name === "loading" && (
              <div aria-busy="true" aria-live="polite" className="space-y-5">
                <span className="sr-only">Loading the form</span>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-3 w-32 animate-pulse rounded bg-slate-200" />
                    <div className="h-12 w-full animate-pulse rounded-lg bg-slate-100" />
                  </div>
                ))}
              </div>
            )}

            {(phase.name === "unavailable" || phase.name === "closed") && (
              <div className="py-6 text-center" aria-live="polite">
                <FaExclamationTriangle className="mx-auto mb-4 text-[#ffaf3a]" size={30} aria-hidden="true" />
                <p className="text-lg font-black text-[#0d315c]">
                  {phase.name === "closed" ? phase.message || "Applications for this session are closed." : "The form could not be loaded just now."}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm font-medium text-slate-600">
                  {phase.name === "closed" ? "For the next cycle, or any question, our counsellors can help:" : "Please try again in a moment, or reach a counsellor directly:"}
                </p>
                <div className="mx-auto mt-5 inline-block rounded-xl bg-[#0d315c] px-6 py-4 text-left text-white">{contactBlock}</div>
                {phase.name === "unavailable" && (
                  <div className="mt-5">
                    <button type="button" data-autofocus onClick={() => load(true)} className="text-sm font-black text-[#017a55] underline underline-offset-4">Try again</button>
                  </div>
                )}
              </div>
            )}

            {(phase.name === "form" || phase.name === "sending") && form && (
              <form id={formId} onSubmit={submit} noValidate>
                {form.intro && <p className="mb-6 text-sm font-medium leading-relaxed text-slate-600">{form.intro}</p>}
                <fieldset disabled={sending} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {form.fields.map((field) => (
                    <Field
                      key={field.id}
                      field={field.dependsOn ? { ...field, options: optionsFor(field, answers), placeholder: answers[field.dependsOn] ? field.placeholder : `Choose ${form.fields.find((f) => f.id === field.dependsOn)?.label.toLowerCase() || "the question above"} first` } : field}
                      value={answers[field.id]}
                      error={errors[field.id]}
                      onChange={(v) => setAnswer(field.id, v)}
                      describedBy={errors[field.id] ? `lead-${field.id}-error` : ""}
                    />
                  ))}
                  {/* Left empty by people; bots fill it, and the Desk drops those submissions. */}
                  <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                    Website
                    <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="website" />
                  </label>
                  {form.consent && (
                    <div className="sm:col-span-2">
                      <label htmlFor="lead-consent" className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#eef4fb] bg-[#f8fbff] p-4">
                        <input id="lead-consent" type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErrors((p) => { const n = { ...p }; delete n.__consent; return n; }); }} className="mt-1 h-4 w-4 shrink-0 accent-[#019e6e]" aria-invalid={Boolean(errors.__consent)} />
                        <span className="text-sm font-medium leading-relaxed text-slate-700">{form.consent.text}{form.consent.required && <span className="ml-1 text-[#c2410c]" aria-hidden="true">*</span>}</span>
                      </label>
                      {errors.__consent && <span role="alert" className="mt-1.5 block text-xs font-bold text-red-600">{errors.__consent}</span>}
                    </div>
                  )}
                </fieldset>
              </form>
            )}

            {phase.name === "done" && (
              <div className="py-4 text-center" aria-live="polite">
                <FaCheckCircle className="mx-auto mb-5 text-[#019e6e]" size={44} aria-hidden="true" />
                {phase.reference && (
                  <p className="mx-auto mb-5 inline-flex flex-col rounded-xl border border-[#019e6e]/30 bg-[#f2fbf8] px-6 py-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#017a55]">Your reference</span>
                    <span className="font-mono text-xl font-black tracking-wider text-[#0d315c]">{phase.reference}</span>
                  </p>
                )}
                <div className="mx-auto max-w-lg space-y-3 text-[15px] font-medium leading-relaxed text-slate-700">
                  {paragraphs(phase.thankYou.message).map((lines, i) => (
                    <p key={i}>{lines.map((line, j) => <React.Fragment key={j}>{j > 0 && <br />}{line}</React.Fragment>)}</p>
                  ))}
                </div>
                <button type="button" data-autofocus onClick={onClose} className="mt-8 rounded-lg bg-[#0d315c] px-8 py-3 text-sm font-black uppercase tracking-[0.14em] text-white hover:bg-[#017a55]">{doneLabel}</button>
              </div>
            )}
          </div>

          {(phase.name === "form" || phase.name === "sending") && form && (
            <footer className="shrink-0 border-t border-[#dbe7f5] bg-white px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_24px_-16px_rgba(13,49,92,0.35)] sm:px-8">
              {notice && <p role="alert" className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">{notice}</p>}
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-center text-xs font-medium text-slate-500 sm:text-left">Fields marked <span className="text-[#c2410c]">*</span> are required.</p>
                {/* The button is outside the <form>, so `form` tells it which form to send. */}
                <button type="submit" form={formId} disabled={sending} className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#019e6e] px-8 py-3.5 text-sm font-black uppercase tracking-[0.14em] text-white shadow-lg shadow-[#019e6e]/25 transition-colors hover:bg-[#0d315c] disabled:cursor-wait disabled:opacity-70">
                  {sending ? "Sending…" : form.submitLabel} {!sending && <FaPaperPlane aria-hidden="true" />}
                </button>
              </div>
            </footer>
          )}
        </div>
      </div>
    </div>
  );
}

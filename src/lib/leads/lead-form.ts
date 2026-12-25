// Lead forms are built in ONE Desk (desk.smru.edu.in) and only shown here. The website asks the Desk for a form by its
// key, renders whatever fields the Desk's form builder holds, sends the answers back, and shows the thank-you message
// the Desk returns. The contract is docs/integrations/desk-lead-forms.md; change both sides together.
// Nothing here decides a field, an option or a message: those are the Desk's.

export const LEAD_FORM_FIELD_TYPES = ["text", "textarea", "email", "tel", "number", "date", "select", "radio", "checkbox"] as const;
export type LeadFieldType = (typeof LEAD_FORM_FIELD_TYPES)[number];

/** `when`: offered only when the question this one follows (LeadField.dependsOn) has this answer. */
export type LeadFieldOption = { value: string; label: string; when?: string };

export type LeadField = {
  id: string;
  label: string;
  type: LeadFieldType;
  required: boolean;
  placeholder?: string;
  help?: string;
  options?: LeadFieldOption[];
  /** The id of an earlier choice question whose answer decides which of these choices are offered. */
  dependsOn?: string;
  min?: number;
  max?: number;
  step?: number;
  minLength?: number;
  maxLength?: number;
  /** A regular expression the whole answer must match, written by the Desk admin. */
  pattern?: string;
  patternMessage?: string;
  width?: "full" | "half";
};

export type LeadForm = {
  key: string;
  version: number;
  status: "open" | "closed";
  title: string;
  intro?: string;
  submitLabel: string;
  closedMessage?: string;
  fields: LeadField[];
  consent?: { required: boolean; text: string };
};

export type LeadAnswers = Record<string, string | boolean>;
export type ThankYou = { title: string; message: string };

export type SubmitResult =
  | { kind: "saved"; reference: string; thankYou: ThankYou }
  | { kind: "invalid"; fieldErrors: Record<string, string>; message?: string }
  | { kind: "form_changed" | "closed" | "rate_limited" | "network"; message?: string };

const asText = (value: unknown, max = 2000) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const asNumber = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : undefined);
const isType = (value: unknown): value is LeadFieldType => (LEAD_FORM_FIELD_TYPES as readonly string[]).includes(value as string);

/** Reads the Desk's answer defensively: an unknown field type or a choice field without choices is dropped, not shown. */
export function parseLeadForm(raw: unknown): LeadForm | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;
  const key = asText(data.key, 120);
  if (!key || !Array.isArray(data.fields)) return null;

  const seen = new Set<string>();
  const fields: LeadField[] = [];
  for (const item of data.fields) {
    if (!item || typeof item !== "object") continue;
    const f = item as Record<string, unknown>;
    const id = asText(f.id, 64);
    if (!id || seen.has(id) || !/^[A-Za-z][\w-]*$/.test(id) || !isType(f.type)) continue;
    const options = Array.isArray(f.options)
      ? (f.options as unknown[])
          .map((o): LeadFieldOption => {
            if (typeof o === "string") return { value: o, label: o };
            const x = o as { value?: unknown; label?: unknown; when?: unknown };
            const when = asText(x?.when, 200);
            return { value: asText(x?.value, 200), label: asText(x?.label, 200), ...(when ? { when } : {}) };
          })
          .filter((o) => o.value && o.label)
          .filter((o, i, all) => all.findIndex((x) => x.value === o.value && x.when === o.when) === i)
      : undefined;
    if ((f.type === "select" || f.type === "radio") && !options?.length) continue;
    seen.add(id);
    fields.push({
      id,
      label: asText(f.label, 300) || id,
      type: f.type,
      required: f.required === true,
      placeholder: asText(f.placeholder, 200) || undefined,
      help: asText(f.help, 500) || undefined,
      options,
      // only a question already read above can decide this one's list
      dependsOn: seen.has(asText(f.dependsOn, 64)) && asText(f.dependsOn, 64) !== id ? asText(f.dependsOn, 64) : undefined,
      min: asNumber(f.min),
      max: asNumber(f.max),
      step: asNumber(f.step),
      minLength: asNumber(f.minLength),
      maxLength: asNumber(f.maxLength),
      pattern: asText(f.pattern, 300) || undefined,
      patternMessage: asText(f.patternMessage, 200) || undefined,
      width: f.width === "half" ? "half" : "full",
    });
  }

  const consent = data.consent && typeof data.consent === "object" ? (data.consent as Record<string, unknown>) : null;
  return {
    key,
    version: asNumber(data.version) ?? 0,
    status: data.status === "closed" ? "closed" : "open",
    title: asText(data.title, 200) || "Enquiry",
    intro: asText(data.intro, 1000) || undefined,
    submitLabel: asText(data.submitLabel, 60) || "Submit",
    closedMessage: asText(data.closedMessage, 1000) || undefined,
    fields,
    consent: consent && asText(consent.text, 1000) ? { required: consent.required !== false, text: asText(consent.text, 1000) } : undefined,
  };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** An Indian mobile number: 10 digits starting 6-9, with an optional +91 or 0 in front and spaces or dashes inside. */
const MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;
/** The choices of a question offered for these answers: all of them, or those of the answer it follows. */
export function optionsFor(field: LeadField, answers: LeadAnswers): LeadFieldOption[] {
  const picked = field.dependsOn ? answers[field.dependsOn] : undefined;
  return (field.options || []).filter((o) => !o.when || o.when === picked);
}

/** The answers without a choice that is no longer in its list (the school was changed after the programme was picked). */
export function dropStaleAnswers(form: LeadForm, answers: LeadAnswers): LeadAnswers {
  const next = { ...answers };
  for (const field of form.fields) {
    if (!field.dependsOn || typeof next[field.id] !== "string" || !next[field.id]) continue;
    if (!optionsFor(field, next).some((o) => o.value === next[field.id])) delete next[field.id];
  }
  return next;
}

export const normaliseMobile = (value: string) => value.replace(/[\s-]/g, "");

/** The same checks the Desk repeats on its side. Returns a message per field that is wrong; empty when all is well. */
export function validateLeadAnswers(form: LeadForm, answers: LeadAnswers, consentGiven: boolean): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of form.fields) {
    const raw = answers[field.id];
    if (field.type === "checkbox") {
      if (field.required && raw !== true) errors[field.id] = "Please tick this box.";
      continue;
    }
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (field.required) errors[field.id] = field.type === "select" || field.type === "radio" ? "Please choose one." : "This is required.";
      continue;
    }
    if (field.minLength !== undefined && value.length < field.minLength) errors[field.id] = `Please enter at least ${field.minLength} characters.`;
    else if (field.maxLength !== undefined && value.length > field.maxLength) errors[field.id] = `Please keep it within ${field.maxLength} characters.`;
    else if (field.type === "email" && !EMAIL.test(value)) errors[field.id] = "Please enter a valid email address.";
    else if (field.type === "tel" && !MOBILE.test(normaliseMobile(value))) errors[field.id] = "Please enter a valid 10-digit mobile number.";
    else if (field.type === "number") {
      const n = Number(value);
      if (!Number.isFinite(n)) errors[field.id] = "Please enter a number.";
      else if (field.min !== undefined && n < field.min) errors[field.id] = `Please enter ${field.min} or more.`;
      else if (field.max !== undefined && n > field.max) errors[field.id] = `Please enter ${field.max} or less.`;
    } else if ((field.type === "select" || field.type === "radio") && !optionsFor(field, answers).some((o) => o.value === value)) {
      errors[field.id] = "Please choose one of the options.";
    } else if (field.type === "date" && Number.isNaN(Date.parse(value))) errors[field.id] = "Please enter a valid date.";
    if (!errors[field.id] && field.pattern) {
      try {
        if (!new RegExp(`^(?:${field.pattern})$`).test(value)) errors[field.id] = field.patternMessage || "Please check this answer.";
      } catch {
        // A pattern the browser cannot read is the Desk's to fix; the Desk still checks the answer.
      }
    }
  }
  if (form.consent?.required && !consentGiven) errors.__consent = "Please give your consent to be contacted.";
  return errors;
}

/** What is sent: trimmed text, mobile numbers without spaces or dashes, and only the fields the form has. */
export function cleanLeadAnswers(form: LeadForm, answers: LeadAnswers): LeadAnswers {
  const out: LeadAnswers = {};
  for (const field of form.fields) {
    const raw = answers[field.id];
    if (field.type === "checkbox") out[field.id] = raw === true;
    else if (typeof raw === "string" && raw.trim()) out[field.id] = field.type === "tel" ? normaliseMobile(raw.trim()) : raw.trim();
  }
  return out;
}

const withTimeout = async (url: string, init: RequestInit, ms: number) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal, credentials: "omit", mode: "cors" });
  } finally {
    clearTimeout(timer);
  }
};

export async function fetchLeadForm(apiBase: string, key: string): Promise<LeadForm | null> {
  try {
    const response = await withTimeout(`${apiBase}/lead-forms/${encodeURIComponent(key)}`, { headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
    if (!response.ok) return null;
    // ONE answers { data: form } (its one shape for every answer)
    const body = (await response.json()) as { data?: unknown };
    return parseLeadForm(body?.data);
  } catch {
    return null;
  }
}

export async function submitLead(
  apiBase: string,
  form: LeadForm,
  answers: LeadAnswers,
  extras: { consent: boolean; honeypot: string; page: string; referrer: string; utm: Record<string, string> },
): Promise<SubmitResult> {
  try {
    const response = await withTimeout(
      `${apiBase}/lead-forms/${encodeURIComponent(form.key)}/submissions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          formVersion: form.version,
          answers: cleanLeadAnswers(form, answers),
          consent: extras.consent,
          website: extras.honeypot,
          source: { page: extras.page, referrer: extras.referrer, utm: extras.utm },
        }),
      },
      15000,
    );
    // ONE answers { data } when it saved, else { error: { code, message, details } }
    const body = (await response.json().catch(() => ({}))) as { data?: Record<string, unknown>; error?: Record<string, unknown> };
    const error = body.error && typeof body.error === "object" ? body.error : {};
    const message = asText(error.message, 1000) || undefined;
    if (response.status === 201 || response.status === 200) {
      const data = body.data ?? {};
      const ty = (data.thankYou ?? {}) as Record<string, unknown>;
      return {
        kind: "saved",
        reference: asText(data.reference, 60),
        thankYou: { title: asText(ty.title, 200) || "Thank you", message: asText(ty.message, 3000) },
      };
    }
    if (response.status === 422 && error.code === "FORM_CHANGED") return { kind: "form_changed", message };
    if (response.status === 422 || response.status === 400) {
      const fieldErrors: Record<string, string> = {};
      const details = error.details && typeof error.details === "object" ? (error.details as { fields?: unknown }).fields : undefined;
      if (details && typeof details === "object") {
        for (const [id, text] of Object.entries(details as Record<string, unknown>)) fieldErrors[id] = asText(text, 300);
      }
      return { kind: "invalid", fieldErrors, message };
    }
    if (response.status === 409) return { kind: "closed", message };
    if (response.status === 429) return { kind: "rate_limited", message };
    return { kind: "network", message };
  } catch {
    return { kind: "network" };
  }
}

/** The UTM tags and page the lead came from, for the Desk's source column. */
export function leadSource(location: { pathname: string; search: string }, referrer: string) {
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const name of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const value = params.get(name);
    if (value) utm[name] = value.slice(0, 200);
  }
  return { page: location.pathname, referrer: referrer.slice(0, 500), utm };
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  FaDownload,
  FaEye,
  FaFileSignature,
  FaLandmark,
  FaSearch,
  FaShieldAlt,
  FaTimes,
} from "@/components/icons";
import UniversitySectionHeader from "@/components/UniversitySectionHeader";
import { SITE_CONTACT } from "@/lib/shared/site-constants";
import {
  LATEST_UGC_PROFORMA,
  UGC_PROFORMA_FAQS,
  UGC_PROFORMA_GROUPS,
  appendixAnchor,
  formatFileSize,
  type ProformaDocument,
  type ProformaGroup,
} from "@/data/ugc-proforma";

// One colour per group, used for the binder tabs and the index rows. Text colour is chosen for contrast.
const GROUP_STYLE: Record<ProformaGroup, { tab: string; text: string; dot: string }> = {
  Submission: { tab: "bg-[#0d315c]", text: "text-white", dot: "bg-[#0d315c]" },
  Establishment: { tab: "bg-[#017a55]", text: "text-white", dot: "bg-[#017a55]" },
  "Academic programmes": { tab: "bg-[#1d5fa8]", text: "text-white", dot: "bg-[#1d5fa8]" },
  "Faculty & staff": { tab: "bg-[#ffaf3a]", text: "text-[#0d315c]", dot: "bg-[#ffaf3a]" },
  Infrastructure: { tab: "bg-[#4a5d78]", text: "text-white", dot: "bg-[#4a5d78]" },
  "Governance & finance": { tab: "bg-[#a4472a]", text: "text-white", dot: "bg-[#a4472a]" },
};

const proforma = LATEST_UGC_PROFORMA;
const appendices = proforma.documents.filter((doc) => doc.appendix);
const searchText = (doc: ProformaDocument) =>
  `${doc.title} ${doc.appendix ? `appendix ${doc.appendix}` : ""} ${doc.group}`.toLowerCase();

function DocumentRow({ doc }: { doc: ProformaDocument }) {
  const style = GROUP_STYLE[doc.group];
  const name = doc.appendix ? `Appendix ${doc.appendix}` : doc.no === 0 ? "Covering letter" : "Proforma";
  return (
    <li id={appendixAnchor(doc)} className="scroll-mt-40 group relative flex flex-col sm:flex-row bg-white border border-[#d8e8fb] cut-corner-panel overflow-hidden transition-shadow hover:shadow-[0_12px_30px_-12px_rgba(13,49,92,0.25)]">
      <div className={`${style.tab} ${style.text} flex sm:flex-col items-center justify-between sm:justify-center gap-1 px-4 py-2 sm:py-5 sm:w-24 shrink-0`}>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{doc.appendix ? "Appendix" : doc.no === 0 ? "Letter" : "Item 1"}</span>
        <span className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl font-bold leading-none">{doc.appendix ?? (doc.no === 0 ? "✉" : "P")}</span>
      </div>
      <div className="flex-1 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5 flex items-center gap-2">
            <span className={`inline-block w-2 h-2 rounded-full ${style.dot}`} aria-hidden="true" />
            {doc.group}
            {doc.no > 0 && <span className="text-slate-500">· S.No. {String(doc.no).padStart(2, "0")}</span>}
          </p>
          <h3 className="text-base sm:text-lg font-black text-[#0d315c] leading-snug">{doc.title}</h3>
          <p className="mt-2 text-xs font-semibold text-slate-500">
            {doc.pages !== "—" && <>Pages {doc.pages} of the submission · </>}
            {doc.pageCount} {doc.pageCount === 1 ? "page" : "pages"} · PDF, {formatFileSize(doc.bytes)}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <a
            href={doc.href}
            target="_blank"
            rel="noopener"
            aria-label={`View ${name} (PDF, opens in a new tab)`}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-[#0d315c] border border-[#0d315c]/20 bg-[#f8fbff] cut-corner-badge hover:border-[#019e6e] hover:text-[#017a55] transition-colors"
          >
            <FaEye aria-hidden="true" /> View
          </a>
          <a
            href={doc.href}
            download
            aria-label={`Download ${name} (PDF, ${formatFileSize(doc.bytes)})`}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white bg-[#0d315c] cut-corner-badge hover:bg-[#017a55] transition-colors"
          >
            <FaDownload aria-hidden="true" /> Download
          </a>
        </div>
      </div>
    </li>
  );
}

export default function UgcProforma() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<ProformaGroup | "All">("All");

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return proforma.documents.filter(
      (doc) => (group === "All" || doc.group === group) && words.every((word) => searchText(doc).includes(word))
    );
  }, [query, group]);

  const ledger = [
    { label: "Submitted to", value: proforma.addressedTo },
    { label: "Submitted on", value: proforma.submittedOn },
    { label: "In reply to", value: proforma.reference },
    { label: "Attested by", value: proforma.attestedBy },
  ];

  return (
    <div className="min-h-screen bg-[#f8fbff] selection:bg-[#019e6e] selection:text-white">
      {/* ================= HERO: the file as submitted ================= */}
      <section className="relative pt-12 pb-14 md:pt-20 md:pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute inset-0 bg-white" />
          <div className="absolute inset-0 bg-[radial-gradient(at_0%_0%,rgba(1,158,110,0.08)_0,transparent_50%),radial-gradient(at_100%_0%,rgba(13,49,92,0.1)_0,transparent_50%)]" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(#0d315c 1px, transparent 1px), linear-gradient(90deg, #0d315c 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>

        <div className="smru-container relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-500">
              <Link href="/" className="hover:text-[#017a55]">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/mandatory-disclosure" className="hover:text-[#017a55]">Mandatory Disclosure</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[#0d315c]">UGC Proforma</span>
            </nav>

            <div className="mb-6 inline-flex items-center gap-3 border border-[#0d315c]/10 bg-white/80 backdrop-blur-md px-5 py-2.5 cut-corner-badge shadow-sm">
              <FaLandmark className="text-[#019e6e]" size={15} aria-hidden="true" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#0d315c]/70">Submitted to the UGC</span>
            </div>

            <h1 className="smru-h1 mb-5">
              UGC Proforma <span className="text-[#019e6e] whitespace-nowrap">{proforma.yearLabel}</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#ffaf3a] cut-corner-underline mb-6" />

            <p className="max-w-2xl text-slate-600 font-medium text-lg leading-relaxed mb-8">
              St. Mary&apos;s University (SMRU) — St. Mary&apos;s Rehabilitation University — reported its legal status,
              programmes, admissions, fees, faculty, infrastructure, governance and finances to the University Grants
              Commission in the prescribed <em>Proforma for submission of information by State Private Universities for
              ascertaining their norms and standards</em>. The complete submission is published here, as filed.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#d8e8fb] border border-[#d8e8fb] cut-corner-panel overflow-hidden mb-8">
              {ledger.map((item) => (
                <div key={item.label} className="bg-white px-5 py-4">
                  <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">{item.label}</dt>
                  <dd className="text-sm font-bold text-[#0d315c] leading-snug">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={proforma.complete.href}
                download
                className="inline-flex items-center gap-4 px-6 py-4 bg-[#0d315c] text-white cut-corner-badge hover:bg-[#017a55] transition-colors shadow-lg"
              >
                <FaDownload className="shrink-0" aria-hidden="true" />
                <span className="flex flex-col text-left">
                  <span className="font-black text-sm uppercase tracking-wider whitespace-nowrap">Complete submission</span>
                  <span className="text-xs font-semibold text-white/75 whitespace-nowrap">
                    {proforma.complete.pageCount} pages · PDF, {formatFileSize(proforma.complete.bytes)}
                  </span>
                </span>
              </a>
              <a
                href="#index-of-documents"
                className="inline-flex items-center justify-center px-6 py-4 bg-white text-[#0d315c] font-black text-sm uppercase tracking-wider whitespace-nowrap border border-[#0d315c]/15 cut-corner-badge hover:border-[#019e6e] transition-colors"
              >
                Browse the index
              </a>
            </div>
          </div>

          {/* The binder: one tab per appendix, as in the filed copy */}
          <div className="relative mx-auto w-full max-w-md hidden md:block" aria-label="Appendices" role="navigation">
            <div className="relative flex">
              <div className="relative flex-1 bg-white border border-[#d8e8fb] cut-corner-panel shadow-[0_30px_60px_-25px_rgba(13,49,92,0.45)] p-6 sm:p-8 min-h-[30rem] sm:min-h-[34rem] flex flex-col">
                <div className="absolute inset-y-0 left-6 w-px bg-[#d8e8fb]" aria-hidden="true" />
                <div className="pl-6 flex-1 flex flex-col">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">University Grants Commission</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Proforma · State Private Universities</p>
                  <div className="my-8 h-px bg-gradient-to-r from-[#0d315c]/30 to-transparent" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-cinzel)] text-2xl font-bold text-[#0d315c] leading-tight">
                    St. Mary&apos;s Rehabilitation University
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-500">Information for ascertaining norms and standards</p>
                  <p className="mt-6 font-[family-name:var(--font-cinzel)] text-5xl font-bold text-[#019e6e] whitespace-nowrap">{proforma.yearLabel}</p>
                  <div className="mt-auto pt-10 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Index of documents</p>
                      <p className="text-sm font-black text-[#0d315c]">{proforma.documents.filter((doc) => doc.no > 0).length} items · {appendices.length} appendices</p>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-[#1d5fa8]/40 text-[#1d5fa8] px-3 py-2 -rotate-6 rounded-sm">
                      <FaFileSignature aria-hidden="true" />
                      <span className="text-[10px] font-black uppercase tracking-[0.15em] leading-tight">Attested<br />Registrar</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* index tabs down the fore-edge */}
              <ol className="flex flex-col justify-between py-3 -ml-px">
                {appendices.map((doc) => {
                  const style = GROUP_STYLE[doc.group];
                  return (
                    <li key={doc.href}>
                      <a
                        href={`#${appendixAnchor(doc)}`}
                        title={`Appendix ${doc.appendix}: ${doc.title}`}
                        aria-label={`Appendix ${doc.appendix}: ${doc.title}`}
                        className={`${style.tab} ${style.text} block w-11 text-center text-[9px] font-black leading-[1.35rem] rounded-r-md shadow-sm hover:w-14 hover:brightness-110 transition-all`}
                      >
                        {doc.appendix}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDEX OF DOCUMENTS ================= */}
      <section id="index-of-documents" className="smru-section bg-white border-y border-[#d8e8fb] scroll-mt-24">
        <div className="smru-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <UniversitySectionHeader title="Index of Documents" align="left" className="mb-3" />
              <p className="text-slate-600 font-medium leading-relaxed">
                The index exactly as filed with the Commission. Each item opens on its own, so you can read one appendix
                without downloading the whole submission. Page numbers are those printed in the submission.
              </p>
            </div>
          </div>

          <div className="z-20 md:sticky md:top-[calc(var(--site-header)-1px)] md:transition-[top] md:duration-500 -mx-2 px-2 py-3 bg-white/95 backdrop-blur-md border-b border-[#eef4fb] mb-6">
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
              <label className="relative flex-1 max-w-xl">
                <span className="sr-only">Search the index of documents</span>
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search: faculty, fee, minutes, laboratories, XIV…"
                  className="w-full pl-11 pr-10 py-3 text-sm font-semibold text-[#0d315c] bg-[#f8fbff] border border-[#d8e8fb] rounded-lg focus:outline-none focus:border-[#019e6e] focus:ring-2 focus:ring-[#019e6e]/20"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0d315c]">
                    <FaTimes aria-hidden="true" />
                  </button>
                )}
              </label>
              <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by type">
                {(["All", ...UGC_PROFORMA_GROUPS] as const).map((item) => {
                  const active = group === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setGroup(item)}
                      className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-black rounded-full border transition-colors ${
                        active ? "bg-[#0d315c] border-[#0d315c] text-white" : "bg-white border-[#d8e8fb] text-[#0d315c] hover:border-[#0d315c]/40"
                      }`}
                    >
                      {item !== "All" && <span className={`w-2 h-2 rounded-full ${GROUP_STYLE[item].dot}`} aria-hidden="true" />}
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="mt-2 text-xs font-bold text-slate-500" aria-live="polite">
              Showing {shown.length} of {proforma.documents.length} documents
            </p>
          </div>

          {shown.length ? (
            <ol className="space-y-4">
              {shown.map((doc) => (
                <DocumentRow key={doc.href} doc={doc} />
              ))}
            </ol>
          ) : (
            <div className="p-10 text-center border border-dashed border-[#d8e8fb] cut-corner-panel">
              <p className="font-bold text-[#0d315c]">No document matches “{query}”.</p>
              <button type="button" onClick={() => { setQuery(""); setGroup("All"); }} className="mt-3 text-sm font-black text-[#017a55] underline underline-offset-4">
                Show all documents
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================= ABOUT THE SUBMISSION ================= */}
      <section className="smru-section">
        <div className="smru-container grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <UniversitySectionHeader title="About this submission" align="left" className="mb-4" />
            {UGC_PROFORMA_FAQS.map((faq) => (
              <details key={faq.question} className="group bg-white border border-[#d8e8fb] cut-corner-panel open:shadow-md transition-shadow">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5 font-black text-[#0d315c]">
                  <h3 className="text-base">{faq.question}</h3>
                  <span className="text-[#019e6e] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 -mt-1 text-sm text-slate-600 font-medium leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>

          <aside className="space-y-6">
            <div className="cut-corner-panel bg-[#0d315c] p-7 text-white shadow-2xl">
              <FaShieldAlt className="text-[#ffaf3a] mb-4" size={22} aria-hidden="true" />
              <h2 className="text-xl font-black mb-3">Verify a page</h2>
              <p className="text-sm text-white/75 font-medium leading-relaxed mb-5">
                Each page was attested by the Registrar. For a certified copy or a question about an entry, write to the
                Registrar&apos;s Office.
              </p>
              <a href={`mailto:${SITE_CONTACT.registrarEmail}`} className="inline-flex items-center gap-2 text-sm font-black text-[#ffaf3a] underline underline-offset-4 break-all">
                {SITE_CONTACT.registrarEmail}
              </a>
            </div>
            <nav aria-label="Related disclosures" className="p-7 bg-white border border-[#d8e8fb] cut-corner-panel">
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#017a55] mb-4">Related disclosures</h2>
              <ul className="space-y-3 text-sm font-bold">
                <li><Link href="/mandatory-disclosure" className="text-[#0d315c] hover:text-[#017a55]">Mandatory Disclosure</Link></li>
                <li><Link href="/ugc-disclosure" className="text-[#0d315c] hover:text-[#017a55]">UGC Disclosure</Link></li>
                <li><Link href="/approvals-recognitions" className="text-[#0d315c] hover:text-[#017a55]">Approvals &amp; Recognitions</Link></li>
              </ul>
            </nav>
          </aside>
        </div>
      </section>
    </div>
  );
}

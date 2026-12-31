"use client";

import React, { useState } from "react";
import { FaCalendarAlt, FaClock, FaDownload, FaEye, FaFileSignature, FaMapMarkerAlt } from "@/components/icons";
import { GOVERNING_BODY_MEETINGS, type GoverningBodyMeeting } from "@/data/governance-minutes";

const newestFirst = [...GOVERNING_BODY_MEETINGS].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
const kb = (bytes: number) => `${Math.max(1, Math.round(bytes / 1024))} KB`;
const shortDate = (meeting: GoverningBodyMeeting) => {
  const [day, month, year] = meeting.date.split(" ");
  return { day, month: month.slice(0, 3), year };
};

/** The Governing Body's minute book: one tab per meeting, the open page shows every agenda item and its resolution. */
export default function GoverningBodyMinutes() {
  const [openNumber, setOpenNumber] = useState(newestFirst[0]?.number);
  const meeting = GOVERNING_BODY_MEETINGS.find((m) => m.number === openNumber) ?? newestFirst[0];
  if (!meeting) return null;

  return (
    <section id="governing-body-minutes" aria-labelledby="governing-body-minutes-title" className="scroll-mt-24 smru-section bg-[#f8fbff] border-y border-[#d8e8fb]">
      <div className="smru-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#017a55] mb-3">Governing Council · Statutory record</p>
            <h2 id="governing-body-minutes-title" className="text-3xl md:text-4xl font-black text-[#0d315c] tracking-tight">
              Minutes of the Governing Body
            </h2>
            <p className="mt-3 text-slate-600 font-medium leading-relaxed">
              Every meeting of the Governing Body, its agenda and the resolution on each item, as recorded in the minutes
              signed by the Chairperson (Chancellor) and the Member Secretary (Registrar).
            </p>
          </div>
          <p className="text-sm font-bold text-[#0d315c]/70">
            {GOVERNING_BODY_MEETINGS.length} meetings · {GOVERNING_BODY_MEETINGS[0].date} to {GOVERNING_BODY_MEETINGS[GOVERNING_BODY_MEETINGS.length - 1].date}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[17rem_1fr] gap-6 lg:gap-8 items-start">
          {/* Meeting tabs: the spine of the minute book */}
          <div role="tablist" aria-label="Governing Body meetings" aria-orientation="vertical" className="flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 lg:sticky lg:top-32">
            {newestFirst.map((m) => {
              const active = m.number === meeting.number;
              const d = shortDate(m);
              return (
                <button
                  key={m.number}
                  type="button"
                  role="tab"
                  id={`gb-tab-${m.number}`}
                  aria-selected={active}
                  aria-controls="gb-minutes-panel"
                  onClick={() => setOpenNumber(m.number)}
                  className={`shrink-0 w-56 lg:w-full text-left flex items-center gap-4 p-4 border cut-corner-panel transition-all ${
                    active ? "bg-[#0d315c] border-[#0d315c] text-white shadow-lg" : "bg-white border-[#d8e8fb] text-[#0d315c] hover:border-[#019e6e]/50"
                  }`}
                >
                  <span className={`flex flex-col items-center justify-center w-14 h-14 shrink-0 ${active ? "bg-white/10" : "bg-[#f8fbff] border border-[#d8e8fb]"}`}>
                    <span className="text-lg font-black leading-none">{d.day}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest">{d.month}</span>
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[10px] font-black uppercase tracking-[0.2em] ${active ? "text-[#ffaf3a]" : "text-[#017a55]"}`}>{d.year}</span>
                    <span className="block text-sm font-black leading-snug">{m.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* The open page */}
          <article id="gb-minutes-panel" role="tabpanel" aria-labelledby={`gb-tab-${meeting.number}`} className="bg-white border border-[#d8e8fb] cut-corner-panel shadow-[0_20px_50px_-25px_rgba(13,49,92,0.35)] overflow-hidden">
            <header className="p-6 md:p-8 border-b border-[#eef4fb] bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Minutes of the meeting</p>
              <h3 className="mt-2 text-2xl md:text-3xl font-black text-[#0d315c] tracking-tight">{meeting.title}</h3>
              <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
                <div className="flex items-center gap-2"><FaCalendarAlt className="text-[#019e6e]" aria-hidden="true" /><dt className="sr-only">Date</dt><dd>{meeting.day}, {meeting.date}</dd></div>
                <div className="flex items-center gap-2"><FaClock className="text-[#019e6e]" aria-hidden="true" /><dt className="sr-only">Time</dt><dd>{meeting.time}</dd></div>
                {meeting.venue && <div className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#019e6e]" aria-hidden="true" /><dt className="sr-only">Venue</dt><dd>{meeting.venue}</dd></div>}
              </dl>
            </header>

            <ol className="divide-y divide-[#eef4fb]">
              {meeting.items.map((item) => (
                <li key={item.no} className="p-6 md:px-8 grid grid-cols-1 md:grid-cols-[6rem_1fr] gap-2 md:gap-6">
                  <span className="text-xs font-black tracking-[0.15em] text-[#017a55] pt-0.5">{item.no}</span>
                  <div>
                    <h4 className="text-base font-black text-[#0d315c] leading-snug">{item.title}</h4>
                    <p className="mt-3 border-l-4 border-[#019e6e] bg-[#f2fbf8] px-4 py-3 text-sm font-medium leading-relaxed text-slate-700 whitespace-pre-line">
                      {/^(Resolved|1\.)/.test(item.resolution) && <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#017a55] mb-1">Resolution</span>}
                      {item.resolution}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <footer className="p-6 md:p-8 border-t border-[#eef4fb] bg-[#f8fbff] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                <FaFileSignature className="text-[#1d5fa8] shrink-0" aria-hidden="true" />
                Signed by the Chairperson (Chancellor) and the Member Secretary (Registrar). The signed scan is the record.
              </p>
              <div className="flex gap-2 shrink-0">
                <a href={meeting.href} target="_blank" rel="noopener" aria-label={`View the signed minutes of the ${meeting.title} (PDF, opens in a new tab)`} className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-[#0d315c] border border-[#0d315c]/20 bg-white cut-corner-badge hover:border-[#019e6e]">
                  <FaEye aria-hidden="true" /> View
                </a>
                <a href={meeting.href} download aria-label={`Download the signed minutes of the ${meeting.title} (PDF, ${kb(meeting.bytes)})`} className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white bg-[#0d315c] cut-corner-badge hover:bg-[#017a55]">
                  <FaDownload aria-hidden="true" /> Signed minutes · {meeting.pages} pages, {kb(meeting.bytes)}
                </a>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}

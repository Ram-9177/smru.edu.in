"use client";
// C:\Projects\my_fullstack_app\frontend1\my-app\src\pages\About.jsx
import React, { useEffect, useState } from "react";
import Link from "next/link";

import abstractHeroBg from "../assets/abstract-hero-bg.webp";
import logo from "../assets/Logo.webp";
// at the other imports…
import LeadershipBoards from "../components/LeadershipBoards";
import GoverningBodyMinutes from "../components/GoverningBodyMinutes";
import UniversitySectionHeader from "../components/UniversitySectionHeader";
import { ConnectedPillars, WindingRoadTimeline } from "../components/InfographicSections";
import { leadershipGroups } from "../data/leaders";  // <-- add this
import { resolveAssetSrc } from "@/lib/shared/media";


import {
  FaTrophy,
  FaHeart,
  FaLightbulb,
  FaUniversity,
  FaBuilding,
  FaBookOpen,
  FaChalkboardTeacher,
  FaFlask,
  FaUsers,
  FaGraduationCap,
  FaGlobe,
  FaPaintBrush,
  FaLaptopMedical,
} from "@/components/icons";
import FAQSection from "../components/FAQSection";
import { LinkGridSection } from "@/components/seo/PageSections";
import { LOCATION_LINKS } from "@/lib/seo/info-pages";
import { PAGES_LAST_REVIEWED } from "@/lib/shared/site-constants";
import { ABOUT_FAQS } from "@/data/about-faqs";

/* --------------------------------
   Helpers
--------------------------------- */
const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* --------------------------------
   Page: About (ordered as requested)
--------------------------------- */
export default function About() {
  const [openObjective, setOpenObjective] = useState(0);


  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -5% 0px" }
    );
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (inViewport) {
        el.classList.add("is-visible");
        return;
      }

      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* ---- Journey: unchanged ---- */
  const journeyData = [
    { year: "1996", title: "Engineering Foundation – Hyderabad", description: "St. Mary’s College of Engineering & Technology opens at Deshmukhi, launching the St. Mary’s legacy.", icon: <FaBuilding aria-hidden />, side: "left" },
    { year: "1998", title: "Management Studies Begin", description: "St. Mary’s P.G. College (MBA) starts, adding business education.", icon: <FaBookOpen aria-hidden />, side: "right" },
    { year: "1999", title: "Technology P.G. Expansion", description: "MCA programme established, strengthening IT studies.", icon: <FaLaptopMedical aria-hidden />, side: "left" },
    { year: "2006", title: "Teacher-Education Entry", description: "B.Ed. colleges open in Hyderabad and Podili (Prakasam).", icon: <FaChalkboardTeacher aria-hidden />, side: "right" },
    { year: "2007", title: "Twin Growth Spurts", description: "Hyderabad Pharmacy College added; in Guntur, Engineering, P.G. Centre & Pharmacy colleges launch at Chebrolu.", icon: <FaFlask aria-hidden />, side: "left" },
    { year: "2008", title: "Inclusive & Regional Reach", description: "Women’s Engineering College; PGDM colleges in Hyderabad; MBA & MCA colleges at Podili (Prakasam).", icon: <FaUsers aria-hidden />, side: "right" },
    { year: "2009", title: "Integrated & Tech Leap", description: "Integrated Campus Hyderabad and CE&T Patancheru start; Sree Harsha Technologies training centre opens.", icon: <FaGraduationCap aria-hidden />, side: "left" },
    { year: "2011", title: "Pan-India Presence – Kolkata", description: "St. Mary’s Technical Campus Kolkata launches with Engineering, Management & MCA schools.", icon: <FaGlobe aria-hidden />, side: "right" },
    { year: "2020", title: "Creative & Digital Frontier", description: "Visual Arts & Design Degree College opens; tele-rehab and digital-health pilots roll out.", icon: <FaPaintBrush aria-hidden />, side: "left" },
    { year: "2025", title: "St. Mary's University", description: "A rehabilitation-focused private university dedicated to rehabilitation sciences.", icon: <FaUniversity aria-hidden />, side: "right" },
  ];

  const coreObjectives = [
    {
      title: "Rehabilitation-Led Purpose",
      benefit: "Transforming Lives Through Care",
      description:
        "We are dedicated to advancing rehabilitation sciences, ensuring that every program we offer is deeply integrated with the principles of restorative care, ethical practice, and community well-being.",
    },
    {
      title: "Six-School Academic Model",
      benefit: "Depth and Specialization",
      description:
        "Our structure of six focused schools allows students to dive deeply into Rehabilitation, Healthcare, Allied Sciences, Assistive Technology, Law, Management, and Technology, fostering both specialisation and multidisciplinary collaboration.",
    },
    {
      title: "Student-First Learning",
      benefit: "Practical, Empathetic Education",
      description:
        "We prioritize clinical exposure, evidence-based research, and hands-on laboratory work. Our learning environments are built to support student growth, resilience, and professional confidence.",
    },
    {
      title: "Inclusive Education and Professional Readiness",
      benefit: "Careers with Impact",
      description:
        "By embedding inclusive practices directly into our curriculum, we ensure that our graduates are not just ready for the workforce—they are ready to lead with empathy and make a tangible difference in society.",
    },
    {
      title: "Public Transparency",
      benefit: "Institutional Accountability",
      description:
        "We maintain clear, accessible records of our operations, academic policies, and compliance standards, fostering trust with students, parents, and regulatory bodies.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative w-full overflow-hidden min-h-[46vh] flex items-center justify-center">
        {/* Clean Institutional 'Light Wash' Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0fdfa] via-[#f8fafc] to-[#eff6ff]" />

        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Abstract Image Hero */}
          <img 
            src={resolveAssetSrc(abstractHeroBg)} 
            alt="Abstract Background" 
            className="absolute inset-0 h-full w-full object-cover opacity-[0.05] scale-105" 
          />
          {/* Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[#f5f9ff]" />
        </div>

        <div className="smru-container relative z-20 pt-8 md:pt-16 pb-6 md:pb-12 flex flex-col items-center justify-center text-center">
          <h1 className="smru-h1 text-[#0d315c] flex flex-col items-center" data-reveal="fade-up">
            About 
            <span className="text-[#25b895] text-[0.4em] tracking-normal mt-4 block font-bold capitalize">
              St. Mary's University
            </span>
          </h1>
          <div className="mt-4 h-1.5 w-20 cut-corner-badge bg-[#ffaf3a] mx-auto" data-reveal="fade-up" style={{ "--delay": "0.1s" }} />
          <p
            className="mt-7 max-w-4xl text-[#0f1736] text-[clamp(0.95rem,1.45vw,1.55rem)] leading-[1.35] font-semibold"
            data-reveal="fade-up"
            style={{ "--delay": "0.08s" }}
          >
            St. Mary's University (SMRU), Hyderabad — legally St. Mary's Rehabilitation University — is a UGC-recognised private university that empowers healthcare, allied-health, nursing, psychology, engineering and law professionals to transform lives through practice-led education, research, and compassionate care across its six schools.
          </p>
        </div>
      </section>

      {/* 1) WHO WE ARE & PURPOSE */}
      <section id="overview" className="scroll-mt-24 smru-section bg-white">
        <div className="smru-container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <UniversitySectionHeader
              title="Who St. Mary's University Is"
              align="left"
              titleClassName="text-3xl font-extrabold tracking-tight"
              className="mb-0"
            />
            <div
              className="mt-4 space-y-4 text-slate-700 text-[1.04rem] leading-relaxed"
              data-reveal="fade-up"
              style={{ "--delay": "0.08s" }}
            >
              <p>
                <strong>St. Mary's University</strong> is an institution dedicated to preparing skilled, ethical, and practice-ready professionals across rehabilitation, healthcare, allied sciences, assistive technology, law, management, technology, and multidisciplinary fields.
              </p>
              <p>
                Our <strong>six-school academic model</strong> focuses on delivering depth and specialisation. We blend rigorous clinical training, evidence-based research, and a culture of empathy to create a <strong>student-first learning</strong> environment. 
              </p>
              <p>
                Through hands-on experience in modern labs, clinics, and partner hospitals, we champion <strong>inclusive education and professional readiness</strong>, ensuring our graduates are equipped to restore mobility, independence, and quality of life in their communities.
              </p>
            </div>
          </div>
          <div className="flex justify-center" data-reveal="fade-left">
            <img
              src={resolveAssetSrc(logo)}
              alt="St. Mary's University Logo"
              className="w-full max-w-[420px] object-contain drop-shadow-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 2) OFFICIAL ESTABLISHMENT & RECOGNITION */}
      <section id="establishment" className="scroll-mt-24 smru-section bg-slate-50">
        <div className="smru-container text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white text-[#0d315c] mb-8 shadow-sm border border-slate-200 overflow-hidden p-3">
            <img src="/assets/stmarys-logo-256.webp" alt="St. Mary's University Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0d315c] tracking-tight mb-4">
            Official Establishment & Recognition
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-24 cut-corner-underline bg-[#ffaf3a]" />
          
          <p className="mt-8 text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
            St. Mary's University is established through Telangana Gazette Act No. 10 of 2026 and is recognized by the University Grants Commission under Section 2(f) of the UGC Act, 1956. We maintain strict transparency across all academic and institutional operations.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/approvals-recognitions" 
              className="px-8 py-4 bg-[#0d315c] text-white rounded-lg font-bold text-sm uppercase tracking-wider shadow-md hover:bg-[#019e6e] transition-colors inline-flex items-center gap-2"
            >
              View Establishment Act
            </Link>
            <Link 
              href="/approvals-recognitions" 
              className="px-8 py-4 bg-white text-[#0d315c] border border-slate-200 rounded-lg font-bold text-sm uppercase tracking-wider shadow-md hover:bg-slate-50 transition-colors inline-flex items-center gap-2"
            >
              View UGC Recognition Letter
            </Link>
          </div>
        </div>
      </section>

      {/* 3) INSTITUTIONAL PILLARS */}
      <section id="pillars" className="scroll-mt-24 smru-section bg-white">
        <div className="smru-container">
          <div className="max-w-4xl mx-auto space-y-3">
            {coreObjectives.map((item, idx) => {
              const isOpen = openObjective === idx;
              const panelId = `objective-panel-${idx}`;
              const buttonId = `objective-button-${idx}`;
              return (
                <article key={item.title} className="cut-corner-panel bg-slate-50 shadow-sm ring-1 ring-slate-200 border-l-4 border-[#019e6e]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenObjective(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left p-5"
                  >
                    <div className="flex-1">
                      <h5 className="text-[1.08rem] font-bold text-[#0d315c] leading-snug">{item.title}</h5>
                      <p className="mt-1 text-[12px] font-bold text-[#019e6e] uppercase tracking-wide">{item.benefit}</p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 grid h-7 w-7 place-items-center cut-corner-badge bg-[#e9faf3] text-[#019e6e] transition-transform",
                        isOpen ? "rotate-180" : ""
                      )}
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                        <path d="M7 10l5 5 5-5z" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div id={panelId} role="region" aria-labelledby={buttonId} className="px-5 pb-5 text-[15px] text-slate-600 leading-relaxed border-t border-slate-200 pt-4">
                      <p>{item.description}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION / MISSION */}
      <section id="vision-mission" className="scroll-mt-24 smru-section bg-[linear-gradient(105deg,#f5f6ee_0%,#c8efdf_55%,#9fdfca_100%)]">
        <div className="smru-container">
          <div className="max-w-6xl mx-auto text-center" data-reveal="fade-up">
            <h2 className="text-[clamp(3.2rem,12vw,9.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#25b895]/50 md:whitespace-nowrap">
              Our Vision
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-[clamp(1rem,1.65vw,1.7rem)] leading-[1.45] font-medium text-[#0f172a]">
              To be a national leader in evidence-based rehabilitative education by fostering <strong>innovation</strong> and inclusivity, and by shaping compassionate healthcare professionals.
            </p>
            <p className="mt-4 text-sm font-bold text-[#019e6e]/70 uppercase tracking-widest italic">
              "Supported by an integrated clinical learning ecosystem, multidisciplinary programs, and rehabilitation-focused academic planning."
            </p>

            <div className="mx-auto mt-10 md:mt-12 h-0.5 w-[min(60vw,360px)] border-t-2 border-dashed border-[#1b2444]/40" />

            <h2
              className="mt-10 md:mt-14 text-[clamp(3.2rem,12vw,9.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#25b895]/50 md:whitespace-nowrap"
              data-reveal="fade-up"
              style={{ "--delay": "0.06s" }}
            >
              Our Mission
            </h2>
            <p
              className="mt-8 max-w-4xl mx-auto text-[clamp(1rem,1.65vw,1.7rem)] leading-[1.45] font-medium text-[#0f172a]"
              data-reveal="fade-up"
              style={{ "--delay": "0.1s" }}
            >
              To empower students with deep knowledge, practical expertise, and strong ethics—advancing <strong>rehabilitation sciences</strong>, research, and community engagement.
            </p>
            <p className="mt-4 text-sm font-bold text-[#019e6e]/70 uppercase tracking-widest italic">
              "Delivered through structured academic pathways, hands-on training, ethical practice, and community engagement."
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section id="core-values" className="scroll-mt-24 smru-section bg-white">
        <div className="smru-container text-center">
          <UniversitySectionHeader
            title="Our Core Values"
            subtitle="Principles that guide our commitment to excellence in rehabilitation education and patient care."
          />
          <ConnectedPillars
            className="mt-10"
            items={[
              { icon: <FaTrophy aria-hidden />, title: "Excellence", desc: "Academic quality, clinical readiness, and continuous improvement." },
              { icon: <FaHeart aria-hidden />, title: "Compassion", desc: "Patient-first thinking and dignity in care." },
              { icon: <FaLightbulb aria-hidden />, title: "Innovation", desc: "Assistive technology, rehabilitation research, and modern learning methods." },
              { icon: <img src="/assets/stmarys-logo-256.webp" alt="St. Mary's University Logo" className="w-6 h-6 object-contain" />, title: "Integrity", desc: "Transparent governance and ethical institutional practice." },
            ]}
          />
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="scroll-mt-24 smru-section bg-slate-50">
        <div className="smru-container">
          <div className="text-center mb-10">
            <UniversitySectionHeader
              title="Our Journey"
              subtitle="From a single engineering college to India’s foremost rehabilitation university. Our journey reflects consistent growth, innovation, and impact."
              subtitleClassName="max-w-3xl"
            />

            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <span className="inline-flex items-center cut-corner-badge border border-[#d7e9f7] bg-white px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#0d315c]">
                {journeyData.length} Milestones
              </span>
              <span className="inline-flex items-center cut-corner-badge border border-[#d7e9f7] bg-white px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#0d315c]">
                {journeyData[0]?.year} - {journeyData[journeyData.length - 1]?.year}
              </span>
              <span className="inline-flex items-center cut-corner-badge border border-[#d7e9f7] bg-white px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#0d315c]">
                Multi-Disciplinary Expansion
              </span>
            </div>
          </div>

          <WindingRoadTimeline
            items={journeyData.map((e) => ({ meta: e.year, title: e.title, desc: e.description, icon: e.icon }))}
          />
        </div>
      </section>

      {/* LEADERSHIP TABS */}
      {/* LEADERSHIP TABS */}
      <div className="bg-white smru-section">
        <div className="smru-container">
          <UniversitySectionHeader
            title="Institutional Governance"
            subtitle="The leadership structure of St. Mary's University ensures academic excellence, statutory compliance, and transparent governance."
            className="mb-12"
          />
          <p className="text-[13px] font-bold text-[#0d315c] uppercase tracking-widest mb-6 opacity-60">
            "Governance at St. Mary's University is structured to support transparent academic leadership, institutional accountability, and statutory compliance."
          </p>
          <LeadershipBoards groups={leadershipGroups} />
        </div>
      </div>

      {/* GOVERNING BODY MINUTES */}
      <GoverningBodyMinutes />

      {/* ====================== FAQ & FOOTER INFO ====================== */}
      <section id="faqs" className="scroll-mt-24 smru-section bg-[#f8fbff]">
        <div className="smru-container space-y-16">
          <FAQSection 
            customFaqs={ABOUT_FAQS}
          />
          
          <div className="pt-12 border-t border-slate-100">
             <div className="mb-8">
                <h2 className="text-2xl font-black text-[#0d315c] uppercase tracking-tight">Statutory & Public Disclosures</h2>
                <p className="mt-2 text-sm text-slate-500 font-medium">Official public information pages for applicants, parents, regulators, and institutional stakeholders.</p>
             </div>
             
             <div className="bg-white cut-corner-panel p-8 border border-slate-100 shadow-sm">
                <div className="mb-6">
                  <p className="text-[13px] font-bold text-[#019e6e] uppercase tracking-widest italic">
                    Parents and applicants can verify institutional information through public disclosure pages before applying.
                  </p>
                </div>
                <LinkGridSection 
                  title="" 
                  items={[
                    { href: "/approvals-recognitions", label: "Approvals & Recognitions", description: "Official trust and compliance disclosure location." },
                    { href: "/mandatory-disclosure", label: "Mandatory Disclosure", description: "Public record of institutional assets and statutory metrics." },
                    { href: "/admission-policy", label: "Admission Policy", description: "Official guidelines for student intake and eligibility norms." },
                    { href: "/campus-360", label: "Visit Campus", description: "Campus tour and public location guidance." },
                    LOCATION_LINKS[0],
                    { href: "/contact", label: "Contact Us", description: "Direct support for admissions and institutional queries." },
                  ].filter(Boolean)} 
                />
             </div>
             
             <div className="mt-12 text-center">
                <p className="text-sm font-semibold text-[#0d315c]">
                  Ready to explore programs? <Link href="/admissions" className="text-[#019e6e] hover:underline">Visit Admissions</Link> or speak with the admissions support team.
                </p>
                <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last reviewed: {PAGES_LAST_REVIEWED}</p>
             </div>
          </div>
        </div>
      </section>


      {/* Reveal animations */}
      <style>{`
        :root { --ease-out: cubic-bezier(.22,.95,.36,1); }
        [data-reveal]{ opacity:0; transform: translateY(14px); transition: opacity .7s var(--ease-out), transform .7s var(--ease-out); transition-delay: var(--delay, 0s); will-change: opacity, transform; }
        [data-reveal].is-visible{ opacity:1; transform:none; }
        [data-reveal=fade-up]{ transform: translateY(18px); }
        [data-reveal=fade-left]{ transform: translateX(22px); }
        [data-reveal=fade-right]{ transform: translateX(-22px); }
        [data-reveal=zoom-in]{ transform: translateY(12px); }
      `}</style>
    </>
  );
}

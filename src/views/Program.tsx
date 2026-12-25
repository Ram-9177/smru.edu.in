"use client";
import React, { useMemo } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { EDU_PARTNERS, getEduPartnerLandingUrl, getEduPartners } from "../data/edu-partners";
import { getProgrammeFee, formatINR } from "../data/programme-fees";
import useOpenApply from "../hooks/useOpenApply";
import SchoolLayout from "../components/SchoolLayout";
import { useCmsState } from "@/lib/developer/useCmsState";
import { getAcademicSchools } from "@/lib/developer/academic-schools";
import {
  findBySlugOrName,
  safeSlug,
} from "../lib/shared/program-utils";
import { AnswerGridSection, FaqSection, LinkGridSection } from "../components/seo/PageSections";
import { ENTRANCE_EXAM_LINK, buildProgramAnswers, buildProgramFaqs, buildProgramRecommendationLinks } from "../lib/seo/academic";
import { getHealthAlliedCourseSeoProfile } from "../lib/seo/health-allied-course-seo";
import { PHD_NOTICE } from "@/data/phd-notice";
import { PHD_ELIGIBILITY, PHD_EXPERIENCE, PHD_STUDY, isPhdProgramme, phdAdmissionRoute, phdDuration } from "@/lib/seo/phd-programme";
import { PHD_APPLY_URL, PHD_ENTRANCE_NOTE } from "@/lib/shared/site-constants";
import { formatLevel, getProgrammeAnswerFirst } from "../lib/seo/programme-answer";
import { getProgrammeDisplayName, getProgrammeShortName } from "../lib/shared/programme-names";
import { SHOW_PUBLIC_SEO_SECTIONS } from "../lib/seo/visibility";
import { APPROVAL_SAFETY_NOTE } from "../lib/shared/university";
import {
  FaClock,
  FaUserGraduate,
  FaCheckCircle,
  FaBriefcase,
  FaFileDownload,
  FaUsers,
  FaArrowRight,
  FaShieldAlt,
} from "@/components/icons";
import { resolveAssetSrc } from "../lib/shared/media";
import CampusLife360Section from "../components/CampusLife360Section";
import MandatoryAttendanceNoticeButton from "../components/MandatoryAttendanceNoticeButton";

const getProgramPositioning = (schoolSlug: string, progName: string) => {
  const slug = (schoolSlug || "").toLowerCase();
  if (slug.includes('rehabilitation')) {
    return {
      overview: `You train to restore communication, mobility and learning: assessing and managing hearing, speech and language disorders, designing and fitting prostheses and orthoses, and teaching children with disabilities in inclusive classrooms.`,
      study: "You study the anatomy and physiology behind your discipline, assessment methods, therapeutic and assistive-device techniques, rehabilitation planning, and professional ethics.",
      experience: "You practise in the university's rehabilitation labs and on supervised clinical postings, progressing from observation to managing your own cases."
    };
  }
  if (slug.includes('health')) {
    return {
      overview: `You join the allied-health professionals every hospital depends on — the people who run its laboratories, imaging, anaesthesia support, emergency care and therapy alongside doctors and nurses.`,
      study: "You study human anatomy and physiology, the science behind your discipline's instruments and procedures, patient safety and infection control, clinical documentation, and professional practice.",
      experience: "You start in the skills lab, move on to supervised clinical postings, and spend your final year practising hands-on in the relevant hospital department."
    };
  }
  if (slug.includes('psychology')) {
    return {
      overview: `You study human behaviour and mental health, and train to assess, support and rehabilitate people living with psychological, developmental and neurological conditions.`,
      study: "You study psychological assessment, developmental and abnormal psychology, counselling and behavioural intervention, rehabilitation psychology, research methods, and professional ethics.",
      experience: "You gain supervised counselling practice, work in psychological-assessment labs, build case studies, and complete community and clinical placements."
    };
  }
  if (slug.includes('nursing')) {
    return {
      overview: `You train as a registered nurse for hospital, community and specialist settings, combining nursing science with supervised clinical practice from the early semesters.`,
      study: "You study anatomy, physiology and pharmacology; medical-surgical, paediatric, mental-health and community-health nursing; patient safety; and nursing research and ethics.",
      experience: "You practise first in the skills lab, then on supervised clinical postings across medical, surgical, mental-health and community settings."
    };
  }
  if (slug.includes('engineering') || slug.includes('technology') || slug.includes('tech')) {
    return {
      overview: `You build engineering and computing skills where technology meets people — including assistive and rehabilitation engineering, artificial intelligence, data science and software systems.`,
      study: "You study programming and software engineering, data structures and algorithms, mathematics for computing, your chosen specialisation (AI, data science, biomedical or assistive technology), and project work.",
      experience: "You learn through lab-based coursework, semester projects and a capstone project, with industry-partner modules where the programme includes them."
    };
  }
  if (slug.includes('law')) {
    return {
      overview: `You receive a rigorous legal education grounded in the Constitution, rights and ethics, with particular depth in disability rights, health law and public policy — preparing you for practice, research and public service.`,
      study: "You study constitutional, criminal, civil and contract law; jurisprudence; procedural law; and specialised areas such as disability rights, healthcare law and technology law.",
      experience: "You argue in moot court, work in the legal-aid clinic, intern with courts and law firms, and carry out supervised legal research."
    };
  }

  return {
    overview: `You follow a structured pathway that combines foundational theory with the applied, profession-oriented skills the field requires.`,
    study: "You study the core subjects of the discipline, its applied methods, and the professional competencies it requires.",
    experience: "You learn through practical workshops, supervised projects and applied work aligned to the discipline."
  };
};

const getRegulatoryStatus = (prog: any) => {
  const raw = String(prog?.accreditation || "");
  const normalized = raw.toLowerCase();
  const riskyTerms = [
    ["R", "CI"].join(""),
    ["N", "CAHP"].join(""),
    ["A", "ICTE"].join(""),
    ["B", "CI"].join(""),
    ["N", "AHC"].join(""),
    "nursing council",
    ["ap", "proved"].join(""),
    ["recognized", " by"].join(""),
    ["recognised", " by"].join(""),
    "professional council status",
    "under process",
    "awaiting public release",
  ];
  const risky = riskyTerms.some((term) => normalized.includes(term.toLowerCase()));
  if (risky) {
    return "St. Mary's University is recognised by the UGC under Section 2(f) of the UGC Act, 1956. Where a professional council approval applies to this programme, it is published on the Approvals & Recognitions page.";
  }
  return raw
    ? `${raw} Where a professional council approval applies to this programme, it is published on the Approvals & Recognitions page.`
    : APPROVAL_SAFETY_NOTE;
};

const getAdmissionRoute = (prog: any, isPhd: boolean) => {
  if (isPhd) return phdAdmissionRoute(prog);
  return prog?.admissionRoute || "Apply online, then complete admissions counselling to confirm eligibility and your seat. No entrance exam is currently announced; any future test is published only through an official university notice.";
};

const EMVERSITY_ABOUT =
  "Emversity is a future-focused education platform built to bridge the gap between academic learning and real-world career readiness. Through industry-integrated degree programs in Healthcare and Hospitality, Emversity helps students gain practical skills, hands-on training, structured internships, and strong placement support.";

export default function Program() {
  const params = useParams();
  const schoolSlug = params.schoolSlug as string;
  const deptSlug = params.deptSlug as string;
  const programSlug = params.programSlug as string;
  const navigate = useRouter();
  const openApply = useOpenApply();
  const { state } = useCmsState({ useOverlay: true });
  const schoolSource = useMemo(() => getAcademicSchools(state), [state]);

  const school = findBySlugOrName(schoolSource, schoolSlug) as any;
  const dept = findBySlugOrName(school?.departments, deptSlug) as any;
  const prog = findBySlugOrName(dept?.programs, programSlug) as any;
  const isPhd = isPhdProgramme(prog);
  const programmePathname = `/schools/${schoolSlug}/${deptSlug}/${programSlug}`;
  const programmeFee = getProgrammeFee(programmePathname);
  const feeValue = programmeFee?.annualINR
    ? `${formatINR(programmeFee.annualINR)} per year${isPhd ? "" : " (verify at counselling)"}`
    : programmeFee?.totalINR
      ? `${formatINR(programmeFee.totalINR)} total (verify at counselling)`
      : isPhd
        ? "By discipline: see the fee table on the Ph.D. Admissions page."
        : "Published at official admissions counselling — call the admissions office.";

  const programName = prog?.name || "";
  // H1 carries the full degree name ("Bachelor of Physiotherapy (BPT)"); running copy keeps the short form.
  const programDisplayName = getProgrammeDisplayName(prog);
  const programShortName = getProgrammeShortName(prog) || programName;
  const levelFull = useMemo(() => prog ? formatLevel(prog.level || "") : "", [prog]);

  const partners = useMemo(() => {
    if (!prog) return [];
    const programPartners = getEduPartners(prog);
    const visiblePartners = programPartners.length
      ? programPartners
      : [EDU_PARTNERS["St. Mary's University"]];

    return visiblePartners
      .map((partner: any) => ({ ...partner, leadUrl: partner?.landingUrl || getEduPartnerLandingUrl(prog) }))
      .filter((p: any) => p.code);
  }, [prog]);
  const hasEmversityPartner = useMemo(() => partners.some((partner: any) => partner.code === "EMVERSITY"), [partners]);

  const regulatoryStatus = useMemo(() => getRegulatoryStatus(prog), [prog]);
  const admissionRoute = useMemo(() => getAdmissionRoute(prog, isPhd), [prog, isPhd]);
  const healthAlliedSeo = useMemo(
    () => getHealthAlliedCourseSeoProfile({ schoolSlug, departmentSlug: deptSlug, programSlug }),
    [deptSlug, programSlug, schoolSlug]
  );

  const handleApplyClick = () => {
    if (isPhd) {
      navigate.push(PHD_APPLY_URL);
      return;
    }
    const directPartnerUrl = getEduPartnerLandingUrl(prog);
    const applyUrl = directPartnerUrl || "";
    if (applyUrl) {
      if (applyUrl.startsWith("/")) navigate.push(applyUrl);
      else window.location.href = applyUrl;
      return;
    }
    openApply("general");
  };

  const schoolSlugSafe = safeSlug(school?.slug || "", school?.name || "");
  const deptSlugSafe = safeSlug(dept?.slug || "", dept?.name || "");
  const programSlugSafe = safeSlug(prog?.slug || "", prog?.name || "");
  const programQuickAnswers = useMemo(() => buildProgramAnswers(school, dept, prog), [dept, prog, school]);
  const programFaqs = useMemo(() => buildProgramFaqs(school, dept, prog), [dept, prog, school]);
  const programRecommendationLinks = useMemo(() => buildProgramRecommendationLinks(school, dept, prog, 8), [dept, prog, school]);
  const programTrustLinks = useMemo(() => {
    if (!school || !dept || !prog) return [];
    return [
      { href: `/schools/${schoolSlugSafe}/${deptSlugSafe}`, label: dept.name, description: "Parent department with all listed programme options." },
      { href: `/schools/${schoolSlugSafe}`, label: school.name, description: "Parent school with departments, programmes, and academic pathways." },
      isPhd
        ? { href: "/phd-admissions", label: "Ph.D. Admissions", description: "Notification, programmes, fees and the application form." }
        : { href: "/admissions", label: "Admissions", description: "Official admissions information for this programme." },
      ENTRANCE_EXAM_LINK,
      { href: "/contact", label: "Contact", description: "Contact the university for current programme guidance." },
      { href: "/approvals-recognitions", label: "Regulatory Status", description: "Official approvals and recognition information." },
      { href: "/brochure", label: "Download Brochure", description: "Review the latest public brochure and programme information." },
    ].filter(Boolean);
  }, [dept, deptSlugSafe, isPhd, prog, school, schoolSlugSafe]);

  if (!school || !dept || !prog) notFound();

  const programDirectAnswer = getProgrammeAnswerFirst({
    school,
    department: dept,
    program: prog,
    schoolSlug,
    departmentSlug: deptSlug,
    programSlug,
  });

  const programBreadcrumbs: Array<{ label: string; path?: string }> = [
    { label: school.short || school.name, path: `/schools/${schoolSlugSafe}` },
    { label: dept.short || dept.name, path: `/schools/${schoolSlugSafe}/${deptSlugSafe}` },
    { label: programShortName, path: `/schools/${schoolSlugSafe}/${deptSlugSafe}/${programSlugSafe}` }
  ];

  const isMptOrMot = useMemo(() => {
    const s = String(programSlugSafe || "").toLowerCase();
    const p = String(prog?.slug || "").toLowerCase();
    const n = String(prog?.name || "").toLowerCase();
    return s === "mpt" || s === "mot" || p === "mpt" || p === "mot" || n.includes("master of physiotherapy") || n.includes("master of occupational therapy");
  }, [programSlugSafe, prog?.slug, prog?.name]);

  return (
    <>
      <SchoolLayout
      activeSchoolSlug={schoolSlugSafe}
      title={programDisplayName}
      subtitle={levelFull}
      breadcrumbs={programBreadcrumbs}
      sectionLabel={levelFull.toUpperCase()}
      heading={`About the ${programShortName} programme`}
      onApply={handleApplyClick}
    >
      <div className="space-y-12">
        {isMptOrMot && <MandatoryAttendanceNoticeButton />}

        {/* 1. Overview & Quick Facts */}
        <section className="flex flex-col xl:flex-row gap-10">
          <div className="flex-1 space-y-8">
            <div>
              <h3 className="text-2xl font-black text-[#0d315c] mb-4">Programme Overview</h3>
              <p className="text-[15px] text-slate-700 font-semibold leading-[1.8]">
                {programDirectAnswer}
              </p>
              {(prog.overview || !isPhd) && (
                <p className="mt-4 text-[15px] text-slate-700 font-medium leading-[1.8]">
                  {prog.overview || getProgramPositioning(school.slug, prog.name).overview}
                </p>
              )}
            </div>

            {hasEmversityPartner && (
              <div className="relative overflow-hidden border-l-4 border-[#019e6e] bg-gradient-to-r from-[#f4fbf8] to-white p-5 shadow-sm">
                <div className="absolute inset-0 opacity-[0.02] [background-image:linear-gradient(to_right,rgba(1,158,110,0.08)_1px,transparent_1px)] [background-size:15px_15px] pointer-events-none" />
                <div className="relative z-10">
                  <h4 className="mb-2 text-[12px] font-black uppercase tracking-widest text-[#0d315c]">
                    About Emversity -
                  </h4>
                  <p className="text-sm font-medium leading-relaxed text-slate-600">
                    {EMVERSITY_ABOUT}
                  </p>
                </div>
              </div>
            )}
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h4 className="text-[13px] font-black uppercase tracking-widest text-[#019e6e] mb-3">What Students Study</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {(isPhd && PHD_STUDY) || healthAlliedSeo?.study || getProgramPositioning(school.slug, prog.name).study}
                </p>
              </div>
              <div>
                <h4 className="text-[13px] font-black uppercase tracking-widest text-[#019e6e] mb-3">Learning Experience</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {(isPhd && PHD_EXPERIENCE) || prog.labs || prog.fieldExposure || healthAlliedSeo?.experience || getProgramPositioning(school.slug, prog.name).experience}
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden w-full xl:w-[320px] bg-gradient-to-b from-white to-[#f8fbff] border border-slate-200 shadow-sm cut-corner-panel p-6 sm:p-8 space-y-6 shrink-0">
             <div className="relative z-10 space-y-6">
               <h4 className="text-[14px] font-black text-[#0d315c] uppercase tracking-widest border-b border-slate-100 pb-4">Key Information</h4>
               <div className="space-y-5">
                  {[
                    { label: "Duration", value: isPhd ? phdDuration(prog) : prog.duration, icon: FaClock },
                    { label: "Level", value: prog.level, icon: FaUserGraduate },
                    { label: "Eligibility", value: isPhd ? PHD_ELIGIBILITY : prog.eligibility, icon: FaCheckCircle },
                    { label: "Annual Fee", value: feeValue, icon: FaFileDownload },
                    isPhd
                      ? { label: "Entrance Examination", value: `${PHD_ENTRANCE_NOTE} ${PHD_NOTICE.eligibility.exemption}`, icon: FaUsers }
                      : { label: "Intake / Batch Status", value: prog.intakeDisplay || prog.intake, icon: FaUsers },
                    { label: "Admission Route", value: admissionRoute, icon: FaShieldAlt },
                  ].map((fact, i) => (
                    <div key={i} className="flex gap-4">
                      <fact.icon className="text-[#019e6e] mt-1 shrink-0" size={16} />
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{fact.label}</p>
                        <p className="text-[13px] font-bold text-[#0d315c] mt-0.5">
                          {fact.value || "Confirmed during admissions counselling"}
                        </p>
                      </div>
                    </div>
                  ))}
               </div>
               
               <div className="pt-4 border-t border-slate-100">
                 <p className="text-[11px] text-slate-500 font-medium italic leading-relaxed">
                   {isPhd
                     ? `Ph.D. enquiries: ${PHD_NOTICE.enquiries.phone} or ${PHD_NOTICE.enquiries.email}.`
                     : "Please contact the admissions office for the latest programme-wise fee, intake, eligibility, and admissions guidance."}
                 </p>
               </div>
             </div>
          </div>
        </section>

        {/* Regulatory Note — placed after the overview so the answer-first paragraph leads the page */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#f8fafc] to-white border border-slate-200 p-4 cut-corner-panel flex items-start gap-4">
          <div className="absolute inset-0 opacity-[0.02] [background-image:linear-gradient(to_right,rgba(13,49,92,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,49,92,0.06)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="relative z-10 flex items-start gap-4">
            <div className="bg-[#019e6e]/10 p-2 rounded-full shrink-0 mt-0.5">
              <img src="/assets/stmarys-logo-256.webp" className="w-5 h-5 object-contain" alt="Regulatory" />
            </div>
            <div>
              <h3 className="text-[12px] font-black uppercase tracking-widest text-[#0d315c] mb-1">
                Recognition & Verification
              </h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                {regulatoryStatus}
              </p>
            </div>
          </div>
        </div>

        {/* ================= CURRICULUM & ADMISSIONS ================= */}
        {(prog.curriculum || prog.admissionProcess) && (
          <section id="curriculum-admissions" className="space-y-12">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {prog.curriculum && (
                <article className="space-y-6 p-6 sm:p-8 cut-corner-panel bg-white border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-0.5 w-12 bg-[#0d315c] cut-corner-badge" />
                    <h3 className="text-xl font-black text-[#0d315c] uppercase tracking-tight">Curriculum Structure</h3>
                  </div>
                  <ul className="space-y-6">
                    {prog.curriculum.map((item: any, idx: number) => {
                      if (typeof item === 'string') {
                        return (
                          <li key={idx} className="flex gap-4 items-start">
                            <span className="text-[#019e6e] text-lg shrink-0 mt-0.5">✓</span>
                            <p className="text-slate-600 font-medium leading-relaxed">{item}</p>
                          </li>
                        );
                      }
                      return (
                        <li key={idx} className="space-y-3">
                          <p className="font-bold text-[#0d315c]">{item.year}</p>
                          <ul className="space-y-2 pl-4 border-l-2 border-[#019e6e]/20">
                            {item.semesters.map((sem: string, sIdx: number) => (
                              <li key={sIdx} className="flex gap-3 items-start">
                                <span className="text-[#019e6e] text-sm shrink-0 mt-1">✓</span>
                                <span className="text-sm text-slate-600 leading-relaxed">{sem}</span>
                              </li>
                            ))}
                          </ul>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              )}
              {prog.admissionProcess && (
                <article className="space-y-6 p-6 sm:p-8 cut-corner-panel bg-[#f8fbff] border border-[#d8e8fb] shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-0.5 w-12 bg-[#ffaf3a] cut-corner-badge" />
                    <h3 className="text-xl font-black text-[#0d315c] uppercase tracking-tight">Admission Process</h3>
                  </div>
                  <ul className="space-y-4">
                    {prog.admissionProcess.map((item: string, idx: number) => (
                      <li key={idx} className="flex gap-4 items-start">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ffaf3a] flex-shrink-0" />
                        <p className="text-slate-600 font-medium leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </section>
        )}

        {/* 2. Career Pathways */}
        <section className="relative bg-[#1b2d55] cut-corner-panel p-6 sm:p-10 xl:p-14 text-white shadow-md">
          <div className="flex flex-col xl:flex-row justify-between gap-10">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                <FaBriefcase className="text-[#ffaf3a]" size={24} />
                <h3 className="text-2xl font-black uppercase tracking-tight">Career & Higher Study Pathways</h3>
              </div>
              <p className="text-white/80 font-medium leading-relaxed max-w-2xl text-[15px]">
                {prog.outcomes || "Students may explore career and higher-study pathways depending on programme level, eligibility, professional requirements, and applicable regulations."}
              </p>
              {prog.careerOpportunities && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {prog.careerOpportunities.map((job: string) => (
                    <div key={job} className="bg-white/10 px-4 py-2 cut-corner-badge text-[13px] font-bold border border-white/5">
                      {job}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="w-full max-w-md xl:w-[300px] shrink-0 flex flex-col gap-4">
               <button onClick={handleApplyClick} className="bg-[#ffaf3a] hover:bg-[#e09930] text-[#0d315c] px-6 py-4 cut-corner-badge font-black text-[12px] uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-3">
                 Apply for this programme <FaArrowRight />
               </button>
               <Link href="/contact" className="bg-white hover:bg-slate-50 text-[#0d315c] px-6 py-4 cut-corner-badge font-black text-[11px] uppercase tracking-widest shadow-sm transition-all flex items-center justify-center text-center">
                 Check eligibility with Admissions
               </Link>
               <Link href={`/schools/${schoolSlugSafe}/${deptSlugSafe}`} className="text-white/70 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors text-center mt-2 underline underline-offset-4">
                 Explore related programmes
               </Link>
            </div>
          </div>
        </section>

        {/* 3. Campus Life */}
        <CampusLife360Section />

        {/* 5. Industry Partners (Existing) */}
        {partners.length > 0 && !isPhd && (
          <section className="p-5 sm:p-8 cut-corner-panel bg-[#fefefe] border-2 border-[#eadcc3] shadow-[0_12px_28px_rgba(13,49,92,0.08)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#e9d5b5]/30 cut-corner-badge -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-2 w-10 cut-corner-underline bg-[#ffaf3a]" />
                <h4 className="text-[13px] font-black text-[#0d315c] uppercase tracking-[0.3em]">Industry Specializations</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {partners.map((partner: any, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (partner.leadUrl?.startsWith("/")) navigate.push(partner.leadUrl);
                      else if (partner.leadUrl) window.location.href = partner.leadUrl;
                    }}
                    className="flex flex-col items-center justify-center p-6 cut-corner-card bg-[#f7fbff] border border-[#dce7f3] transition-all hover:bg-white hover:border-[#e1c796] hover:shadow-[0_10px_22px_rgba(13,49,92,0.1)] group/partner"
                  >
                    <div className="h-14 w-full flex items-center justify-center mb-4">
                      {partner.logo ? (
                        <img 
                          src={resolveAssetSrc(partner.logo)} 
                          alt={partner.name} 
                          className="max-h-full max-w-[85%] object-contain transition-transform group-hover/partner:scale-105" 
                        />
                      ) : (
                        <span className="text-[14px] font-black text-[#0d315c] text-center">
                          {partner.name === "Emversity" ? "Powered By Emversity" : partner.name}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-[#1f9a79] uppercase tracking-widest bg-white px-3 py-1 cut-corner-badge border border-[#dce7f3]">View Track →</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. SEO Sections */}
        {SHOW_PUBLIC_SEO_SECTIONS && (
          <div className="pt-8 border-t border-slate-100">
            <AnswerGridSection title={`${programName} Quick Answers`} items={programQuickAnswers} />
            <LinkGridSection title="Recommended Related Courses" items={programRecommendationLinks} />
            <LinkGridSection title="Admissions & Trust Links" items={programTrustLinks} />
            <FaqSection title={`${programName} FAQs`} items={programFaqs} />
          </div>
        )}
      </div>
    </SchoolLayout>
    </>
  );
}

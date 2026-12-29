import React from "react";
import {
  FaAward,
  FaChartLine,
  FaHandsHelping,
  FaBullseye,
} from "@/components/icons";

type StatItem = {
  value: React.ReactNode;
  label: React.ReactNode;
  note?: React.ReactNode;
};

type PillItem = {
  label: React.ReactNode;
  value?: React.ReactNode;
};

type FeatureItem = {
  icon?: React.ReactNode;
  title: React.ReactNode;
  desc?: React.ReactNode;
};

type StepItem = {
  title: React.ReactNode;
  desc?: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
};

const cx = (...classes: Array<string | false | null | undefined>) =>
  Array.from(new Set(classes.filter(Boolean).join(" ").split(/\s+/)))
    .filter(Boolean)
    .join(" ");

export function BigNumberGrid({ items, dark = false, className = "", showOrdinal = true }: { items: StatItem[]; dark?: boolean; className?: string; showOrdinal?: boolean }) {
  return (
    <div className={cx("grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4", className)}>
      {items.map((item, idx) => (
        <article
          key={idx}
          className={cx(
            "relative overflow-hidden cut-corner-panel border p-5 md:p-7 text-center smru-shadow-premium transition-all duration-300 hover:-translate-y-1",
            dark ? "border-white/10 bg-white/10 text-white" : "border-[#d8e8fb] bg-white text-[#0d315c]"
          )}
        >
          {showOrdinal ? (
            <span className={cx("absolute left-2 top-0 text-5xl font-black leading-none", dark ? "text-white/5" : "text-[#0d315c]/5")}>
              {String(idx + 1).padStart(2, "0")}
            </span>
          ) : null}
          <p className={cx("relative text-xl md:text-3xl font-black leading-none tracking-tight", dark ? "text-[#ffaf3a]" : "text-[#0d315c]")}>
            {item.value}
          </p>
          <p className={cx("relative mt-2 text-[9px] md:text-[10px] font-black uppercase tracking-[0.22em]", dark ? "text-white/55" : "text-slate-400")}>
            {item.label}
          </p>
          {item.note ? <p className={cx("relative mt-2 text-xs", dark ? "text-white/55" : "text-slate-500")}>{item.note}</p> : null}
        </article>
      ))}
    </div>
  );
}

export function PillBand({ items, className = "" }: { items: PillItem[]; className?: string }) {
  return (
    <div className={cx("flex flex-wrap justify-center gap-2 rounded-full border border-[#d8e8fb] bg-white/80 p-3 shadow-sm", className)}>
      {items.map((item, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-2 rounded-full border border-[#e6f2ff] bg-[#f7fbff] px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0d315c]"
        >
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#019e6e] px-1 text-[9px] text-white">
            {idx + 1}
          </span>
          {item.value ? <strong className="text-[#ffaf3a]">{item.value}</strong> : null}
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
}

export function ConnectedPillars({ items, className = "" }: { items: FeatureItem[]; className?: string }) {
  return (
    <div className={cx("relative", className)}>
      <div className="hidden lg:block absolute left-10 right-10 top-12 h-px bg-[#d8e8fb]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 relative">
        <div className="absolute left-[39px] top-6 bottom-6 w-px border-l-2 border-dashed border-[#d8e8fb] md:hidden" />
        {items.map((item, idx) => (
          <article
            key={idx}
            className="relative cut-corner-panel border border-[#e6f2ff] bg-white p-6 pl-20 md:pl-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="md:flex items-start justify-between gap-4">
              <div className="absolute left-4 top-6 md:static grid h-12 w-12 md:h-14 md:w-14 place-items-center rounded-2xl border-4 border-[#f5f9ff] bg-[#019e6e]/10 text-xl md:text-2xl text-[#019e6e] shadow-sm">
                {item.icon}
              </div>
              <span className="absolute right-4 top-4 md:static rounded-lg bg-[#fff9ef] px-3 py-1 text-[9px] md:text-[10px] font-black text-[#ffaf3a]">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-2 md:mt-5 text-[14px] md:text-[15px] font-black uppercase leading-tight text-[#0d315c]">{item.title}</h3>
            {item.desc ? <p className="mt-2 text-[11px] md:text-sm leading-relaxed text-slate-600 font-medium">{item.desc}</p> : null}
            <div className="mt-4 md:mt-5 h-1 w-10 md:w-12 cut-corner-underline bg-[#ffaf3a]" />
          </article>
        ))}
      </div>
    </div>
  );
}






export function WindingRoadTimeline({ items, className = "" }: { items: StepItem[]; className?: string }) {
  const safeItems = items || [];
  const accents = ["#019e6e", "#ffaf3a", "#2facea", "#019e6e", "#ffaf3a", "#2facea"];

  return (
    <div className={cx("relative max-w-6xl mx-auto px-2 md:px-4 py-4 md:py-10", className)}>
      <div className="pointer-events-none absolute left-8 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#019e6e]/70 via-[#2facea]/50 to-[#ffaf3a]/70 md:left-1/2 md:-translate-x-1/2" />

      <ol className="space-y-6 md:space-y-10">
        {safeItems.map((item, idx) => {
          const accent = accents[idx % accents.length];
          const isRight = idx % 2 !== 0;

          return (
            <li key={idx} className="relative md:grid md:grid-cols-2 md:gap-12 lg:gap-16">
              <span
                aria-hidden
                className="absolute left-8 top-8 z-20 grid h-6 w-6 -translate-x-1/2 place-items-center cut-corner-badge border-4 border-white shadow md:left-1/2"
                style={{ backgroundColor: accent }}
              />

              <div className={cx("relative pl-16 md:pl-0", isRight ? "md:col-start-2" : "md:col-start-1")}>
                <article
                  className={cx(
                    "group cut-corner-panel border bg-white p-5 md:p-7 shadow-[0_10px_25px_rgba(13,49,92,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(13,49,92,0.14)]",
                    isRight ? "md:ml-4" : "md:mr-4"
                  )}
                  style={{ borderColor: `${accent}4d` }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="inline-flex items-center cut-corner-badge px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em]"
                      style={{ backgroundColor: `${accent}1f`, color: accent }}
                    >
                      {item.meta || `0${idx + 1}`}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Milestone {idx + 1}</span>
                  </div>

                  <div className="mt-4 flex items-start gap-4">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center cut-corner-badge text-lg"
                      style={{ backgroundColor: `${accent}1f`, color: accent }}
                    >
                      {item.icon || idx + 1}
                    </span>
                    <div>
                      <h3 className="text-[clamp(0.78rem,4.1vw,1.05rem)] md:text-[1.15rem] font-extrabold uppercase tracking-tight text-[#0d315c] leading-[1.2]">
                        {item.title}
                      </h3>
                      {item.desc ? <p className="mt-2 text-[13.5px] md:text-[14px] leading-relaxed text-slate-600">{item.desc}</p> : null}
                    </div>
                  </div>

                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}


function StairHighlightStrips({ items, className = "" }: { items: StepItem[]; className?: string }) {
  const safeItems = items || [];
  const colors = [
    { bg: "#1d4f8e", shadow: "#081d3a", text: "text-white" },
    { bg: "#0fa571", shadow: "#034d32", text: "text-white" },
    { bg: "#ffaf3a", shadow: "#ab711a", text: "text-[#0d315c]" },
    { bg: "#155e75", shadow: "#083344", text: "text-white" },
    { bg: "#1d4f8e", shadow: "#081d3a", text: "text-white" },
  ];

  return (
    <ul className={cx("relative space-y-6 lg:space-y-4 max-w-5xl mx-auto py-8", className)}>
      {safeItems.map((item, idx) => {
        const c = colors[idx % colors.length];
        const stepOffset = `${10 + idx * 25}px`;
        return (
          <li
            key={idx}
            className="relative w-full cursor-default transition-transform duration-500 hover:scale-[1.02] lg:ml-[var(--step-offset)] lg:w-[calc(100%_-_var(--step-offset))]"
            style={{ ["--step-offset" as "--step-offset"]: stepOffset } as React.CSSProperties}
          >
             <article
                className={cx("relative overflow-hidden cut-corner-panel p-5 sm:p-6 lg:skew-x-[-6deg] lg:p-8 shadow-[0_15px_30px_rgba(0,0,0,0.1)] border-b-[6px] transition-all", c.text)}
                style={{ backgroundColor: c.bg, borderBottomColor: c.shadow }}
             >
                <div className="flex items-start gap-4 sm:items-center sm:gap-5 lg:skew-x-[6deg] lg:gap-8">
                  <div className="h-12 w-12 shrink-0 cut-corner-badge border-[3px] border-black/10 flex items-center justify-center sm:h-14 sm:w-14 lg:h-16 lg:w-16">
                     <span className="text-2xl font-black leading-none opacity-90 lg:text-3xl">{idx + 1}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1.5 text-[14px] font-black uppercase leading-tight tracking-[0.08em] sm:text-[15px] lg:text-[18px] lg:tracking-[0.1em]">{item.title}</h3>
                    <p className="max-w-3xl break-words text-[13px] font-medium leading-relaxed opacity-90 lg:text-[14px]">{item.desc}</p>
                  </div>
                </div>
             </article>
          </li>
        );
      })}
    </ul>
  );
}




export function BentoTrustGrid({ items, className = "" }: { items: FeatureItem[]; className?: string }) {
  const safeItems = items || [];
  // Ensure we have at least 5 items for the layout, or fallback
  if (safeItems.length < 5) return <StairHighlightStrips items={safeItems} className={className} />;

  return (
    <div className={cx("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6", className)}>
       {/* 1st card: Large Focus (The Act) */}
       <article className="md:col-span-2 lg:col-span-2 bg-[#019e6e] text-white p-6 md:p-10 cut-corner-panel border border-white/10 relative overflow-hidden group shadow-[0_20px_50px_-10px_rgba(1,158,110,0.35)]">

          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#ffaf3a]/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10 h-full flex flex-col justify-center">
             <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-[#ffaf3a]" />
                  <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.4em] text-[#ffaf3a]">University Accreditation</span>
                </div>
                <h3 className="text-2xl md:text-[2.2rem] font-black leading-[1.05] tracking-tight">{safeItems[0].title}</h3>
             </div>
             <p className="mt-6 text-sm md:text-[15px] text-white/70 font-medium max-w-2xl leading-relaxed">{safeItems[0].desc}</p>
          </div>
       </article>

       {/* 2nd card: Vertical Highlight (Legacy) */}
       <article className="bg-white border border-[#d8e8fb] p-6 md:p-8 cut-corner-panel shadow-[0_15px_45px_rgba(13,49,92,0.06)] hover:shadow-[0_30px_70px_rgba(13,49,92,0.12)] transition-all group relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-16 h-16 bg-[#019e6e]/10 rounded-2xl flex items-center justify-center text-[#019e6e] mb-8 group-hover:bg-[#019e6e] group-hover:text-white transition-all duration-500 shadow-sm border border-[#019e6e]/10">
              <FaAward size={32} />
            </div>
            <h3 className="text-xl font-black text-[#0d315c] uppercase leading-tight tracking-tight">{safeItems[1].title}</h3>
            <p className="mt-5 text-slate-500 font-medium leading-relaxed">{safeItems[1].desc}</p>
            <div className="mt-8 h-1 w-12 cut-corner-underline bg-[#ffaf3a]" />
          </div>
          <div className="absolute bottom-0 right-0 p-4 text-[4rem] font-black text-[#0d315c]/[0.02] leading-none pointer-events-none">30+</div>
       </article>

       {/* 3rd card: Tertiary Highlight (Pathways) */}
       <article className="bg-[#f8fbff] border border-[#d8e8fb] p-8 cut-corner-panel shadow-[0_10px_30px_rgba(13,49,92,0.04)] hover:shadow-xl transition-all group">
          <div className="w-14 h-14 bg-[#0d315c]/5 rounded-2xl flex items-center justify-center text-[#0d315c] mb-6 group-hover:bg-[#0d315c] group-hover:text-white transition-all duration-300">
             <FaChartLine size={26} />
          </div>
          <h3 className="text-lg font-black text-[#0d315c] uppercase tracking-tight leading-tight">{safeItems[2].title}</h3>
          <p className="mt-4 text-[13px] md:text-sm text-slate-500 font-medium leading-relaxed">{safeItems[2].desc}</p>
       </article>

       {/* 4th card: Prominent Success Stat (Scholarships) */}
       <article className="bg-[#0d315c] text-white p-6 md:p-8 cut-corner-panel border border-white/10 shadow-[0_15px_40px_rgba(13,49,92,0.2)] group relative overflow-hidden">

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white shadow-inner">
                  <FaHandsHelping size={24} />
               </div>
               <span className="text-4xl md:text-5xl font-black opacity-10 group-hover:opacity-20 transition-opacity">50%</span>
            </div>
            <div className="mt-8">
              <h3 className="text-lg md:text-xl font-black uppercase tracking-tight">{safeItems[3].title}</h3>
              <p className="mt-3 text-sm text-white/80 font-medium leading-relaxed">{safeItems[3].desc}</p>
            </div>
          </div>
       </article>

       {/* 5th card: Career/Placement Focus */}
       <article className="bg-white border border-[#d8e8fb] p-6 md:p-8 cut-corner-panel shadow-[0_15px_45px_rgba(13,49,92,0.05)] hover:shadow-2xl transition-all group flex flex-col justify-center border-l-4 border-l-[#ffaf3a]">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#ffaf3a]/10 flex items-center justify-center text-[#ffaf3a]">
              <FaBullseye size={18} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Career Outcome</span>
          </div>
          <h3 className="text-lg md:text-xl font-black text-[#0d315c] uppercase tracking-tight leading-tight mb-4">{safeItems[4].title}</h3>
          <p className="text-[13px] md:text-sm text-slate-500 font-medium leading-relaxed">{safeItems[4].desc}</p>
       </article>
    </div>
  );
}

export function TechniqueModernGrid({ items, className = "" }: { items: StepItem[]; className?: string }) {
  const safeItems = items || [];
  const accents = ["#1d4f8e", "#019e6e", "#ffaf3a", "#0d315c"];
  
  return (
    <div className={cx("grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8", className)}>
      {safeItems.map((item, idx) => {
        const accent = accents[idx % accents.length];
        return (
          <article 
            key={idx} 
            className="group relative bg-white border border-[#d8e8fb] p-6 md:p-8 cut-corner-panel shadow-[0_15px_45px_rgba(13,49,92,0.04)] hover:shadow-[0_30px_70px_rgba(13,49,92,0.12)] transition-all duration-500 overflow-hidden"
          >
            {/* Background Accent Gradient */}
            <div 
              className="absolute top-0 left-0 w-1.5 h-full transition-all duration-500 group-hover:w-full opacity-0 group-hover:opacity-[0.04] pointer-events-none" 
              style={{ backgroundColor: accent }}
            />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-8">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-[0_10px_25px_rgba(0,0,0,0.15)] transform group-hover:rotate-6 transition-transform duration-500"
                  style={{ backgroundColor: accent }}
                >
                  {item.icon ? (
                    <span className="text-3xl">{item.icon}</span>
                  ) : (
                    <span className="text-2xl font-black">{idx + 1}</span>
                  )}
                </div>
                <div className="text-right" />
              </div>
              
              <div className="mb-4">
                 <span 
                   className="inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-4 border"
                   style={{ color: accent, borderColor: `${accent}33`, backgroundColor: `${accent}0a` }}
                 >
                   {item.meta}
                 </span>
                 <h3 className="text-xl md:text-2xl font-black text-[#0d315c] uppercase leading-tight tracking-tight">
                   {item.title}
                 </h3>
              </div>
              
              <p className="text-slate-600 font-medium leading-relaxed md:text-lg">
                {item.desc}
              </p>
              
              <div 
                className="mt-8 h-1.5 w-16 transition-all duration-500 group-hover:w-32" 
                style={{ backgroundColor: accent }}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}





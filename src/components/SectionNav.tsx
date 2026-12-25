"use client";

import { useEffect, useRef, useState } from "react";

export type SectionNavItem = { label: string; id: string };

const TONES = {
  green: {
    bar: "bg-[#019e6e] border-y border-[#019e6e]/20",
    link: "text-white hover:text-[#ffaf3a]",
    active: "bg-[#0d315c] text-white",
  },
  light: {
    bar: "bg-white/95 border-b border-[#0d315c]/12 backdrop-blur-sm",
    link: "border border-[#0d315c]/10 text-[#0d315c] hover:border-[#ffaf3a] hover:bg-[#0d315c] hover:text-white",
    active: "border border-[#0d315c] bg-[#0d315c] text-white",
  },
};

/**
 * The bar of links to the sections of a long page (Ph.D. admissions, School of Law).
 * It stays right under the site header, whatever the header's height is at that moment (.smru-subnav in globals.css),
 * marks the section being read, and slides sideways where the links do not fit. Place it outside any element with
 * overflow hidden or auto: position sticky stops working inside one.
 */
export default function SectionNav({ items, label, tone }: { items: SectionNavItem[]; label: string; tone: keyof typeof TONES }) {
  const [active, setActive] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const look = TONES[tone];

  // The section being read is the last one whose top has passed under the bar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (scroller.current?.getBoundingClientRect().bottom ?? 0) + 60;
      let current = "";
      let currentTop = -Infinity;
      for (const { id } of items) {
        const section = document.getElementById(id);
        if (!section?.getClientRects().length) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= line && top > currentTop) {
          current = id;
          currentTop = top;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Keep the marked link in view on small screens. Only the bar moves, never the page.
  useEffect(() => {
    const bar = scroller.current;
    const link = active ? bar?.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!bar || !link) return;
    const left = link.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft;
    bar.scrollTo({ left: left - (bar.clientWidth - link.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className={`smru-subnav shadow-[0_10px_30px_rgba(13,49,92,0.12)] ${look.bar}`}>
      <div ref={scroller} className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* w-max with auto margins: centred when the links fit, and the first link stays reachable when they do not. */}
        <ul className="mx-auto flex w-max items-center gap-1.5 px-3 py-2 sm:gap-2 sm:px-6 lg:gap-4">
          {items.map(({ label: text, id }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`cut-corner-badge flex min-h-[40px] items-center whitespace-nowrap px-4 text-[11px] font-black uppercase tracking-[0.12em] transition-colors lg:px-5 ${
                  active === id ? look.active : look.link
                }`}
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

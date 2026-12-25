"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Where a page starts when the visitor moves around the site:
 * - a link with a #section goes to that section;
 * - any other link starts at the top, at once (no long glide up the old page);
 * - Back, Forward and Reload keep the place the visitor was reading: the browser restores it.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const firstPage = useRef(true);
  const restoredPath = useRef("");

  useEffect(() => {
    // Also fires for #section links, so it remembers the address and not only that it happened.
    const onPopState = () => {
      restoredPath.current = window.location.pathname;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const isFirstPage = firstPage.current;
    const isRestored = restoredPath.current === window.location.pathname;
    firstPage.current = false;
    restoredPath.current = "";
    if (isRestored) return;

    const hash = window.location.hash;
    if (hash) {
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      // Images above the section are still arriving when the page opens.
      const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
      return () => clearTimeout(timer);
    }
    if (!isFirstPage) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

"use client";

import { useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer, { type FooterProps } from "./Footer";
import ScrollToTop from "./ScrollToTop";
import dynamic from "next/dynamic";
const EnquiryModal = dynamic(() => import("./ApplyModal"));
const MerittoApplyModal = dynamic(() => import("./MerittoApplyModal"));
import LandingIntro from "./LandingIntro";
import ReactDomSafetyPatch from "./ReactDomSafetyPatch";
import CourseFormHost from "./CourseFormHost";
import { ApplyModalContext } from "../context/ApplyModalContext";
import type { MerittoModalPayload } from "../context/ApplyModalContext";
import { initPredictiveNavigation } from "@/lib/speed/predictive-preloader";

import { FaPaperPlane, FaPhoneAlt, FaFileDownload, FaWhatsapp, FaHeadset } from "@/components/icons";
import {
  ADMISSIONS_SESSION,
  PARTNER_HIDDEN_STICKY_ROUTES,
  PHD_ADMISSIONS_STATUS_MESSAGE,
  STICKY_CTA_HIDDEN_ROUTES,
  SITE_CONTACT,
  SITE_CTA_LINKS,
  PHD_APPLY_HASH,
  PHD_APPLY_URL,
  callNumber,
  isPhdFormPage,
  resolveApplyLink,
} from "@/lib/shared/site-constants";
import MobileMenu from "./MobileMenu";

type FlashUpdate = {
  text: string;
  to: string;
  isPriority?: boolean;
};

const FLASH_UPDATES: FlashUpdate[] = [
  { text: "Admissions and entrance-related updates will be announced through official university notices.", to: "/admissions", isPriority: true },
  { text: "Careers: Applications invited for Vice-Chancellor, Registrar, Asst. Registrar & Faculty across 6 Schools.", to: "/careers", isPriority: true },
  { text: PHD_ADMISSIONS_STATUS_MESSAGE, to: "/phd-admissions" },
  { text: `Admissions Open: Apply now for UG, PG, and Diploma programmes for the ${ADMISSIONS_SESSION} session.`, to: "/admissions" },
  { text: "Scholarships: Merit-based financial assistance available for eligible students (T&C apply).", to: "/admissions" },
  { text: "Campus Tour: Book your campus visit and admission counselling slots today.", to: "/contact" },
];

type AppShellContentProps = {
  children: ReactNode;
  footer: FooterProps;
  openApplyModal: () => void;
  openMerittoModal: (payload?: MerittoModalPayload) => void;
  showEnquiryModal: boolean;
  setShowEnquiryModal: Dispatch<SetStateAction<boolean>>;
};

function AppShellContent({
  children,
  footer,
  openApplyModal,
  openMerittoModal,
  showEnquiryModal,
  setShowEnquiryModal,
}: AppShellContentProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const normalizedPathname = pathname?.replace(/\/+$/, "") || "/";
  // On Ph.D. pages the sticky Apply opens the Desk-built Ph.D. form; elsewhere the admissions portal in a new tab.
  const stickyApplyHref = resolveApplyLink({ pathname: normalizedPathname });
  const stickyApplyNewTab = !stickyApplyHref.startsWith("/");
  // The Ph.D. pages have one form, the Desk's: the portal's enquiry and brochure forms are not offered there.
  const showPortalForms = !isPhdFormPage(normalizedPathname);
  const flashUpdates = FLASH_UPDATES.filter((item) => showPortalForms || item.to !== "/admissions");
  const isDeveloperPage = normalizedPathname.startsWith("/developer");
  const isPartnerPage = (() => {
    const segments = normalizedPathname.split("/").filter(Boolean);
    if (segments.length === 0) return false;
    const partnerBases = [
      "partner",
      "bb",
      "blackbucks",
      "bytexl",
      "carebridge",
      "edinbox",
      "edridge",
      "emversity",
      "mjiollnir",
      "niat",
      "niat-upskilling",
      "nst",
      "onnbikes",
      "qtst",
      "qtst-Stmarys",
      "skilgen",
      "university",
      "veloces",
      "nextgen"
    ];
    return partnerBases.includes(segments[0]);
  })();
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isNavLoading = false;
  const isLandingPage = normalizedPathname.startsWith("/landing/");

  useEffect(() => {
    setMounted(true);
    const cleanupPredictive = initPredictiveNavigation(router);
    return () => {
      cleanupPredictive?.();
    };
  }, [router]);



  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  // Reading down hides the ticker; scrolling up brings it back.
  useEffect(() => {
    let last = window.scrollY;
    const handleScroll = () => {
      // The page is locked while the phone menu or a pop-up is open.
      if (document.body.style.overflow === "hidden") return;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const now = Math.min(Math.max(window.scrollY, 0), end); // iPhones bounce past both ends of the page
      // A few pixels are a trembling finger, not a change of direction.
      if (now > 100 && Math.abs(now - last) < 8) return;
      setIsCompact(now > last && now > 100);
      last = now;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const shouldHideLayoutChrome =
    isDeveloperPage ||
    isLandingPage ||
    normalizedPathname === "/campus-360" ||
    normalizedPathname === "/nursing-sciences" ||
    PARTNER_HIDDEN_STICKY_ROUTES.some((route) => normalizedPathname === route || normalizedPathname.startsWith(`${route}/`));

  // Tells globals.css how tall the header is now, for the bars that stick under it.
  useEffect(() => {
    document.documentElement.dataset.siteHeader = shouldHideLayoutChrome ? "none" : isCompact ? "bar" : "full";
  }, [shouldHideLayoutChrome, isCompact]);

  const isStickyHiddenRoute =
    STICKY_CTA_HIDDEN_ROUTES.some((route) => normalizedPathname === route || normalizedPathname.startsWith(`${route}/`));
  const isExploreStmarysPage =
    normalizedPathname === "/explore" ||
    normalizedPathname.startsWith("/explore/") ||
    normalizedPathname === "/explore-Stmarys" ||
    normalizedPathname.startsWith("/explore-Stmarys/");

  const shouldHideStickyElements =
    shouldHideLayoutChrome ||
    isStickyHiddenRoute ||
    isExploreStmarysPage;

  const shouldHideFooter = shouldHideLayoutChrome || isStickyHiddenRoute || isExploreStmarysPage;

  return (
    <div className="flex flex-col min-h-screen" suppressHydrationWarning>
      {/* Skip link (WCAG 2.4.1): first focusable element on every page, visible only on keyboard focus. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[3000] focus:rounded-md focus:bg-[#0d315c] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0d315c]"
      >
        Skip to main content
      </a>

      {/* Institutional Loading Bar */}
      {isNavLoading && (
        <div className="fixed top-0 left-0 right-0 z-[3000] h-1 overflow-hidden pointer-events-none">
          <div className="h-full bg-[#ffaf3a] animate-nav-progress origin-left shadow-[0_0_10px_#ffaf3a]" />
        </div>
      )}

      {!isDeveloperPage && !shouldHideLayoutChrome && (
        <div 
          className={`site-header fixed top-0 left-0 right-0 z-[2200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isCompact ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          <section className="h-10 bg-[#082244] border-b border-white/10">
            <div className="h-full px-3 sm:px-4 flex items-center gap-1.5 sm:gap-3">
              <span className="shrink-0 hidden md:inline-flex items-center cut-corner-badge bg-[#ffaf3a] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#0d315c]">
                Flash
              </span>
              <div className="min-w-0 flex-1 overflow-hidden">
                <div className="smru-global-ticker-track">
                  {[...flashUpdates, ...flashUpdates].map((item, idx) => {
                    const isExternalOrAsset = item.to.includes("/assets/") || item.to.startsWith("http");
                    
                    const content = (
                      <span className="flex items-center gap-1.5 sm:gap-2">
                        {item.isPriority && (
                          <span className="animate-pulse bg-[#ea580c] text-white px-1.5 py-0.5 text-[7px] sm:text-[8px] font-black uppercase tracking-widest whitespace-nowrap">
                            New:{" "}
                          </span>
                        )}
                        <span className={item.isPriority ? "text-[#ffedd5] font-bold" : ""}>
                          {item.text}
                        </span>
                      </span>
                    );

                    return isExternalOrAsset ? (
                      <a
                        key={`${idx}-${item.text}`}
                        href={item.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`smru-global-ticker-item smru-global-ticker-link text-[10px] sm:text-[11px] ${item.isPriority ? "!text-[#ffaf3a]" : ""}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        key={`${idx}-${item.text}`}
                        href={item.to}
                        className={`smru-global-ticker-item smru-global-ticker-link text-[10px] sm:text-[11px] ${item.isPriority ? "!text-[#ffaf3a]" : ""}`}
                      >
                        {content}
                      </Link>
                    );
                  })}
                </div>
              </div>
              <Link
                href="/admissions"
                className="shrink-0 inline-flex min-h-[28px] items-center cut-corner-badge border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.05em] sm:tracking-[0.12em] text-white hover:bg-white/20 transition-colors"
              >
                Important Notice
              </Link>
            </div>
          </section>
          <Navbar 
            isPartner={pathname === "/institutional-partner"} 
            isOpen={isMenuOpen}
            toggleMenu={() => setIsMenuOpen(!isMenuOpen)}
          />
        </div>
      )}

      <MobileMenu 
        isOpen={isMenuOpen} 
        closeMenu={() => setIsMenuOpen(false)} 
        openApply={openApplyModal} 
      />

      <ScrollToTop />

      <main
        id="main-content"
        tabIndex={-1}
        className={`flex-1 outline-none ${
          isDeveloperPage
            ? ""
            : `${shouldHideLayoutChrome ? "" : "pt-[var(--site-header-full)]"}`
        }`}
      >
        {children}
      </main>

      {!shouldHideStickyElements && (
        <>
          <div className="hidden lg:flex fixed right-0 top-[50%] z-[1200] pointer-events-none group/sidebar" style={{ transform: 'translateY(-50%)', WebkitTransform: 'translateY(-50%)' }}>
            <div className="flex flex-col items-end pointer-events-auto gap-2">
                <a
                  href={SITE_CTA_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex flex-col items-center justify-center w-[52px] py-2.5 cut-corner-badge border border-black/5 transition-all duration-300 hover:w-[68px] hover:translate-x-[-5px] active:scale-95 group/btn shadow-[0_4px_15px_rgba(0,0,0,0.08)] bg-gradient-to-br from-[#c6f6d5] to-[#9ae6b4]"
                >
                  <FaWhatsapp className="text-[18px] text-[#166534] drop-shadow-sm group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[7px] font-extrabold mt-1 text-[#166534] uppercase tracking-tighter">WhatsApp</span>
                </a>

                <a
                  href={`tel:+91${callNumber(normalizedPathname)}`}
                  className="relative flex flex-col items-center justify-center w-[52px] py-2.5 cut-corner-badge border border-black/5 transition-all duration-300 hover:w-[68px] hover:translate-x-[-5px] active:scale-95 group/btn shadow-[0_4px_15px_rgba(0,0,0,0.08)] bg-gradient-to-br from-[#fef08a] to-[#fde047]"
                >
                  <FaPhoneAlt className="text-[14px] text-[#854d0e] drop-shadow-sm group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[7px] font-extrabold mt-1 text-[#854d0e] uppercase tracking-tighter">Call Us</span>
                </a>

                 <a
                  href={stickyApplyHref}
                  target={stickyApplyNewTab ? "_blank" : undefined}
                  rel={stickyApplyNewTab ? "noopener noreferrer" : undefined}
                  className="relative flex flex-col items-center justify-center w-[52px] py-2.5 cut-corner-badge border border-black/5 transition-all duration-300 hover:w-[68px] hover:translate-x-[-5px] active:scale-95 group/btn shadow-[0_4px_15px_rgba(0,0,0,0.08)] bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe]"
                >
                  <FaPaperPlane className="text-[14px] text-[#1e3a8a] drop-shadow-sm group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[7px] font-extrabold mt-1 text-[#1e3a8a] uppercase tracking-tighter">Apply</span>
                </a>

                {showPortalForms && (
                  <button
                    type="button"
                    onClick={openApplyModal}
                    className="relative flex flex-col items-center justify-center w-[52px] py-2.5 cut-corner-badge border border-black/5 transition-all duration-300 hover:w-[68px] hover:translate-x-[-5px] active:scale-95 group/btn shadow-[0_4px_15px_rgba(0,0,0,0.08)] bg-gradient-to-br from-[#ffedd5] to-[#fed7aa]"
                  >
                    <FaHeadset className="text-[14px] text-[#9a3412] drop-shadow-sm group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[7px] font-extrabold mt-1 text-[#9a3412] uppercase tracking-tighter text-center">Enquiry</span>
                  </button>
                )}

                {showPortalForms && (
                  <button
                    type="button"
                    onClick={() => openMerittoModal()}
                    className="relative flex flex-col items-center justify-center w-[52px] py-2.5 cut-corner-badge border border-black/5 transition-all duration-300 hover:w-[68px] hover:translate-x-[-5px] active:scale-95 group/btn shadow-[0_4px_15px_rgba(0,0,0,0.08)] bg-gradient-to-br from-[#fee2e2] to-[#fecaca]"
                  >
                    <FaFileDownload className="text-[14px] text-[#991b1b] drop-shadow-sm group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[7px] font-extrabold mt-1 text-[#991b1b] uppercase tracking-tighter">Brochure</span>
                  </button>
                )}
            </div>
          </div>

          <div className="lg:hidden fixed left-2 right-2 sm:left-3 sm:right-3 z-[1200] pointer-events-none pb-[env(safe-area-inset-bottom)] bottom-2">
            <div 
              className={`site-actions grid ${showPortalForms ? "grid-cols-5" : "grid-cols-3"} gap-1 overflow-hidden cut-corner-panel border border-white/40 bg-white/88 p-1 shadow-[0_12px_28px_rgba(0,0,0,0.14)] backdrop-blur-xl pointer-events-auto`}
            >
              <a
                href={SITE_CTA_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex flex-col items-center justify-center cut-corner-badge bg-gradient-to-br from-[#dcfce7] to-[#bbf7d0] py-1.5 sm:py-2 transition-all active:scale-90"
              >
                <FaWhatsapp className="text-sm text-[#166534]" />
                <span className="mt-1 max-w-full truncate text-center text-[clamp(8px,2.5vw,10px)] font-black uppercase tracking-tighter sm:tracking-tight leading-none text-[#166534]">WhatsApp</span>
              </a>

              <a
                href={`tel:+91${callNumber(normalizedPathname)}`}
                className="min-w-0 flex flex-col items-center justify-center cut-corner-badge bg-gradient-to-br from-[#fefce8] to-[#fef3c7] py-1.5 sm:py-2 transition-all active:scale-90"
              >
                <FaPhoneAlt className="text-[13px] text-[#854d0e]" />
                <span className="mt-1 max-w-full truncate text-center text-[clamp(8px,2.5vw,10px)] font-black uppercase tracking-tighter sm:tracking-tight leading-none text-[#854d0e]">Call Us</span>
              </a>

              <a
                href={stickyApplyHref}
                target={stickyApplyNewTab ? "_blank" : undefined}
                rel={stickyApplyNewTab ? "noopener noreferrer" : undefined}
                className="min-w-0 flex flex-col items-center justify-center cut-corner-badge bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] py-1.5 sm:py-2 transition-all active:scale-90"
            >
                <FaPaperPlane className="text-[13px] text-[#1e3a8a]" />
                <span className="mt-1 max-w-full truncate text-center text-[clamp(8px,2.5vw,10px)] font-black uppercase tracking-tighter sm:tracking-tight leading-none text-[#1e3a8a]">Apply</span>
              </a>

              {showPortalForms && (
                <button
                  type="button"
                  onClick={openApplyModal}
                  className="min-w-0 flex flex-col items-center justify-center cut-corner-badge bg-gradient-to-br from-[#fff7ed] to-[#ffedd5] py-1.5 sm:py-2 transition-all active:scale-90"
                >
                  <FaHeadset className="text-[13px] text-[#9a3412]" />
                  <span className="mt-1 max-w-full truncate text-center text-[clamp(8px,2.5vw,10px)] font-black uppercase tracking-tighter sm:tracking-tight leading-none text-[#9a3412]">Enquiry</span>
                </button>
              )}

              {showPortalForms && (
                <button
                  type="button"
                  onClick={() => openMerittoModal()}
                  className="min-w-0 flex flex-col items-center justify-center cut-corner-badge bg-gradient-to-br from-[#fef2f2] to-[#fee2e2] py-1.5 sm:py-2 transition-all active:scale-90"
                >
                  <FaFileDownload className="text-[13px] text-[#991b1b]" />
                  <span className="mt-1 max-w-full truncate text-center text-[clamp(8px,2.5vw,10px)] font-black uppercase tracking-tighter sm:tracking-tight leading-none text-[#991b1b]">Brochure</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}

      <EnquiryModal open={showEnquiryModal} onClose={() => setShowEnquiryModal(false)} />
      {!isDeveloperPage && !shouldHideFooter && !isPartnerPage && (
        <>
          <div className="w-full h-1.5 bg-[#019e6e]" />
          <Footer {...footer} />
        </>
      )}

    </div>
  );
}

export default function AppShell({ children, footer }: { children: ReactNode; footer: FooterProps }) {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [showMerittoModal, setShowMerittoModal] = useState(false);
  const [merittoModalPayload, setMerittoModalPayload] = useState<MerittoModalPayload | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // On the Ph.D. pages every form button (the phone menu's Enquire Now included) opens the Desk's form.
  const openPhdForm = () => {
    if (!isPhdFormPage(pathname || "")) return false;
    // The pop-up lives on the Ph.D. page; from a Ph.D. course page this goes there with the form open.
    if ((pathname || "").startsWith("/phd-admissions")) window.location.hash = PHD_APPLY_HASH;
    else window.location.href = PHD_APPLY_URL;
    return true;
  };
  const openApplyModal = () => {
    if (!openPhdForm()) setShowEnquiryModal(true);
  };
  const openMerittoModal = (payload?: MerittoModalPayload) => {
    if (openPhdForm()) return;
    setMerittoModalPayload(payload ?? null);
    setShowMerittoModal(true);
  };
  const closeMerittoModal = () => {
    setShowMerittoModal(false);
    setMerittoModalPayload(null);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Navigation transition and scroll position restore handled by Next.js natively
    // accessibility: restore focus to main heading for screen readers
    requestAnimationFrame(() => {
      try {
        const mainHeading = document.querySelector("main h1") as HTMLElement | null;
        if (mainHeading) {
          mainHeading.setAttribute("tabindex", "-1");
          mainHeading.focus({ preventScroll: true });
          // remove tabindex to keep DOM clean
          mainHeading.removeAttribute("tabindex");
        }
      } catch (e) {
        // ignore focus errors in non-browser environments
      }
    });
  }, [pathname]);

  return (
    <ApplyModalContext.Provider
      value={{
        showApplyModal: showEnquiryModal,
        openApplyModal,
        closeApplyModal: () => setShowEnquiryModal(false),
        showMerittoModal,
        openMerittoModal,
        closeMerittoModal,
        merittoModalPayload,
      }}
    >
      <ReactDomSafetyPatch />
      <LandingIntro />

      <AppShellContent
        footer={footer}
        openApplyModal={openApplyModal}
        openMerittoModal={openMerittoModal}
        showEnquiryModal={showEnquiryModal}
        setShowEnquiryModal={setShowEnquiryModal}
      >
        {children}
      </AppShellContent>
      <MerittoApplyModal open={showMerittoModal} onClose={closeMerittoModal} payload={merittoModalPayload} />
      <CourseFormHost />

    </ApplyModalContext.Provider>
  );
}

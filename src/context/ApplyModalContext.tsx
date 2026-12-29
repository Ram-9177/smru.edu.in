"use client";
import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import { isMerittoLandingPath, resolveApplyLink } from "@/lib/shared/site-constants";

export type MerittoModalPayload = {
  brochureUrl?: string;
  brochureName?: string;
  programLabel?: string;
};

type ApplyModalContextValue = {
  showApplyModal: boolean;
  openApplyModal: () => void;
  closeApplyModal: () => void;
  showMerittoModal: boolean;
  openMerittoModal: (payload?: MerittoModalPayload) => void;
  closeMerittoModal: () => void;
  merittoModalPayload: MerittoModalPayload | null;
};

export const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

// The Apply button: a click event may arrive as `nextTarget`; only a string names a target.
export const useOpenApply = (defaultTarget = "auto") => {
  const context = useContext(ApplyModalContext);
  const pathname = usePathname() || "";

  return (nextTarget?: unknown) => {
    if (isMerittoLandingPath(pathname) && context) {
      context.openMerittoModal();
      return;
    }

    const target = typeof nextTarget === "string" ? nextTarget : defaultTarget;
    window.location.href = resolveApplyLink({ pathname, target });
  };
};

const NO_MODALS: ApplyModalContextValue = {
  showApplyModal: false,
  openApplyModal: () => {},
  closeApplyModal: () => {},
  showMerittoModal: false,
  openMerittoModal: () => {},
  closeMerittoModal: () => {},
  merittoModalPayload: null,
};

export const useApplyModal = () => useContext(ApplyModalContext) || NO_MODALS;

"use client";

import { useEffect } from "react";
import { areaOf, track } from "@/lib/track";

/** Records every tap on a phone link or an estimate link, with the part of the page it came from. */
export default function CtaTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      if (href.startsWith("tel:")) track("call_click", { area: areaOf(a) });
      else if (href === "#estimate") track("estimate_click", { area: areaOf(a) });
    };
    // Capture phase: runs before SmoothAnchors takes over the click
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

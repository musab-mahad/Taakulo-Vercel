"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useLayoutEffect } from "react";

function scrollAllToTop() {
  // 0) kill browser scroll restoration
  try {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  } catch {}

  // 1) window + the real scrolling element
  try {
    window.scrollTo(0, 0);
  } catch {}
  try {
    const se = document.scrollingElement as HTMLElement | null;
    if (se) se.scrollTop = 0;
  } catch {}
  try {
    document.documentElement.scrollTop = 0;
  } catch {}
  try {
    // some browsers still use body
    (document.body as HTMLElement).scrollTop = 0;
  } catch {}

  // 2) scroll any nested scroll containers that might exist (overflow:auto/scroll)
  // (this fixes the “scrollbar on the right but window is already at 0” case)
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("*"));
  for (const el of nodes) {
    const style = window.getComputedStyle(el);
    const canScrollY =
      (style.overflowY === "auto" || style.overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight;

    if (canScrollY) el.scrollTop = 0;
  }
}

export default function ScrollManager() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useLayoutEffect(() => {
    // run multiple times to beat async layout shifts + Next cache restoration
    scrollAllToTop();
    requestAnimationFrame(scrollAllToTop);
    setTimeout(scrollAllToTop, 0);
    setTimeout(scrollAllToTop, 60);
    setTimeout(scrollAllToTop, 180);
  }, [pathname, searchParams]);

  return null;
}

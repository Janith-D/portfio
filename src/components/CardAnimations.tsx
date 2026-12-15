"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = [
  ".section-header-group",
  ".liquid-glass-card",
  ".pillar-capsule",
  ".expertise-card",
  ".experience-glass-card",
  ".job-timeline-item",
  ".proj-item",
  ".approach-card",
  ".edu-glass-card",
  ".cert-glass-card",
  ".contact-glass-console",
  ".contact-channel-card",
  ".contact-form-wrapper",
].join(", ");

/**
 * Lightweight single-IntersectionObserver reveal controller for all portfolio cards.
 * Uses GPU-composited opacity + transform and unobserves elements once revealed.
 */
export function CardAnimations() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (targets.length === 0) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Assign subtle stagger within sibling groups so grid rows cascade smoothly
    const parentCounts = new WeakMap<Element, number>();
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Elements already in the initial viewport appear immediately without flicker
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
        return;
      }

      const parent = el.parentElement;
      const idx = parent ? (parentCounts.get(parent) ?? 0) : 0;
      if (parent) parentCounts.set(parent, idx + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 65, 260)}ms`);
      el.classList.add("reveal-ready");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            el.classList.remove("reveal-ready");
            observer.unobserve(el);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    targets.forEach((el) => {
      if (el.classList.contains("reveal-ready")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}

export default CardAnimations;

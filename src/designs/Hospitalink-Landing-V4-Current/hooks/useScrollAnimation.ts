"use client";

import { useEffect, useRef } from "react";

/**
 * Hook that uses IntersectionObserver to add reveal animations
 * when elements scroll into the viewport.
 *
 * @param options - IntersectionObserver options
 * @returns ref to attach to the container element
 *
 * @example
 * const ref = useScrollAnimation();
 * <div ref={ref} className="landing-reveal">...</div>
 */
export function useScrollAnimation(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Also reveal all child elements with reveal classes
            const children = entry.target.querySelectorAll(
              ".landing-reveal, .landing-reveal-left, .landing-reveal-right, .landing-reveal-scale"
            );
            children.forEach((child) => child.classList.add("is-visible"));

            if (options?.once !== false) {
              observer.unobserve(entry.target);
            }
          } else if (options?.once === false) {
            entry.target.classList.remove("is-visible");
            const children = entry.target.querySelectorAll(
              ".landing-reveal, .landing-reveal-left, .landing-reveal-right, .landing-reveal-scale"
            );
            children.forEach((child) => child.classList.remove("is-visible"));
          }
        });
      },
      {
        threshold: options?.threshold ?? 0.1,
        rootMargin: options?.rootMargin ?? "0px 0px -60px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [options?.threshold, options?.rootMargin, options?.once]);

  return ref;
}

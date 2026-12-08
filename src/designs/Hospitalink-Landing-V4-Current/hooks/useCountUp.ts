"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 to a target value when element scrolls into view.
 *
 * @param target - Target number to count up to
 * @param duration - Animation duration in milliseconds (default: 2000)
 * @returns { ref, value } — attach ref to element, use value for display
 *
 * @example
 * const { ref, value } = useCountUp(500000, 2000);
 * <span ref={ref}>{value.toLocaleString()}</span>
 */
export function useCountUp(target: number, duration = 2000) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);

            const startTime = performance.now();

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);

              // Ease-out cubic for smooth deceleration
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(eased * target);

              setValue(current);

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setValue(target);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, value };
}

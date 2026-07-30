"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export default function Counter({
  end,
  duration = 2000,
  suffix = "",
  prefix = "",
  label,
}: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const animated = useRef(false);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const startTime = performance.now();

          const animate = (timestamp: number) => {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      });
    },
    [duration, end]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, {
      threshold: 0.3,
      rootMargin: "0px 0px -50px 0px",
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [handleIntersect]);

  return (
    <div ref={ref} className="text-center" role="status" aria-live="polite">
      <div className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-teal counter-value">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </div>
      <p className="text-navy-600 mt-2 text-sm font-medium">{label}</p>
    </div>
  );
}
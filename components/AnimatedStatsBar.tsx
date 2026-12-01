'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { EditionLang } from '@/lib/types';

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

export function AnimatedStatsBar({ lang }: { lang: EditionLang }) {
  const isTamil = lang === 'ta';
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  const stats: StatItem[] = useMemo(
    () =>
      isTamil
        ? [
            { target: 7, suffix: '', label: 'பிரத்யேக தமிழ் பிரிவுகள்' },
            { target: 120, suffix: 'K+', label: 'தினசரி தமிழ் வாசகர்கள்' },
            { target: 45, suffix: 'K+', label: 'காலை செய்தி மடல் சந்தாதாரர்கள்' },
            { target: 100, suffix: '%', label: 'தனித்தனி தமிழ் & ஆங்கிலப் பதிப்பு' },
          ]
        : [
            { target: 7, suffix: '', label: 'Dedicated News Desks' },
            { target: 120, suffix: 'K+', label: 'Daily Verified Readers' },
            { target: 45, suffix: 'K+', label: 'Morning Dispatch Subscribers' },
            { target: 100, suffix: '%', label: 'AEO & Google News Ready' },
          ],
    [isTamil]
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const start = performance.now();
          const duration = 900;

          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(stats.map((s) => Math.round(s.target * eased)));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, stats]);

  return (
    <section ref={ref} className="border-b border-border bg-card py-7">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x divide-border">
          {stats.map((stat, idx) => (
            <div key={stat.label} className="text-center px-3">
              <div className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight">
                <span className="text-pink-600 dark:text-pink-400">
                  {hasAnimated ? counts[idx] : stat.target}
                  {stat.suffix}
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mt-1.5 ${
                  isTamil ? 'font-tamil normal-case' : ''
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

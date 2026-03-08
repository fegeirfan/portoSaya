'use client';

import { useEffect, useRef } from 'react';
import type { StatItem } from '@/data/portfolio';

type StatsBarProps = {
  stats: StatItem[];
};

export function StatsBar({ stats }: StatsBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const numbers = entry.target.querySelectorAll<HTMLElement>('[data-stat-value]');
          numbers.forEach((element) => {
            const target = Number(element.dataset.statValue ?? '0');
            const suffix = element.dataset.statSuffix ?? '';
            let current = 0;
            const step = Math.max(1, Math.floor(target / 25));

            const timer = window.setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                window.clearInterval(timer);
              }
              element.textContent = `${current}${suffix}`;
            }, 45);
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stats-bar" ref={barRef}>
      {stats.map((stat) => (
        <article key={stat.label} className="stat-item reveal-item">
          <p className="stat-number" data-stat-value={stat.value} data-stat-suffix={stat.suffix ?? ''}>
            0{stat.suffix ?? ''}
          </p>
          <p className="stat-label">{stat.label}</p>
        </article>
      ))}
    </div>
  );
}

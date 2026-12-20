import { useEffect, useRef, useState } from 'react';
import { Gauge, Sparkles, ShieldCheck } from 'lucide-react';

const METRICS = [
  {
    id: 'tuned',
    target: 100,
    suffix: '+',
    label: 'Vehicles Tuned',
    sub: 'Verified Stage 1€“3 & Exhaust Builds',
    icon: Gauge,
    accent: 'text-rose-400',
  },
  {
    id: 'detailed',
    target: 750,
    suffix: '+',
    label: 'Vehicles Detailed',
    sub: 'Red Carpet & 10H Ceramic Finishes',
    icon: Sparkles,
    accent: 'text-amber-400',
  },
  {
    id: 'ppf',
    target: 500,
    suffix: '+',
    label: 'PPF Applied',
    sub: '200Î¼m Zero-Glue TPU Cleanroom Wraps',
    icon: ShieldCheck,
    accent: 'text-emerald-400',
  },
];

function AnimatedCounter({ target, suffix, active }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let rafId = null;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(target * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, target]);

  return (
    <span className="font-display text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
      {value.toLocaleString('en-IN')}
      <span className="text-rose-500">{suffix}</span>
    </span>
  );
}

export default function ImpactStatsSection() {
  const sectionRef = useRef(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Track Record Till Date"
      className="border-b border-zinc-800/80 bg-zinc-900/35 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
            PROVEN TRACK RECORD TILL DATE
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/70 px-6 py-7 text-center"
              >
                <Icon className={`mb-3 h-5 w-5 ${item.accent}`} />
                <AnimatedCounter
                  target={item.target}
                  suffix={item.suffix}
                  active={hasTriggered}
                />
                <p className="mt-2 font-display text-base font-bold text-zinc-100">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

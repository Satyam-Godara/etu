import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';

export default function Hero({ studio }) {
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      setHasEntered(true);
      return;
    }

    let raf = null;
    const update = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
      if (clamped > 0.015) {
        setHasEntered(true);
      } else if (clamped <= 0.005) {
        setHasEntered(false);
      }
      raf = null;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Phase 1: Car enters with a smooth ease-out animation once scrolled (not scrubbed by scroll)
  const carTranslateX = hasEntered ? 0 : 76;

  // Phase 2 (0.16 -> 0.94): Transformation bar stays controlled by scroll, sweeping RIGHT (100%) to LEFT (0%)
  const wipeRaw = Math.min(1, Math.max(0, (progress - 0.16) / 0.78));
  const wipeEased = 1 - Math.pow(1 - wipeRaw, 2);
  const barLeftPercent = (1 - wipeEased) * 100; // 100% -> 0%
  const showBar = progress > 0.16 && progress < 0.98;

  const stageLabel = !hasEntered
    ? 'Empty Bay · Scroll to Bring Fortuner In'
    : progress < 0.18
      ? 'Stock Fortuner Positioned in Bay'
      : progress < 0.95
        ? 'Applying Stealth Matte Black PPF + Mods'
        : 'Complete: Full Matte Black PPF + Mods';

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="relative h-[220vh] border-b border-zinc-800 sm:h-[260vh]"
    >
      {/* Sticky viewport keeps the website pinned until the 2-3 scroll sequence completes */}
      <div className="sticky top-16 flex min-h-[calc(100dvh-4rem)] items-center py-3 pb-20 sm:py-6 lg:pb-6">
        <div className="mx-auto grid w-full max-w-[90rem] items-center gap-4 px-3 sm:gap-6 sm:px-5 lg:grid-cols-12 lg:gap-8 lg:px-6">
          {/* Left Column on Desktop / Below Bay on Mobile */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="mb-2.5 inline-flex flex-wrap items-center gap-2 sm:mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300 sm:px-3 sm:py-1 sm:text-xs">
                ETU Motor Works &amp; Studio
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-semibold text-amber-500 sm:px-3 sm:py-1 sm:text-xs">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400 sm:h-3.5 sm:w-3.5" />
                {studio?.rating ?? 4.5} / 5
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {studio?.tagline || 'Performance with Perfection'}.
            </h1>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:mt-4 sm:text-base lg:text-[1.05rem]">
              ETU Motor Works &amp; Studio delivers cleanroom 200μm TPU Paint Protection Film with
              zero glue marks, booth-baked custom paint, and verified Stage performance tuning.
            </p>

            <div className="mt-4 flex flex-row gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href="#configurator"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-500 sm:flex-none sm:px-6 sm:py-3 sm:text-sm"
              >
                Submit Query
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-zinc-700 sm:flex-none sm:px-6 sm:py-3 sm:text-sm"
              >
                Studio Builds
              </a>
            </div>

            {/* Clean Scroll Progress Cue */}
            <div className="mt-4 flex items-center gap-2.5 text-xs text-zinc-400 sm:mt-7 sm:gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 sm:h-7 sm:w-7">
                <ChevronDown className="h-3.5 w-3.5 animate-bounce text-rose-500" />
              </span>
              <div>
                <p className="text-xs font-medium text-zinc-200">{stageLabel}</p>
                <p className="text-[11px] text-zinc-400">
                  {progress < 0.98
                    ? 'Scroll to animate bay entry & Matte PPF transformation'
                    : 'Transformation complete — continue scrolling'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column on Desktop / First Above-the-Fold on Mobile */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl sm:rounded-3xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                {/* White-light Showroom Detailing Booth */}
                <img
                  src="/images/detailing-booth.jpg"
                  alt="ETU Studios Gurugram white showroom light detailing booth"
                  className="h-full w-full object-cover object-center"
                />

                {/* Subtle bottom gradient for legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />

                {/* Centered Car Stage: eases smoothly into bay once scrolled */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-[8%] flex justify-center transition-transform duration-1000 ease-out will-change-transform"
                  style={{
                    transform: `translate3d(${carTranslateX}%, 0, 0)`,
                  }}
                >
                  <div className="relative w-[88%] max-w-3xl">
                    {/* Layer 1: Stock Glossy Fortuner (visible to the LEFT of the sweeping bar) */}
                    <img
                      src="/images/fortuner-side.png"
                      alt="Toyota Fortuner entering ETU detailing bay"
                      className="block w-full object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,0.65)]"
                      style={{
                        clipPath: `inset(0 ${100 - barLeftPercent}% 0 0)`,
                      }}
                    />

                    {/* Layer 2: Stealth Matte Black PPF + Modded Fortuner (revealed to the RIGHT of the bar as it sweeps right-to-left) */}
                    <img
                      src="/images/fortuner-matte-mod.png"
                      alt="Toyota Fortuner transformed with Stealth Matte Black PPF and alloys"
                      className="absolute inset-0 block h-full w-full object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,0.75)]"
                      style={{
                        clipPath: `inset(0 0 0 ${barLeftPercent}%)`,
                      }}
                    />

                    {/* Vertical Transformation Bar sweeping from Right (100%) to Left (0%) */}
                    {showBar && (
                      <div
                        aria-hidden="true"
                        className="absolute -top-6 -bottom-2 z-20 w-1 bg-white shadow-[10px_0_20px_10px_rgba(255,255,255,0.75)]"
                        style={{
                          left: `${barLeftPercent}%`,
                        }}
                      >
                        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-white shadow">
                          Matte PPF
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Minimal Booth Status Pill */}
                <div className="absolute right-4 bottom-0 left-4 flex items-center justify-between text-xs text-white">
                  {/* <span className="rounded-full bg-black/60 px-3 py-1 backdrop-blur">
                    Bay 01 · White Showroom Booth
                  </span> */}
                  <span></span>
                  <span className="rounded-full bg-black/60 px-3 py-1 font-mono backdrop-blur">
                    {Math.round(wipeEased * 100)}% PPF
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

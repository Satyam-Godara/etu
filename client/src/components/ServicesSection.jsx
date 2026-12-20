import { useState } from 'react';
import { Phone, ShieldCheck, Clock, ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['All', 'Protection', 'Paint', 'Detailing', 'Performance', 'Audio'];

export default function ServicesSection({ services }) {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All' ? services : services.filter((s) => s.category === filter);

  return (
    <section id="services" className="border-b border-zinc-800/80 py-14 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
              WORK DETAILS &amp; SERVICES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Precision Divisions Under One Roof
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? 'border-rose-500 bg-rose-600 text-white'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((svc) => (
            <article
              key={svc.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-zinc-700"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-rose-300">
                    {svc.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-xs text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    {svc.turnaroundDays}d
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-zinc-100">{svc.name}</h3>
                <p className="mt-1 text-xs font-medium text-rose-400">{svc.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{svc.description}</p>

                <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-xs text-zinc-300">
                  {svc.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase text-zinc-400">Coverage</p>
                  <p className="text-xs font-semibold text-zinc-200">{svc.warranty}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${svc.deskPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 hover:border-zinc-500"
                    title={`Call ${svc.deskPhone}`}
                  >
                    <Phone className="h-3.5 w-3.5 text-rose-400" />
                    Call
                  </a>
                  <a
                    href="#configurator"
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-100 hover:bg-rose-600 hover:text-white"
                  >
                    Submit Query
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

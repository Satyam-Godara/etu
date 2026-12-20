import { useEffect, useState } from 'react';
import { Search, CheckCircle2, Clock, Wrench } from 'lucide-react';
import { api } from '../lib/api';

const STAGES = [
  'Bay Reserved & Intake',
  'Decon & Surface Prep',
  'Booth / Cleanroom Application',
  'IR Curing & Edge Inspection',
  'Quality Audit & Handover',
];

const SAMPLE_CODES = ['ETU-2026-041', 'ETU-2026-042', 'ETU-2026-043'];

export default function LiveBayTracker({ activeTrackingCode }) {
  const [query, setQuery] = useState(activeTrackingCode || 'ETU-2026-041');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const lookup = async (code) => {
    const clean = String(code || '').trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.trackBooking(clean);
      setBooking(data);
    } catch (err) {
      setBooking(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTrackingCode) {
      setQuery(activeTrackingCode);
      lookup(activeTrackingCode);
    }
  }, [activeTrackingCode]);

  useEffect(() => {
    lookup('ETU-2026-041');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    lookup(query);
  };

  return (
    <section id="tracker" className="border-b border-zinc-800/80 bg-zinc-950/60 py-14 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              CLIENT PORTAL · LIVE BAY OS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Track Your Vehicle Live in Studio
            </h2>
          </div>

          <search>
            <form onSubmit={handleSubmit} className="flex w-full gap-2 sm:w-auto">
              <label htmlFor="bay-code-input" className="sr-only">
                Job Tracking ID
              </label>
              <input
                id="bay-code-input"
                name="trackingCode"
                type="search"
                autocorrect="off"
                autocapitalize="none"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Job ID (e.g. ETU-2026-041)"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 sm:w-64"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <Search className="h-4 w-4" />
                Track
              </button>
            </form>
          </search>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-zinc-400">Live Demo Bays:</span>
          {SAMPLE_CODES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setQuery(code);
                lookup(code);
              }}
              className={`rounded-lg border px-2.5 py-1 font-mono transition ${booking?.trackingCode === code
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                }`}
            >
              {code}
            </button>
          ))}
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300">
            {error}
          </div>
        )}

        {booking && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
                    {booking.trackingCode}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{booking.bayNumber}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-zinc-100">
                  {booking.vehicleModel}{' '}
                  <span className="text-base font-normal text-zinc-400">
                    · {booking.vehicleClass}
                  </span>
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  Client: <strong className="text-zinc-100">{booking.customerName}</strong> ·{' '}
                  {booking.carePlan}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-left sm:text-right">
                <p className="font-mono text-[10px] uppercase text-zinc-400">Current Status</p>
                <p className="font-display text-base font-bold text-zinc-100">
                  Stage {booking.currentStage} of 5
                </p>
                <p className="font-mono text-[11px] text-emerald-400">{booking.stageLabel}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-5">
              {STAGES.map((label, idx) => {
                const stepNum = idx + 1;
                const isDone = stepNum < booking.currentStage;
                const isCurrent = stepNum === booking.currentStage;
                return (
                  <div
                    key={label}
                    className={`rounded-xl border p-3.5 ${isCurrent
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : isDone
                        ? 'border-zinc-700 bg-zinc-950/80'
                        : 'border-zinc-800/60 bg-zinc-950/30 opacity-60'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-zinc-400">
                        0{stepNum}
                      </span>
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : isCurrent ? (
                        <Wrench className="h-4 w-4 animate-pulse text-emerald-300" />
                      ) : (
                        <Clock className="h-4 w-4 text-zinc-600" />
                      )}
                    </div>
                    <p className="mt-2 text-xs font-semibold text-zinc-100">{label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-zinc-400">Active Modules:</span>
              {booking.selectedServices.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-xs text-zinc-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

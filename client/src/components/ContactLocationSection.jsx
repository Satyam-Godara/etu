import { useState } from 'react';
import { MapPin, PhoneCall, Clock, Send, CheckCircle2, Navigation, Mail, Instagram } from 'lucide-react';
import { api } from '../lib/api';

export default function ContactLocationSection({ studio }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [desk, setDesk] = useState('PPF & Custom Paint');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const res = await api.submitInquiry({ name, phone, email, vehicle, desk, message });
      setSuccessMsg(res.message);
      setName('');
      setPhone('');
      setEmail('');
      setVehicle('');
      setMessage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 pb-24 sm:py-20 lg:pb-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
            LOCATION &amp; DIRECT STUDIO DESKS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Visit ETU Motor Works &amp; Studio, Gurugram
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Location, Map & Dual-Desk Contacts */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose-500" />
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-100">
                    {studio?.legalName || 'ETU Motor Works & Studio'}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">
                    {studio?.address ||
                      'Near H.B.R Chowk, Sector-61, Gurugram, Haryana 122102'}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    {studio?.hours || 'Mon Ã¢‚¬€œ Sun · 10:00 AM Ã¢‚¬€œ 8:00 PM (Appointment Recommended)'}
                  </p>
                </div>
              </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                    <a
                      href={`mailto:${studio?.email || 'Etumotorworks@gmail.com'}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 font-semibold text-zinc-100 transition hover:border-rose-500"
                    >
                      <Mail className="h-3.5 w-3.5 text-rose-400" />
                      {studio?.email || 'Etumotorworks@gmail.com'}
                    </a>
                    <a
                      href={studio?.instagramUrl || 'https://www.instagram.com/etu_motor_works/'}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 font-semibold text-rose-300 transition hover:border-rose-400 hover:bg-rose-500/20"
                    >
                      <Instagram className="h-3.5 w-3.5 text-rose-400" />
                      Instagram · {studio?.instagramHandle || '@etu_motor_works'}
                    </a>
                    <a
                      href={studio?.youtubeUrl || 'https://www.youtube.com/@ETUStudio'}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 font-semibold text-rose-300 transition hover:border-rose-400 hover:bg-rose-500/20"
                    >
                      YouTube · {studio?.youtubeHandle || '@ETUStudio'}
                    </a>
                  </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                    PPF &amp; Custom Paint Desk
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {(studio?.desks?.ppfAndPaint?.phones || ['+91 88004 34110', '+91 88004 54210']).map(
                      (num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-100 hover:text-rose-400"
                        >
                          <PhoneCall className="h-3.5 w-3.5 text-rose-500" />
                          {num}
                        </a>
                      )
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    Service, Performance &amp; Audio
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {(
                      studio?.desks?.serviceAndPerformance?.phones || [
                        '+91 90903 00072',
                        '+91 90903 00073',
                        '+91 90903 00074',
                      ]
                    ).map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-100 hover:text-emerald-400"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-emerald-500" />
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={
                  studio?.mapDirectionsUrl ||
                  'https://www.google.com/maps/search/?api=1&query=ETU+Motor+Works+%26+Studio,+Sector+61,+Gurugram,+Haryana+122102'
                }
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-zinc-100 hover:border-rose-500"
              >
                <Navigation className="h-4 w-4 text-rose-500" />
                Open Google Maps Directions
              </a>
            </div>

            <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 sm:h-72">
              <iframe
                title="ETU Motor Works & Studio Sector 61 Gurugram Map"
                src={
                  studio?.mapEmbedUrl ||
                  'https://www.google.com/maps?q=ETU+Motor+Works+%26+Studio,+Sector+61,+Gurugram,+Haryana+122102&output=embed'
                }
                width="100%"
                height="100%"
                style={{ width: '100%', height: '100%', border: 0 }}
                className="absolute inset-0 block h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="min-w-0 lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8"
              aria-labelledby="contact-form-heading"
            >
              <h3 id="contact-form-heading" className="font-display text-2xl font-bold text-zinc-100">
                Contact Studio or Submit a Query
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Route your query directly to our specialist desk for a callback.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1 block text-xs font-medium text-zinc-300">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1 block text-xs font-medium text-zinc-300">
                      Phone / WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-email" className="mb-1 block text-xs font-medium text-zinc-300">
                      Email (Optional)
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      autocorrect="off"
                      autocapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-vehicle" className="mb-1 block text-xs font-medium text-zinc-300">
                      Vehicle Make &amp; Model <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-vehicle"
                      name="vehicle"
                      type="text"
                      required
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. Porsche Cayenne / Thar"
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 text-xs font-medium text-zinc-300">
                    Select Specialist Desk
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      'PPF & Custom Paint',
                      'Service, Performance & Audio',
                      'General / Studio Visit',
                    ].map((opt) => (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${desk === opt
                          ? 'border-rose-500 bg-rose-500/10 text-zinc-100'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-300'
                          }`}
                      >
                        <input
                          type="radio"
                          name="desk"
                          value={opt}
                          checked={desk === opt}
                          onChange={(e) => setDesk(e.target.value)}
                          className="accent-rose-600"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="c-msg" className="mb-1 block text-xs font-medium text-zinc-300">
                    Project Details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals (e.g., full Stealth PPF, custom paint shade, stage tune, or detailing package)..."
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                    {error}
                  </p>
                )}

                {successMsg && (
                  <p className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {successMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition hover:bg-rose-500 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Query...' : 'Submit Query'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Check, PhoneCall, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';

const VEHICLE_CLASSES = [
  { id: 'Sedan / Hatch', label: 'Sedan / Hatch', example: 'Virtus, Octavia, M340i' },
  { id: 'Luxury SUV', label: 'Luxury SUV', example: 'Fortuner, Endeavour, Cayenne' },
  { id: 'Supercar / Exotic', label: 'Supercar / Exotic', example: 'Porsche 911, AMG GT, HuracÃ¡n' },
];

export default function StudioConfigurator({ services }) {
  const [vehicleClass, setVehicleClass] = useState('Luxury SUV');
  const [selectedSlugs, setSelectedSlugs] = useState(['tpu-ppf-shield', 'performance-stage-tuning']);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const toggleService = (slug) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const selectedServiceNames = services
    .filter((s) => selectedSlugs.includes(s.slug))
    .map((s) => s.name);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (selectedServiceNames.length === 0) {
      setError('Please select at least one service you are interested in.');
      return;
    }
    setSubmitting(true);
    try {
      const hasPerfOrAudio = selectedSlugs.some(
        (s) =>
          s.includes('performance') ||
          s.includes('audio') ||
          s.includes('red-carpet')
      );
      const desk = hasPerfOrAudio
        ? 'Service, Performance & Audio'
        : 'PPF & Custom Paint';

      const res = await api.submitInquiry({
        name: customerName,
        phone,
        vehicle: vehicleModel,
        vehicleClass,
        selectedServices: selectedServiceNames,
        preferredDate,
        desk,
        message: notes,
      });

      setSubmittedInfo({
        message: res.message,
        services: selectedServiceNames,
      });
      setCustomerName('');
      setPhone('');
      setVehicleModel('');
      setNotes('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="configurator" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
              SUBMIT SERVICE QUERY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Select Your Services &amp; Request a Studio Callback
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Choose the services your vehicle needs and share your contact details€”our specialist
            team will reach out directly to discuss your build.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Vehicle Class & Services Selection */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">
                01 · Vehicle Type
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {VEHICLE_CLASSES.map((cls) => {
                  const active = vehicleClass === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setVehicleClass(cls.id)}
                      className={`rounded-xl border p-4 text-left transition ${active
                          ? 'border-rose-500 bg-rose-500/10'
                          : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                        }`}
                    >
                      <span className="block font-display text-sm font-bold text-zinc-100">
                        {cls.label}
                      </span>
                      <p className="mt-1 text-xs text-zinc-400">{cls.example}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">
                02 · Services You Want ({selectedServiceNames.length} selected)
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((svc) => {
                  const selected = selectedSlugs.includes(svc.slug);
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() => toggleService(svc.slug)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${selected
                          ? 'border-rose-500 bg-rose-500/10'
                          : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                        }`}
                    >
                      <div>
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-rose-400">
                          {svc.category}
                        </span>
                        <p className="mt-0.5 font-display text-sm font-bold text-zinc-100">
                          {svc.name}
                        </p>
                        <p className="mt-1 text-xs text-zinc-400">{svc.tagline}</p>
                      </div>
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${selected
                            ? 'border-rose-500 bg-rose-600 text-white'
                            : 'border-zinc-700 bg-zinc-950 text-transparent'
                          }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Callback Contact Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-xl sm:p-6">
              {submittedInfo ? (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                    <h4 className="font-display text-base font-bold">Query Submitted!</h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                    {submittedInfo.message}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {submittedInfo.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-0.5 text-[11px] text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedInfo(null)}
                    className="mt-4 rounded-lg border border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" aria-labelledby="query-heading">
                  <div>
                    <h4 id="query-heading" className="font-display text-lg font-bold text-zinc-100">
                      Have ETU Contact You
                    </h4>
                    <p className="mt-1 text-xs text-zinc-400">
                      Selected: {selectedServiceNames.length > 0 ? selectedServiceNames.join(', ') : 'None yet'}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="q-name" className="mb-1 block text-xs font-medium text-zinc-300">
                      Your Name *
                    </label>
                    <input
                      id="q-name"
                      name="customerName"
                      type="text"
                      required
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="q-phone" className="mb-1 block text-xs font-medium text-zinc-300">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="q-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="q-vehicle" className="mb-1 block text-xs font-medium text-zinc-300">
                        Car Make &amp; Model *
                      </label>
                      <input
                        id="q-vehicle"
                        name="vehicleModel"
                        type="text"
                        required
                        value={vehicleModel}
                        onChange={(e) => setVehicleModel(e.target.value)}
                        placeholder="e.g. Fortuner Legender"
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-date" className="mb-1 block text-xs font-medium text-zinc-300">
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="q-date"
                        name="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="q-notes" className="mb-1 block text-xs font-medium text-zinc-300">
                      Notes / Specific Requirements
                    </label>
                    <textarea
                      id="q-notes"
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Matte vs Gloss PPF, Stage tuning goals, custom paint shade..."
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:opacity-60"
                  >
                    <PhoneCall className="h-4 w-4" />
                    {submitting ? 'Submitting Query...' : 'Submit Query · Request Callback'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

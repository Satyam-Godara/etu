import { useEffect, useState } from 'react';
import {
  IndianRupee,
  Car,
  CheckCircle2,
  Inbox,
  Star,
  Plus,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { api, formatInr } from '../lib/api';

const STAGE_OPTIONS = [
  { value: 1, label: '1 · Bay Reserved & Intake' },
  { value: 2, label: '2 · Decon & Surface Prep' },
  { value: 3, label: '3 · Booth / Cleanroom Application' },
  { value: 4, label: '4 · IR Curing & Edge Inspection' },
  { value: 5, label: '5 · Quality Audit Ã¢‚¬€ Ready' },
];

const BAY_OPTIONS = [
  'Bay 01 Ã¢‚¬€ Dust-Free PPF Cleanroom',
  'Bay 02 Ã¢‚¬€ Sector 61 Intake & Decon',
  'Bay 03 Ã¢‚¬€ Heated Paint Booth',
  'Bay 04 Ã¢‚¬€ Performance & Dyno Prep',
];

export default function AdminDashboard({ services }) {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // New walk-in car form state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleClass, setVehicleClass] = useState('Luxury SUV');
  const [serviceName, setServiceName] = useState('Self-Healing TPU PPF');
  const [estimatedTotalInr, setEstimatedTotalInr] = useState('85000');
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [s, b, i] = await Promise.all([
        api.getAdminStats(),
        api.getBookings(),
        api.getInquiries(),
      ]);
      setStats(s);
      setBookings(b);
      setInquiries(i);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleStageChange = async (id, nextStage) => {
    try {
      const updated = await api.updateBooking(id, { currentStage: Number(nextStage) });
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)));
      const s = await api.getAdminStats();
      setStats(s);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBayChange = async (id, bayNumber) => {
    try {
      const updated = await api.updateBooking(id, { bayNumber });
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBooking = async (id) => {
    try {
      await api.deleteBooking(id);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      const s = await api.getAdminStats();
      setStats(s);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const created = await api.createBooking({
        customerName,
        phone,
        vehicleModel,
        vehicleClass,
        selectedServices: [serviceName],
        estimatedTotalInr: Number(estimatedTotalInr) || 0,
        preferredDate: new Date().toISOString().slice(0, 10),
      });
      setBookings((prev) => [created, ...prev]);
      setCustomerName('');
      setPhone('');
      setVehicleModel('');
      setShowAddForm(false);
      const s = await api.getAdminStats();
      setStats(s);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleInquiryStatus = async (id, status) => {
    try {
      const updated = await api.updateInquiry(id, { status });
      setInquiries((prev) => prev.map((i) => (i._id === id ? updated : i)));
      const s = await api.getAdminStats();
      setStats(s);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="mx-auto max-w-[90rem] px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
            ETU STUDIO ADMIN OS
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-zinc-100">
            Workshop Bays &amp; Business Stats
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-zinc-700"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Walk-In Car
          </button>
        </div>
      </div>

      {/* Business Stats KPI Grid */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Active Pipeline</span>
            <IndianRupee className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-zinc-100">
            {formatInr(stats?.totalRevenueInr || 0)}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Cars in Bay</span>
            <Car className="h-4 w-4 text-rose-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-zinc-100">
            {stats?.activeCars ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Ready for Handover</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-zinc-100">
            {stats?.readyForHandover ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Open Inquiries</span>
            <Inbox className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-zinc-100">
            {stats?.openInquiries ?? 0}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Studio Rating</span>
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-zinc-100">
            {stats?.avgRating ?? 4.5} / 5
          </p>
        </div>
      </div>

      {/* Add Walk-in Car Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddCar}
          className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6"
        >
          <h2 className="font-display text-lg font-bold text-zinc-100">
            Check In New Vehicle to Studio Bay
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="adm-name" className="mb-1 block text-xs text-zinc-300">
                Owner Name *
              </label>
              <input
                id="adm-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Vikram Singh"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label htmlFor="adm-phone" className="mb-1 block text-xs text-zinc-300">
                Phone *
              </label>
              <input
                id="adm-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label htmlFor="adm-car" className="mb-1 block text-xs text-zinc-300">
                Vehicle Model *
              </label>
              <input
                id="adm-car"
                type="text"
                required
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                placeholder="e.g. Audi Q7"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label htmlFor="adm-class" className="mb-1 block text-xs text-zinc-300">
                Vehicle Class
              </label>
              <select
                id="adm-class"
                value={vehicleClass}
                onChange={(e) => setVehicleClass(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              >
                <option value="Sedan / Hatch">Sedan / Hatch</option>
                <option value="Luxury SUV">Luxury SUV</option>
                <option value="Supercar / Exotic">Supercar / Exotic</option>
              </select>
            </div>
            <div>
              <label htmlFor="adm-svc" className="mb-1 block text-xs text-zinc-300">
                Primary Service
              </label>
              <select
                id="adm-svc"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              >
                {(services || []).map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="adm-total" className="mb-1 block text-xs text-zinc-300">
                Estimated Value (INR)
              </label>
              <input
                id="adm-total"
                type="number"
                value={estimatedTotalInr}
                onChange={(e) => setEstimatedTotalInr(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-rose-600 px-5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
            >
              {saving ? 'Adding...' : 'Save Vehicle to Bay'}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-xl border border-zinc-700 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Current Cars Detailing Management */}
      <div className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-zinc-100">
          Current Cars Detailing ({bookings.length})
        </h2>
        <div className="space-y-3">
          {bookings.map((car) => (
            <div
              key={car._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 lg:flex-row lg:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                    {car.trackingCode}
                  </span>
                  <span className="font-display text-base font-bold text-zinc-100">
                    {car.vehicleModel}
                  </span>
                  <span className="text-xs text-zinc-400">· {car.vehicleClass}</span>
                </div>
                <p className="text-xs text-zinc-300">
                  Owner: <strong className="text-zinc-100">{car.customerName}</strong> ({car.phone}) ·{' '}
                  <span className="font-mono text-zinc-200">
                    {formatInr(car.estimatedTotalInr)}
                  </span>
                </p>
                <p className="text-xs text-zinc-400">
                  Services: {(car.selectedServices || []).join(', ')}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <select
                  aria-label={`Bay for ${car.vehicleModel}`}
                  value={car.bayNumber}
                  onChange={(e) => handleBayChange(car._id, e.target.value)}
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-zinc-200"
                >
                  {BAY_OPTIONS.map((bay) => (
                    <option key={bay} value={bay}>
                      {bay}
                    </option>
                  ))}
                  {!BAY_OPTIONS.includes(car.bayNumber) && (
                    <option value={car.bayNumber}>{car.bayNumber}</option>
                  )}
                </select>

                <select
                  aria-label={`Stage for ${car.vehicleModel}`}
                  value={car.currentStage}
                  onChange={(e) => handleStageChange(car._id, e.target.value)}
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-100"
                >
                  {STAGE_OPTIONS.map((st) => (
                    <option key={st.value} value={st.value}>
                      {st.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleDeleteBooking(car._id)}
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-400 hover:border-rose-500/50 hover:text-rose-400"
                  aria-label={`Remove ${car.vehicleModel}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiries Inbox */}
      <div>
        <h2 className="mb-4 font-display text-xl font-bold text-zinc-100">
          Customer Inquiries ({inquiries.length})
        </h2>
        {inquiries.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 text-sm text-zinc-400">
            No customer inquiries submitted yet. Inquiries from the Contact Form appear here.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {inquiries.map((inq) => (
              <div
                key={inq._id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-zinc-100">
                      {inq.name} · {inq.vehicle}
                    </span>
                    <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      {inq.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {inq.phone} · {inq.desk}
                    {inq.vehicleClass ? ` · ${inq.vehicleClass}` : ''}
                  </p>
                  {Array.isArray(inq.selectedServices) && inq.selectedServices.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {inq.selectedServices.map((svc) => (
                        <span
                          key={svc}
                          className="rounded-full border border-zinc-700 bg-zinc-950 px-2 py-0.5 text-[10px] text-rose-300"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="mt-2 text-xs text-zinc-300">{inq.message}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  {['Received', 'Contacted', 'Booked'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleInquiryStatus(inq._id, st)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${inq.status === st
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-100'
                        }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

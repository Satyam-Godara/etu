import express from 'express';
import { isDBConnected } from '../config/db.js';
import { Service } from '../models/Service.js';
import { Booking } from '../models/Booking.js';
import { Review } from '../models/Review.js';
import { Inquiry } from '../models/Inquiry.js';
import {
  STUDIO_INFO,
  SEED_SERVICES,
  SEED_VIDEOS,
  SEED_REVIEWS,
  SEED_BOOKINGS,
} from '../seed/initialData.js';

const router = express.Router();

// Resilient in-memory store used automatically if local MongoDB is not running
const memoryStore = {
  services: [...SEED_SERVICES],
  videos: [...SEED_VIDEOS],
  reviews: SEED_REVIEWS.map((r, i) => ({ _id: `rev-${i + 1}`, ...r })),
  bookings: SEED_BOOKINGS.map((b, i) => ({ _id: `bk-${i + 1}`, ...b })),
  inquiries: [],
};

export async function ensureSeedData() {
  if (!isDBConnected()) return;
  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) await Service.insertMany(SEED_SERVICES);

  const reviewCount = await Review.countDocuments();
  if (reviewCount === 0) {
    await Review.insertMany(SEED_REVIEWS);
  } else {
    for (const seed of SEED_REVIEWS) {
      await Review.updateOne(
        { author: seed.author, $or: [{ location: { $exists: false } }, { location: '' }] },
        { $set: { location: seed.location } }
      );
    }
    const existingAuthors = new Set((await Review.find().select('author').lean()).map((r) => r.author));
    const missing = SEED_REVIEWS.filter((r) => !existingAuthors.has(r.author));
    if (missing.length > 0) await Review.insertMany(missing);
  }

  const bookingCount = await Booking.countDocuments();
  if (bookingCount === 0) await Booking.insertMany(SEED_BOOKINGS);
}

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    studio: STUDIO_INFO.brand,
    database: isDBConnected() ? 'mongodb' : 'memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

router.get('/studio', (_req, res) => {
  res.json(STUDIO_INFO);
});

router.get('/services', async (_req, res) => {
  try {
    const services = isDBConnected()
      ? await Service.find().sort({ basePriceInr: -1 }).lean()
      : memoryStore.services;
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load services', detail: err.message });
  }
});

router.get('/videos', (_req, res) => {
  res.json(memoryStore.videos);
});

router.get('/reviews', async (_req, res) => {
  try {
    const reviews = isDBConnected()
      ? await Review.find().sort({ createdAt: -1 }).lean()
      : [...memoryStore.reviews].reverse();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load reviews', detail: err.message });
  }
});

router.post('/reviews', async (req, res) => {
  const { author, location, vehicle, serviceTag, rating, comment } = req.body;
  if (!author || !vehicle || !comment || !rating) {
    return res.status(400).json({ error: 'Author, vehicle, rating, and comment are required.' });
  }
  const payload = {
    author: String(author).trim(),
    location: String(location || 'India').trim(),
    vehicle: String(vehicle).trim(),
    serviceTag: String(serviceTag || 'Studio Detailing').trim(),
    rating: Math.min(5, Math.max(1, Number(rating))),
    comment: String(comment).trim(),
    source: 'Verified Web Client',
    dateLabel: 'Just now',
  };

  try {
    if (isDBConnected()) {
      const created = await Review.create(payload);
      return res.status(201).json(created);
    }
    const created = { _id: `rev-${Date.now()}`, ...payload };
    memoryStore.reviews.push(created);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to save review', detail: err.message });
  }
});

router.get('/bookings/track/:code', async (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  try {
    const booking = isDBConnected()
      ? await Booking.findOne({ trackingCode: code }).lean()
      : memoryStore.bookings.find((b) => b.trackingCode.toUpperCase() === code);

    if (!booking) {
      return res.status(404).json({
        error: `No active bay found for "${code}". Try ETU-2026-041, ETU-2026-042, or ETU-2026-043.`,
      });
    }
    return res.json(booking);
  } catch (err) {
    return res.status(500).json({ error: 'Tracking lookup failed', detail: err.message });
  }
});

router.post('/bookings', async (req, res) => {
  const {
    customerName,
    phone,
    vehicleModel,
    vehicleClass,
    selectedServices,
    carePlan,
    estimatedTotalInr,
    preferredDate,
    notes,
  } = req.body;

  if (!customerName || !phone || !vehicleModel || !Array.isArray(selectedServices) || selectedServices.length === 0) {
    return res.status(400).json({
      error: 'Customer name, phone, vehicle model, and at least one service are required.',
    });
  }

  const randomNum = Math.floor(100 + Math.random() * 899);
  const trackingCode = `ETU-2026-${randomNum}`;
  const payload = {
    trackingCode,
    customerName: String(customerName).trim(),
    phone: String(phone).trim(),
    vehicleModel: String(vehicleModel).trim(),
    vehicleClass: vehicleClass || 'Luxury SUV',
    selectedServices,
    carePlan: carePlan || 'One-Time Studio Build',
    estimatedTotalInr: Number(estimatedTotalInr) || 0,
    preferredDate: preferredDate || new Date().toISOString().slice(0, 10),
    currentStage: 1,
    stageLabel: 'Bay Reserved & Intake Scheduled',
    bayNumber: 'Bay 02 — Sector 61 Intake',
    notes: String(notes || '').trim(),
  };

  try {
    if (isDBConnected()) {
      const created = await Booking.create(payload);
      return res.status(201).json(created);
    }
    const created = { _id: `bk-${Date.now()}`, ...payload };
    memoryStore.bookings.push(created);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to reserve studio bay', detail: err.message });
  }
});

router.post('/inquiries', async (req, res) => {
  const { name, phone, email, vehicle, vehicleClass, selectedServices, preferredDate, desk, message } =
    req.body;
  if (!name || !phone || !vehicle) {
    return res.status(400).json({ error: 'Name, phone, and vehicle model are required.' });
  }

  const cleanServices = Array.isArray(selectedServices) ? selectedServices : [];
  const summaryMessage =
    String(message || '').trim() ||
    (cleanServices.length > 0
      ? `Requested callback for: ${cleanServices.join(', ')}`
      : 'Requested studio callback');

  const payload = {
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: String(email || '').trim(),
    vehicle: String(vehicle).trim(),
    vehicleClass: String(vehicleClass || '').trim(),
    selectedServices: cleanServices,
    preferredDate: String(preferredDate || '').trim(),
    desk: desk || 'PPF & Custom Paint',
    message: summaryMessage,
    status: 'Received',
  };

  try {
    if (isDBConnected()) {
      const created = await Inquiry.create(payload);
      return res.status(201).json({
        ok: true,
        inquiry: created,
        message: `Query received! Our ${payload.desk} advisor will call you shortly.`,
      });
    }
    const created = { _id: `inq-${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
    memoryStore.inquiries.push(created);
    return res.status(201).json({
      ok: true,
      inquiry: created,
      message: `Query received! Our ${payload.desk} advisor will call you shortly.`,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to submit query', detail: err.message });
  }
});

const STAGE_LABELS = {
  1: 'Bay Reserved & Intake Scheduled',
  2: 'Decon & Surface Prep',
  3: 'Booth / Cleanroom Application',
  4: 'IR Curing & Edge Inspection',
  5: 'Quality Audit Complete — Ready for Handover',
};

router.get('/bookings', async (_req, res) => {
  try {
    const bookings = isDBConnected()
      ? await Booking.find().sort({ createdAt: -1 }).lean()
      : [...memoryStore.bookings].reverse();
    return res.json(bookings);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load bookings', detail: err.message });
  }
});

router.patch('/bookings/:id', async (req, res) => {
  const { id } = req.params;
  const { currentStage, bayNumber, notes } = req.body;
  const updates = {};
  if (currentStage !== undefined) {
    const stageNum = Math.min(5, Math.max(1, Number(currentStage)));
    updates.currentStage = stageNum;
    updates.stageLabel = STAGE_LABELS[stageNum] || STAGE_LABELS[1];
  }
  if (bayNumber !== undefined) updates.bayNumber = String(bayNumber).trim();
  if (notes !== undefined) updates.notes = String(notes).trim();

  try {
    if (isDBConnected()) {
      const updated = await Booking.findByIdAndUpdate(id, updates, { new: true }).lean();
      if (!updated) return res.status(404).json({ error: 'Booking not found' });
      return res.json(updated);
    }
    const idx = memoryStore.bookings.findIndex((b) => String(b._id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Booking not found' });
    memoryStore.bookings[idx] = { ...memoryStore.bookings[idx], ...updates };
    return res.json(memoryStore.bookings[idx]);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update booking', detail: err.message });
  }
});

router.delete('/bookings/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (isDBConnected()) {
      const deleted = await Booking.findByIdAndDelete(id).lean();
      if (!deleted) return res.status(404).json({ error: 'Booking not found' });
      return res.json({ ok: true, id });
    }
    const idx = memoryStore.bookings.findIndex((b) => String(b._id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Booking not found' });
    memoryStore.bookings.splice(idx, 1);
    return res.json({ ok: true, id });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete booking', detail: err.message });
  }
});

router.get('/inquiries', async (_req, res) => {
  try {
    const inquiries = isDBConnected()
      ? await Inquiry.find().sort({ createdAt: -1 }).lean()
      : [...memoryStore.inquiries].reverse();
    return res.json(inquiries);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load inquiries', detail: err.message });
  }
});

router.patch('/inquiries/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    if (isDBConnected()) {
      const updated = await Inquiry.findByIdAndUpdate(
        id,
        { status: String(status || 'Contacted') },
        { new: true }
      ).lean();
      if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
      return res.json(updated);
    }
    const idx = memoryStore.inquiries.findIndex((i) => String(i._id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Inquiry not found' });
    memoryStore.inquiries[idx].status = String(status || 'Contacted');
    return res.json(memoryStore.inquiries[idx]);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update inquiry', detail: err.message });
  }
});

router.get('/admin/stats', async (_req, res) => {
  try {
    const bookings = isDBConnected()
      ? await Booking.find().lean()
      : memoryStore.bookings;
    const inquiries = isDBConnected()
      ? await Inquiry.find().lean()
      : memoryStore.inquiries;
    const reviews = isDBConnected()
      ? await Review.find().lean()
      : memoryStore.reviews;

    const totalRevenueInr = bookings.reduce((sum, b) => sum + (Number(b.estimatedTotalInr) || 0), 0);
    const activeCars = bookings.filter((b) => (b.currentStage || 1) < 5).length;
    const readyForHandover = bookings.filter((b) => (b.currentStage || 1) >= 5).length;
    const openInquiries = inquiries.filter((i) => i.status === 'Received').length;
    const avgRating =
      reviews.length > 0
        ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
        : 4.5;

    return res.json({
      totalRevenueInr,
      totalBookings: bookings.length,
      activeCars,
      readyForHandover,
      openInquiries,
      totalInquiries: inquiries.length,
      avgRating,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to compute stats', detail: err.message });
  }
});

export default router;

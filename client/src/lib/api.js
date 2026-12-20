import {
  STUDIO_INFO,
  DEMO_SERVICES,
  DEMO_VIDEOS,
  DEMO_REVIEWS,
  DEMO_BOOKINGS,
  DEMO_INQUIRIES,
} from '../data/demoData';

const STORAGE_KEYS = {
  reviews: 'etu_demo_reviews_v1',
  bookings: 'etu_demo_bookings_v1',
  inquiries: 'etu_demo_inquiries_v1',
};

const STAGE_LABELS = {
  1: 'Bay Reserved & Intake Scheduled',
  2: 'Decon & Surface Prep',
  3: 'Booth / Cleanroom Application',
  4: 'IR Curing & Edge Inspection',
  5: 'Quality Audit Complete — Ready for Handover',
};

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return [...fallback];
    }
    return JSON.parse(raw);
  } catch {
    return [...fallback];
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted/private mode
  }
}

export const api = {
  getStudio: async () => {
    await delay(350);
    return STUDIO_INFO;
  },

  getServices: async () => {
    await delay(420);
    return DEMO_SERVICES;
  },

  getVideos: async () => {
    await delay(460);
    return DEMO_VIDEOS;
  },

  getReviews: async () => {
    await delay(480);
    return readStore(STORAGE_KEYS.reviews, DEMO_REVIEWS);
  },

  postReview: async (payload) => {
    await delay(250);
    const reviews = readStore(STORAGE_KEYS.reviews, DEMO_REVIEWS);
    const created = {
      _id: `rev-${Date.now()}`,
      author: String(payload.author || '').trim(),
      location: String(payload.location || 'India').trim(),
      vehicle: String(payload.vehicle || '').trim(),
      serviceTag: String(payload.serviceTag || 'Studio Detailing').trim(),
      rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
      comment: String(payload.comment || '').trim(),
      source: 'Verified Web Client',
      dateLabel: 'Just now',
    };
    const next = [created, ...reviews];
    writeStore(STORAGE_KEYS.reviews, next);
    return created;
  },

  trackBooking: async (code) => {
    await delay(220);
    const clean = String(code || '').trim().toUpperCase();
    const bookings = readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
    const found = bookings.find((b) => b.trackingCode.toUpperCase() === clean);
    if (!found) {
      throw new Error(
        `No active bay found for "${clean}". Try ETU-2026-041, ETU-2026-042, or ETU-2026-043.`
      );
    }
    return found;
  },

  getBookings: async () => {
    await delay(250);
    return readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
  },

  createBooking: async (payload) => {
    await delay(250);
    const bookings = readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
    const randomNum = Math.floor(100 + Math.random() * 899);
    const created = {
      _id: `bk-${Date.now()}`,
      trackingCode: `ETU-2026-${randomNum}`,
      customerName: String(payload.customerName || '').trim(),
      phone: String(payload.phone || '').trim(),
      vehicleModel: String(payload.vehicleModel || '').trim(),
      vehicleClass: payload.vehicleClass || 'Luxury SUV',
      selectedServices: Array.isArray(payload.selectedServices) ? payload.selectedServices : [],
      carePlan: payload.carePlan || 'One-Time Studio Build',
      estimatedTotalInr: Number(payload.estimatedTotalInr) || 0,
      preferredDate: payload.preferredDate || new Date().toISOString().slice(0, 10),
      currentStage: 1,
      stageLabel: STAGE_LABELS[1],
      bayNumber: 'Bay 02 — Sector 61 Intake & Decon',
      notes: String(payload.notes || '').trim(),
    };
    const next = [created, ...bookings];
    writeStore(STORAGE_KEYS.bookings, next);
    return created;
  },

  updateBooking: async (id, payload) => {
    await delay(180);
    const bookings = readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
    let updatedItem = null;
    const next = bookings.map((b) => {
      if (String(b._id) !== String(id)) return b;
      const stage =
        payload.currentStage !== undefined
          ? Math.min(5, Math.max(1, Number(payload.currentStage)))
          : b.currentStage;
      updatedItem = {
        ...b,
        ...payload,
        currentStage: stage,
        stageLabel: STAGE_LABELS[stage] || b.stageLabel,
      };
      return updatedItem;
    });
    if (!updatedItem) throw new Error('Booking not found');
    writeStore(STORAGE_KEYS.bookings, next);
    return updatedItem;
  },

  deleteBooking: async (id) => {
    await delay(180);
    const bookings = readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
    const next = bookings.filter((b) => String(b._id) !== String(id));
    writeStore(STORAGE_KEYS.bookings, next);
    return { ok: true, id };
  },

  getInquiries: async () => {
    await delay(250);
    return readStore(STORAGE_KEYS.inquiries, DEMO_INQUIRIES);
  },

  submitInquiry: async (payload) => {
    await delay(250);
    if (!payload.name || !payload.phone || !payload.vehicle) {
      throw new Error('Name, phone, and vehicle model are required.');
    }
    const inquiries = readStore(STORAGE_KEYS.inquiries, DEMO_INQUIRIES);
    const cleanServices = Array.isArray(payload.selectedServices) ? payload.selectedServices : [];
    const summaryMessage =
      String(payload.message || '').trim() ||
      (cleanServices.length > 0
        ? `Requested callback for: ${cleanServices.join(', ')}`
        : 'Requested studio callback');

    const created = {
      _id: `inq-${Date.now()}`,
      name: String(payload.name).trim(),
      phone: String(payload.phone).trim(),
      email: String(payload.email || '').trim(),
      vehicle: String(payload.vehicle).trim(),
      vehicleClass: String(payload.vehicleClass || '').trim(),
      selectedServices: cleanServices,
      preferredDate: String(payload.preferredDate || '').trim(),
      desk: payload.desk || 'PPF & Custom Paint',
      message: summaryMessage,
      status: 'Received',
      createdAt: new Date().toISOString(),
    };
    writeStore(STORAGE_KEYS.inquiries, [created, ...inquiries]);
    return {
      ok: true,
      inquiry: created,
      message: `Query received! Our ${created.desk} advisor will call you shortly.`,
    };
  },

  updateInquiry: async (id, payload) => {
    await delay(180);
    const inquiries = readStore(STORAGE_KEYS.inquiries, DEMO_INQUIRIES);
    let updatedItem = null;
    const next = inquiries.map((inq) => {
      if (String(inq._id) !== String(id)) return inq;
      updatedItem = { ...inq, status: String(payload.status || 'Contacted') };
      return updatedItem;
    });
    if (!updatedItem) throw new Error('Inquiry not found');
    writeStore(STORAGE_KEYS.inquiries, next);
    return updatedItem;
  },

  getAdminStats: async () => {
    await delay(220);
    const bookings = readStore(STORAGE_KEYS.bookings, DEMO_BOOKINGS);
    const inquiries = readStore(STORAGE_KEYS.inquiries, DEMO_INQUIRIES);
    const reviews = readStore(STORAGE_KEYS.reviews, DEMO_REVIEWS);

    const totalRevenueInr = bookings.reduce((sum, b) => sum + (Number(b.estimatedTotalInr) || 0), 0);
    const activeCars = bookings.filter((b) => (b.currentStage || 1) < 5).length;
    const readyForHandover = bookings.filter((b) => (b.currentStage || 1) >= 5).length;
    const openInquiries = inquiries.filter((i) => i.status === 'Received').length;
    const avgRating =
      reviews.length > 0
        ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
        : 4.5;

    return {
      totalRevenueInr,
      totalBookings: bookings.length,
      activeCars,
      readyForHandover,
      openInquiries,
      totalInquiries: inquiries.length,
      avgRating,
    };
  },
};

export function formatInr(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getStudio: () => request('/studio'),
  getServices: () => request('/services'),
  getVideos: () => request('/videos'),
  getReviews: () => request('/reviews'),
  postReview: (payload) =>
    request('/reviews', { method: 'POST', body: JSON.stringify(payload) }),
  trackBooking: (code) => request(`/bookings/track/${encodeURIComponent(code)}`),
  createBooking: (payload) =>
    request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  submitInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getAdminStats: () => request('/admin/stats'),
  getBookings: () => request('/bookings'),
  updateBooking: (id, payload) =>
    request(`/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteBooking: (id) =>
    request(`/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getInquiries: () => request('/inquiries'),
  updateInquiry: (id, payload) =>
    request(`/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
};

export function formatInr(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

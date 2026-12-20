import { useRef, useState } from 'react';
import {
  Star,
  MessageSquarePlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { api } from '../lib/api';

export default function ReviewsSection({ reviews, onReviewAdded }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [serviceTag, setServiceTag] = useState('Self-Healing TPU PPF');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const scrollToCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : 360;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const step = track.firstElementChild.getBoundingClientRect().width + 20;
    const idx = Math.round(track.scrollLeft / step);
    setActiveIndex(Math.min(reviews.length - 1, Math.max(0, idx)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    try {
      const created = await api.postReview({
        author,
        location: location || 'India',
        vehicle,
        serviceTag,
        rating,
        comment,
      });
      onReviewAdded?.(created);
      setAuthor('');
      setLocation('');
      setVehicle('');
      setComment('');
      setShowForm(false);
      setStatusMsg('Thank you! Your verified review is now live.');
      trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              PAN-INDIA CLIENT REVIEWS · 4.5 / 5 STUDIO RATING
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Trusted by Enthusiasts &amp; Collectors Across India
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToCard(-1)}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-200 transition hover:border-zinc-700 hover:text-zinc-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(1)}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-200 transition hover:border-zinc-700 hover:text-zinc-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-amber-500"
            >
              <MessageSquarePlus className="h-4 w-4 text-amber-400" />
              {showForm ? 'Close' : 'Add Review'}
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {statusMsg}
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6"
            aria-labelledby="review-form-heading"
          >
            <h3 id="review-form-heading" className="font-display text-lg font-bold text-zinc-100">
              Post a Verified Client Review
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="rev-author" className="mb-1 block text-xs font-medium text-zinc-300">
                  Your Name *
                </label>
                <input
                  id="rev-author"
                  name="author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Arjun Khanna"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="rev-location" className="mb-1 block text-xs font-medium text-zinc-300">
                  City &amp; State
                </label>
                <input
                  id="rev-location"
                  name="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Mumbai, Maharashtra"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="rev-vehicle" className="mb-1 block text-xs font-medium text-zinc-300">
                  Vehicle Model *
                </label>
                <input
                  id="rev-vehicle"
                  name="vehicle"
                  type="text"
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. Toyota Fortuner"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="rev-service" className="mb-1 block text-xs font-medium text-zinc-300">
                  Service Taken
                </label>
                <input
                  id="rev-service"
                  name="serviceTag"
                  type="text"
                  value={serviceTag}
                  onChange={(e) => setServiceTag(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="rev-rating" className="mb-1 block text-xs font-medium text-zinc-300">
                  Rating (1€“5)
                </label>
                <select
                  id="rev-rating"
                  name="rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                >
                  <option value={5}>5 ˜… €” Exceptional</option>
                  <option value={4}>4 ˜… €” Great</option>
                  <option value={3}>3 ˜… €” Good</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="rev-comment" className="mb-1 block text-xs font-medium text-zinc-300">
                Your Feedback *
              </label>
              <textarea
                id="rev-comment"
                name="comment"
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about the finish, turnaround, and studio team..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-4 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-[#121212] hover:bg-amber-400"
            >
              {submitting ? 'Submitting...' : 'Publish Review'}
            </button>
          </form>
        )}

        {/* Horizontal Snap Card Carousel */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          role="region"
          aria-label="Client reviews carousel"
        >
          {reviews.map((rev) => (
            <article
              key={rev._id || `${rev.author}-${rev.vehicle}`}
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:w-[48%] lg:w-[32%]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-700'
                          }`}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    <MapPin className="h-3 w-3 text-rose-400" />
                    {rev.location || 'India'}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-zinc-100">{rev.author}</p>
                    <p className="text-zinc-400">{rev.vehicle}</p>
                  </div>
                  <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[10px] text-rose-300">
                    {rev.serviceTag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        {reviews.length > 1 && (
          <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
            {reviews.map((rev, idx) => (
              <span
                key={rev._id || idx}
                className={`h-1.5 rounded-full transition-all ${idx === activeIndex ? 'w-6 bg-amber-400' : 'w-1.5 bg-zinc-700'
                  }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

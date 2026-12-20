import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactStatsSection from './components/ImpactStatsSection';
import WhyEtuSection from './components/WhyEtuSection';
import { RevealOnScroll } from './components/MotionPrimitives';
import StudioConfigurator from './components/StudioConfigurator';
import LiveBayTracker from './components/LiveBayTracker';
import ServicesSection from './components/ServicesSection';
import VideoShowcase from './components/VideoShowcase';
import ReviewsSection from './components/ReviewsSection';
import ContactLocationSection from './components/ContactLocationSection';
import AdminDashboard from './components/AdminDashboard';
import {
  ConfiguratorSkeleton,
  CardsGridSkeleton,
  ContactSkeleton,
} from './components/SectionSkeletons';
import { api } from './lib/api';

export default function App() {
  const [studio, setStudio] = useState(null);
  const [services, setServices] = useState(null);
  const [videos, setVideos] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [activeTrackingCode, setActiveTrackingCode] = useState('');
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/'
  );
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('etu-theme') || 'dark';
    }
    return 'dark';
  });

  const isAdminView = pathname === '/admin';
  const isNotFound = pathname !== '/' && pathname !== '/admin';

  const navigateTo = (targetPath) => {
    const clean = targetPath === '/' ? '/' : targetPath.replace(/\/+$/, '');
    if (window.location.pathname !== clean) {
      window.history.pushState({}, '', clean);
    }
    setPathname(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname.replace(/\/+$/, '') || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('etu-theme', theme);
  }, [theme]);

  useEffect(() => {
    let mounted = true;
    api.getStudio().then((data) => mounted && setStudio(data));
    api.getServices().then((data) => mounted && setServices(data));
    api.getVideos().then((data) => mounted && setVideos(data));
    api.getReviews().then((data) => mounted && setReviews(data));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 transition-colors">
      <Navbar
        isAdminView={isAdminView}
        onToggleAdmin={(next) => navigateTo(next ? '/admin' : '/')}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        {isNotFound ? (
          <section className="mx-auto flex min-h-[70vh] max-w-[90rem] flex-col items-center justify-center px-4 py-20 text-center">
            <span className="rounded-full border border-rose-500/40 bg-rose-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-rose-400">
              404 · PAGE NOT FOUND
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold text-zinc-100 sm:text-5xl">
              This Bay Doesn&apos;t Exist
            </h1>
            <p className="mt-3 max-w-md text-sm text-zinc-400">
              The route <code className="font-mono text-zinc-200">{pathname}</code> could not be
              found. Head back to ETU Motor Works &amp; Studio.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="mt-6 rounded-xl bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
              Return to Home
            </button>
          </section>
        ) : isAdminView ? (
          <AdminDashboard services={services || []} />
        ) : (
          <>
            <Hero studio={studio} />
            <ImpactStatsSection />
            <RevealOnScroll>
              <WhyEtuSection />
            </RevealOnScroll>

            {services === null ? (
              <ConfiguratorSkeleton />
            ) : (
              <RevealOnScroll delay={40}>
                <StudioConfigurator
                  services={services}
                  onBooked={(code) => setActiveTrackingCode(code)}
                />
              </RevealOnScroll>
            )}

            <RevealOnScroll delay={40}>
              <LiveBayTracker activeTrackingCode={activeTrackingCode} />
            </RevealOnScroll>

            {services === null ? (
              <CardsGridSkeleton count={3} label="Loading studio services" />
            ) : (
              <RevealOnScroll delay={40}>
                <ServicesSection services={services} />
              </RevealOnScroll>
            )}

            {videos === null ? (
              <CardsGridSkeleton count={3} label="Loading studio YouTube builds" />
            ) : (
              <RevealOnScroll delay={40}>
                <VideoShowcase videos={videos} />
              </RevealOnScroll>
            )}

            {reviews === null ? (
              <CardsGridSkeleton count={3} label="Loading client reviews" />
            ) : (
              <RevealOnScroll delay={40}>
                <ReviewsSection
                  reviews={reviews}
                  onReviewAdded={(newRev) => setReviews((prev) => [newRev, ...(prev || [])])}
                />
              </RevealOnScroll>
            )}

            {studio === null ? (
              <ContactSkeleton />
            ) : (
              <RevealOnScroll delay={40}>
                <ContactLocationSection studio={studio} />
              </RevealOnScroll>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-10 pb-24 lg:pb-10">
        <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-4 px-3 text-xs text-zinc-400 sm:flex-row sm:px-5 lg:px-6">
          <p>© {new Date().getFullYear()} ETU Motor Works &amp; Studio · Sector 61, Gurugram.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.instagram.com/etu_motor_works/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-rose-400 hover:underline"
            >
              Instagram: @etu_motor_works
            </a>
            <a
              href="https://www.youtube.com/@ETUStudio"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-rose-400 hover:underline"
            >
              YouTube: @ETUStudio
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

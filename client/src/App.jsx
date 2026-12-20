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
import { api } from './lib/api';

export default function App() {
  const [studio, setStudio] = useState(null);
  const [services, setServices] = useState([]);
  const [videos, setVideos] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeTrackingCode, setActiveTrackingCode] = useState('');
  const [isAdminView, setIsAdminView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('etu-theme') || 'dark';
    }
    return 'dark';
  });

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
    async function loadInitial() {
      try {
        const [studioData, servicesData, videosData, reviewsData] = await Promise.all([
          api.getStudio(),
          api.getServices(),
          api.getVideos(),
          api.getReviews(),
        ]);
        if (!mounted) return;
        setStudio(studioData);
        setServices(servicesData);
        setVideos(videosData);
        setReviews(reviewsData);
      } catch (err) {
        console.error('Failed to load studio data:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadInitial();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 transition-colors">
      <Navbar
        isAdminView={isAdminView}
        onToggleAdmin={setIsAdminView}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        {isAdminView ? (
          <AdminDashboard services={services} />
        ) : (
          <>
            <Hero studio={studio} />
            <ImpactStatsSection />

            {loading ? (
              <div className="mx-auto max-w-[90rem] px-4 py-20 text-center text-sm text-zinc-400">
                Loading ETU Studio...
              </div>
            ) : (
              <>
                <RevealOnScroll>
                  <WhyEtuSection />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <StudioConfigurator services={services} />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <LiveBayTracker activeTrackingCode={activeTrackingCode} />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <ServicesSection services={services} />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <VideoShowcase videos={videos} />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <ReviewsSection
                    reviews={reviews}
                    onReviewAdded={(newRev) => setReviews((prev) => [newRev, ...prev])}
                  />
                </RevealOnScroll>
                <RevealOnScroll delay={50}>
                  <ContactLocationSection studio={studio} />
                </RevealOnScroll>
              </>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-10 pb-24 lg:pb-10">
        <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} ETU Motor Works &amp; Studio · Sector 61, Gurugram.</p>
          <p>{studio?.tagline || 'Performance with Perfection'} · Detailing · PPF · Custom Paint</p>
        </div>
      </footer>
    </div>
  );
}

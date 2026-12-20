import { useEffect, useRef, useState } from 'react';
import { Play, Youtube, Instagram, X, ExternalLink } from 'lucide-react';

const VIDEO_CATEGORIES = ['All', 'Restoration', 'PPF & Paint', 'Performance', 'Workshop Vlog'];

export default function VideoShowcase({ videos }) {
  const [filter, setFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const dialogRef = useRef(null);

  const visible =
    filter === 'All' ? videos : videos.filter((v) => v.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeVideo && !dialog.open) {
      dialog.showModal();
    } else if (!activeVideo && dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      setActiveVideo(null);
    }
  };

  return (
    <section id="work" className="border-b border-zinc-800/80 bg-zinc-950/60 py-14 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
              PRIOR WORK · @ETUSTUDIO YOUTUBE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Watch Real Gurugram Studio Builds
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start">
            <a
              href="https://www.youtube.com/@ETUStudio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300 transition hover:border-rose-400 hover:bg-rose-500/20"
            >
              <Youtube className="h-4 w-4 text-rose-400" />
              YouTube · @ETUStudio
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.instagram.com/etu_motor_works/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300 transition hover:border-rose-400 hover:bg-rose-500/20"
            >
              <Instagram className="h-4 w-4 text-rose-400" />
              Instagram · @etu_motor_works
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {VIDEO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${filter === cat
                ? 'border-rose-500 bg-rose-600 text-white'
                : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {visible.map((vid) => (
            <article
              key={vid.videoId}
              className="group w-[84%] shrink-0 snap-start overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition hover:border-rose-500/60 sm:w-auto sm:min-w-0"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative block aspect-video w-full overflow-hidden bg-zinc-950 text-left"
                aria-label={`Play video: ${vid.title}`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${vid.videoId}/mqdefault.jpg`}
                  alt={vid.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur">
                  {vid.category}
                </span>
                <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-600/95 text-white shadow-xl transition group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-white" />
                </span>
              </button>

              <div className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-rose-400">
                  {vid.vehicle}
                </p>
                <h3 className="mt-1 line-clamp-2 font-display text-base font-bold text-zinc-100">
                  {vid.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {vid.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native top-layer <dialog> for accessible YouTube playback */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveVideo(null)}
        onClick={handleBackdropClick}
        className="fixed inset-0 m-auto w-[94vw] max-w-4xl max-h-[88dvh] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-0 text-zinc-100 shadow-2xl"
      >
        {activeVideo && (
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase text-rose-400">
                  {activeVideo.category} · {activeVideo.vehicle}
                </p>
                <h3 className="truncate font-display text-sm font-bold text-zinc-100 sm:text-base">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 hover:text-zinc-100"
                aria-label="Close video player"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                width="100%"
                height="100%"
                style={{ width: '100%', height: '100%', border: 0 }}
                className="absolute inset-0 block h-full w-full border-0"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

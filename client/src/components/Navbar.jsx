import { useState } from 'react';
import { Menu, X, PhoneCall, Gauge, Sparkles, LayoutDashboard, ArrowLeft, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { href: '#why-etu', label: 'Why ETU' },
  { href: '#configurator', label: 'Submit Query' },
  { href: '#tracker', label: 'Track Bay' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Builds' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ isAdminView, onToggleAdmin, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-xl transition-colors">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={() => isAdminView && onToggleAdmin(false)}
            className="flex items-center gap-3"
            aria-label="ETU Motor Works & Studio Home"
          >
            <img
              src="/images/etu-logo.png"
              alt="ETU Motor Works & Studio"
              className="h-11 w-11 rounded-full object-cover ring-1 ring-[#e27839]/40"
            />
          </a>

          {!isAdminView && (
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-zinc-700" />}
            </button>

            <button
              type="button"
              onClick={() => onToggleAdmin(!isAdminView)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700"
            >
              {isAdminView ? (
                <>
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Site
                </>
              ) : (
                <>
                  <LayoutDashboard className="h-3.5 w-3.5 text-rose-500" />
                  Admin
                </>
              )}
            </button>

            {!isAdminView && (
              <a
                href="#configurator"
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Submit Query
              </a>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onToggleAdmin(!isAdminView)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs font-semibold text-zinc-200"
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-rose-500" />
              {isAdminView ? 'Site' : 'Admin'}
            </button>
            {!isAdminView && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200"
                aria-expanded={open}
                aria-label="Toggle navigation menu"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>

        {open && !isAdminView && (
          <nav
            className="border-t border-zinc-800 bg-zinc-950 px-4 py-3 lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {!isAdminView && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-zinc-950/95 px-3 py-2 backdrop-blur-lg lg:hidden">
          <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
            <a
              href="tel:+918800434110"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 text-xs font-semibold text-zinc-100"
            >
              <PhoneCall className="h-3.5 w-3.5 text-rose-500" />
              Call PPF
            </a>
            <a
              href="#tracker"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 text-xs font-semibold text-zinc-100"
            >
              <Gauge className="h-3.5 w-3.5 text-emerald-500" />
              Track Bay
            </a>
            <a
              href="#configurator"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-rose-600 py-2.5 text-xs font-semibold text-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Query
            </a>
          </div>
        </div>
      )}
    </>
  );
}

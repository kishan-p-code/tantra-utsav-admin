import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Check,
  Copy,
  ExternalLink,
  Gamepad2,
  Globe,
  Mic,
  Moon,
  Rocket,
  Search,
  Sun,
  Trophy,
  X,
  type LucideIcon,
} from 'lucide-react';

interface EventItem {
  id: string;
  name: string;
  tag: string;
  url: string;
  site: string;
  icon: LucideIcon;
}

const EVENTS: EventItem[] = [
  {
    id: 'bgmi',
    name: 'BGMI',
    tag: 'Esports tournament',
    url: 'https://tantra-utsav-bgmi.vercel.app/admin.html',
    site: 'https://tantra-utsav-bgmi.vercel.app/',
    icon: Gamepad2,
  },
  {
    id: 'pitchcraft',
    name: 'PITCHCRAFT',
    tag: 'Idea pitch',
    url: 'https://tantra-utsav-idea-pitch.vercel.app/admin.html',
    site: 'https://tantra-utsav-idea-pitch.vercel.app/',
    icon: Mic,
  },
  {
    id: 'treasure-hunt',
    name: 'TREASURE HUNT',
    tag: 'Campus hunt',
    url: 'https://tantra-utsav-treasure-hunt.vercel.app/admin.html',
    site: 'https://tantra-utsav-treasure-hunt.vercel.app/',
    icon: Trophy,
  },
  {
    id: 'techtalk',
    name: 'TECHTALK',
    tag: 'Quiz',
    url: 'https://tantra-utsav-techtock-quiz.vercel.app/admin.html',
    site: 'https://tantra-utsav-techtock-quiz.vercel.app/',
    icon: Brain,
  },
  {
    id: 'webvolution',
    name: 'WEBVOLUTION',
    tag: 'Web design challenge',
    url: 'https://tantra-utsav-webvolution.vercel.app/admin.html',
    site: 'https://tantra-utsav-webvolution.vercel.app/',
    icon: Globe,
  },
  {
    id: 'timeverse-hackathon',
    name: 'TIMEVERSE HACKATHON',
    tag: 'Hackathon',
    url: 'https://timeverse-hackathon.vercel.app/admin.html',
    site: 'https://timeverse-hackathon.vercel.app/',
    icon: Rocket,
  },
];

export function App() {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EVENTS;
    return EVENTS.filter((event) =>
      `${event.name} ${event.tag}`.toLowerCase().includes(q),
    );
  }, [query]);

  const handleCopy = async (event: EventItem) => {
    try {
      await navigator.clipboard.writeText(event.url);
      setCopiedId(event.id);
      setToast(`Copied ${event.name} admin link`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === event.id ? null : prev));
      }, 1500);
    } catch {
      setToast('Copy failed — please copy manually');
    }
  };

  const handleOpenAll = () => {
    EVENTS.forEach((event) => {
      window.open(event.url, '_blank', 'noopener,noreferrer');
    });
    setToast('If tabs were blocked, allow pop-ups for this page');
  };

  return (
    <div
      className={
        dark
          ? 'min-h-screen bg-[#14112a] text-[#f1eefc] transition-colors duration-200'
          : 'min-h-screen bg-[#f3f1fa] text-[#1c1833] transition-colors duration-200'
      }
    >
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className={
                dark
                  ? 'inline-block rounded-full bg-[#2a2550] px-3 py-1 text-xs font-semibold tracking-wide text-[#a49fc4] uppercase'
                  : 'inline-block rounded-full bg-[#ebe7fb] px-3 py-1 text-xs font-semibold tracking-wide text-[#5b3df5] uppercase'
              }
            >
              Event Control Center
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              Tantra Utsav Admin
            </h1>
            <p className={dark ? 'mt-1 text-sm text-[#a49fc4]' : 'mt-1 text-sm text-[#6a6585]'}>
              <span className="font-semibold">{filteredEvents.length}</span>{' '}
              {filteredEvents.length === 1 ? 'event' : 'events'} · open any admin panel in a new tab
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <Search
                className={
                  dark
                    ? 'pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#a49fc4]'
                    : 'pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6a6585]'
                }
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
                className={
                  dark
                    ? 'w-full rounded-xl border border-[#322d58] bg-[#1e1a3a] py-2.5 pr-9 pl-9 text-sm text-[#f1eefc] placeholder-[#a49fc4] focus:border-[#8f7bff] focus:outline-none sm:w-56'
                    : 'w-full rounded-xl border border-[#ddd8ee] bg-white py-2.5 pr-9 pl-9 text-sm text-[#1c1833] placeholder-[#6a6585] focus:border-[#5b3df5] focus:outline-none sm:w-56'
                }
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className={
                    dark
                      ? 'absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[#a49fc4] hover:text-[#f1eefc]'
                      : 'absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[#6a6585] hover:text-[#1c1833]'
                  }
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleOpenAll}
              className={
                dark
                  ? 'inline-flex items-center gap-2 rounded-xl border border-[#322d58] bg-[#1e1a3a] px-4 py-2.5 text-sm font-medium text-[#f1eefc] transition hover:border-[#8f7bff] hover:bg-[#2a2550] cursor-pointer'
                  : 'inline-flex items-center gap-2 rounded-xl border border-[#ddd8ee] bg-white px-4 py-2.5 text-sm font-medium text-[#1c1833] transition hover:border-[#5b3df5] hover:bg-[#ebe7fb]/50 cursor-pointer'
              }
            >
              <ExternalLink className="h-4 w-4" />
              Open all
            </button>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className={
                dark
                  ? 'inline-flex items-center justify-center rounded-xl border border-[#322d58] bg-[#1e1a3a] p-2.5 text-[#f1eefc] transition hover:border-[#8f7bff] cursor-pointer'
                  : 'inline-flex items-center justify-center rounded-xl border border-[#ddd8ee] bg-white p-2.5 text-[#1c1833] transition hover:border-[#5b3df5] cursor-pointer'
              }
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {filteredEvents.length === 0 ? (
          <div
            className={
              dark
                ? 'rounded-2xl border border-dashed border-[#322d58] bg-[#1e1a3a]/60 px-6 py-14 text-center'
                : 'rounded-2xl border border-dashed border-[#ddd8ee] bg-white/70 px-6 py-14 text-center'
            }
          >
            <p className={dark ? 'text-sm text-[#a49fc4]' : 'text-sm text-[#6a6585]'}>
              No events match <span className="font-semibold">"{query}"</span>.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className={
                dark
                  ? 'mt-4 rounded-xl bg-[#8f7bff] px-4 py-2 text-sm font-semibold text-[#14112a] cursor-pointer'
                  : 'mt-4 rounded-xl bg-[#5b3df5] px-4 py-2 text-sm font-semibold text-white cursor-pointer'
              }
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, index) => {
              const Icon = event.icon;
              const isCopied = copiedId === event.id;
              return (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.04 }}
                  className={
                    dark
                      ? 'flex flex-col gap-3 rounded-xl border border-[#322d58] border-l-[6px] border-l-[#8f7bff] bg-[#1e1a3a] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'
                      : 'flex flex-col gap-3 rounded-xl border border-[#ddd8ee] border-l-[6px] border-l-[#5b3df5] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={
                          dark
                            ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2a2550] text-[#8f7bff]'
                            : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ebe7fb] text-[#5b3df5]'
                        }
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div
                          className={
                            dark
                              ? 'text-xs font-medium text-[#a49fc4]'
                              : 'text-xs font-medium text-[#6a6585]'
                          }
                        >
                          {event.tag}
                        </div>
                        <h2 className="text-lg font-bold tracking-tight">{event.name}</h2>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(event)}
                      title="Copy admin URL"
                      aria-label={`Copy ${event.name} admin URL`}
                      className={
                        dark
                          ? 'rounded-lg border border-[#322d58] p-1.5 text-[#a49fc4] transition hover:border-[#8f7bff] hover:text-[#f1eefc] cursor-pointer'
                          : 'rounded-lg border border-[#ddd8ee] p-1.5 text-[#6a6585] transition hover:border-[#5b3df5] hover:text-[#1c1833] cursor-pointer'
                      }
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <p
                    className={
                      dark
                        ? 'truncate text-xs text-[#a49fc4]'
                        : 'truncate text-xs text-[#6a6585]'
                    }
                    title={event.url}
                  >
                    {event.url}
                  </p>

                  <div
                    className={
                      dark
                        ? 'mt-auto flex gap-2 border-t-2 border-dashed border-[#322d58] pt-3.5'
                        : 'mt-auto flex gap-2 border-t-2 border-dashed border-[#ddd8ee] pt-3.5'
                    }
                  >
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        dark
                          ? 'flex-1 rounded-lg bg-[#8f7bff] px-3 py-2 text-center text-sm font-bold text-[#14112a] transition hover:opacity-90'
                          : 'flex-1 rounded-lg bg-[#5b3df5] px-3 py-2 text-center text-sm font-bold text-white transition hover:opacity-90'
                      }
                    >
                      Open admin
                    </a>
                    <a
                      href={event.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        dark
                          ? 'flex-1 rounded-lg border border-[#322d58] bg-[#14112a]/40 px-3 py-2 text-center text-sm font-medium text-[#f1eefc] transition hover:border-[#8f7bff]'
                          : 'flex-1 rounded-lg border border-[#ddd8ee] bg-[#f3f1fa]/60 px-3 py-2 text-center text-sm font-medium text-[#1c1833] transition hover:border-[#5b3df5]'
                      }
                    >
                      Open event
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={
              dark
                ? 'fixed bottom-5 left-1/2 -translate-x-1/2 rounded-xl bg-[#f1eefc] px-4 py-2.5 text-sm font-medium text-[#14112a] shadow-lg'
                : 'fixed bottom-5 left-1/2 -translate-x-1/2 rounded-xl bg-[#1c1833] px-4 py-2.5 text-sm font-medium text-white shadow-lg'
            }
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

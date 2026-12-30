import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ChevronRight,
  ExternalLink,
  Menu,
  Play,
  X,
} from 'lucide-react';

interface TimelineItem {
  period: string;
  title: string;
  description: string;
  imageUrl: string;
  alt: string;
  blendMultiply?: boolean;
}

interface AlbumItem {
  title: string;
  year: string;
  type: string;
  tracks: number;
  accent: string;
  spotifyUrl: string;
  coverUrl: string;
}

interface NewsItem {
  date: string;
  category: string;
  title: string;
  summary: string;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    period: '2006 – 2022',
    title: 'Ballet Years',
    description:
      'Trained in ballet in Japan from age three, winning national and international competitions before continuing her studies at the Dutch National Ballet Academy in Amsterdam.',
    imageUrl: '/images/kazuha-ballet-career.jpg',
    alt: 'Kazuha performing ballet on stage',
  },
  {
    period: '2022',
    title: 'LE SSERAFIM Debut',
    description:
      'Debuted as the fifth member of LE SSERAFIM with FEARLESS in May, quickly gaining attention for her ballet-inspired choreography, calm stage presence, and rapid growth.',
    imageUrl: '/images/kazuha-debut.jpg',
    alt: 'Kazuha LE SSERAFIM FEARLESS debut portrait',
  },
  {
    period: '2023 – 2026',
    title: 'Music & Global Expansion',
    description:
      'Earned songwriting credits across multiple group releases, became a global ambassador for major fashion and sportswear brands, and expanded into variety television and editorial shoots.',
    imageUrl: '/images/kazuha-now.jpeg',
    alt: 'Kazuha Numéro Tokyo editorial portrait',
    blendMultiply: true,
  },
];

const DISCOGRAPHY: AlbumItem[] = [
  {
    title: 'FEARLESS',
    year: '2022',
    type: '1st Mini Album',
    tracks: 5,
    accent: 'from-neutral-900 to-neutral-700',
    spotifyUrl: 'https://open.spotify.com/search/LE%20SSERAFIM%20FEARLESS%20album',
    coverUrl: '/images/albums/fearless.jpeg',
  },
  {
    title: 'ANTIFRAGILE',
    year: '2022',
    type: '2nd Mini Album',
    tracks: 5,
    accent: 'from-stone-800 to-stone-500',
    spotifyUrl: 'https://open.spotify.com/search/LE%20SSERAFIM%20ANTIFRAGILE%20album',
    coverUrl: '/images/albums/antifragile.jpeg',
  },
  {
    title: 'UNFORGIVEN',
    year: '2023',
    type: '1st Studio Album',
    tracks: 13,
    accent: 'from-red-950 to-neutral-900',
    spotifyUrl: 'https://open.spotify.com/search/LE%20SSERAFIM%20UNFORGIVEN%20album',
    coverUrl: '/images/albums/unforgiven.jpeg',
  },
  {
    title: 'EASY',
    year: '2024',
    type: '3rd Mini Album',
    tracks: 5,
    accent: 'from-slate-800 to-slate-500',
    spotifyUrl: 'https://open.spotify.com/search/LE%20SSERAFIM%20EASY%20album',
    coverUrl: '/images/albums/easy.jpeg',
  },
  {
    title: 'CRAZY',
    year: '2024',
    type: '4th Mini Album',
    tracks: 5,
    accent: 'from-indigo-950 to-slate-800',
    spotifyUrl: 'https://open.spotify.com/search/LE%20SSERAFIM%20CRAZY%20album',
    coverUrl: '/images/albums/crazy.jpeg',
  },
];

const GALLERY_ITEMS = [
  {
    src: '/images/kazuha-ballet.jpg',
    alt: 'Kazuha Ballet Editorial',
    label: 'ELLE Korea',
  },
  {
    src: '/images/kazuha-ballet-career.jpg',
    alt: 'Kazuha Ballet Stage Performance',
    label: 'Stage Archive',
  },
  {
    src: '/images/kazuha-debut.jpg',
    alt: 'Kazuha Debut Teaser',
    label: 'FEARLESS Era',
  },
  {
    src: '/images/kazuha-now.jpeg',
    alt: 'Kazuha Numéro Tokyo Shoot',
    label: 'Numéro Tokyo',
    blendMultiply: true,
  },
];

const NEWS_ITEMS: NewsItem[] = [
  {
    date: 'AUG 2024',
    category: 'Music',
    title: 'LE SSERAFIM Releases 4th Mini Album "CRAZY"',
    summary:
      'Kazuha showcases sharper choreography and vocal versatility alongside the group’s title track "CRAZY" and B-sides.',
  },
  {
    date: 'FEB 2024',
    category: 'Music',
    title: '3rd Mini Album "EASY" Marks Billboard Hot 100 Milestone',
    summary:
      'The title track "EASY" became LE SSERAFIM’s first song to enter the Billboard Hot 100, highlighting the group’s global momentum.',
  },
  {
    date: '2023 – 2024',
    category: 'Editorial',
    title: 'Global Fashion & Beauty Campaigns Expand',
    summary:
      'From ELLE Korea ballet editorials to Numéro Tokyo cover features, Kazuha continues to bridge classical elegance with modern streetwear.',
  },
];

const NAV_LINKS = [
  { label: 'Biography', href: '#biography' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Discography', href: '#discography' },
  { label: 'News', href: '#news' },
];

/* Custom Minimalist Monogram Logo */
function ZuhaLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M12.5 13.5H27.5L13 26.5H27.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
      <path
        d="M20 7.5V10.5M20 29.5V32.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Smooth Scroll-Reveal Wrapper */
function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introExiting, setIntroExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIntroExiting(true), 1250);
    const removeTimer = window.setTimeout(() => setShowIntro(false), 1900);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  const skipIntro = () => {
    setIntroExiting(true);
    window.setTimeout(() => setShowIntro(false), 350);
  };

  return (
    <div className="min-h-screen bg-[#EEF2F3] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes heroScale {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(24px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes shimmerLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fade-up {
          animation: fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-hero-scale {
          animation: heroScale 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmerLine 1.4s ease-in-out infinite;
        }
        .delay-150 { animation-delay: 150ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-500 { animation-delay: 500ms; }
      `}</style>

      {/* Intro Splash Screen */}
      {showIntro && (
        <div
          onClick={skipIntro}
          className={`fixed inset-0 z-[100] bg-neutral-950 text-[#EEF2F3] flex flex-col items-center justify-center cursor-pointer transition-all duration-700 ease-out ${
            introExiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center gap-4 animate-fade-up">
            <ZuhaLogo className="w-16 h-16 text-[#EEF2F3]" />
            <p className="font-serif text-2xl tracking-[0.42em] pl-[0.42em]">
              KAZUHA
            </p>
            <div className="w-28 h-px bg-[#EEF2F3]/20 mt-2 overflow-hidden relative">
              <div className="absolute inset-0 bg-[#EEF2F3] animate-shimmer" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#EEF2F3]/50 mt-2">
              Click to enter
            </p>
          </div>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#EEF2F3]/85 backdrop-blur-md border-b border-neutral-900/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 group"
            aria-label="ZUHA Home"
          >
            <ZuhaLogo className="w-8 h-8 text-neutral-950 group-hover:rotate-12 transition-transform duration-500" />
            <span className="font-serif text-lg tracking-[0.22em] font-medium">
              ZUHA
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide text-neutral-700">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative hover:text-neutral-950 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-neutral-950 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-neutral-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden px-6 pb-4 pt-2 flex flex-col gap-3 border-t border-neutral-900/10 bg-[#EEF2F3]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-neutral-700 hover:text-neutral-950 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Full-Viewport Editorial Hero Section */}
      <section
        id="top"
        className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-gradient-to-b from-[#D9E3E7] via-[#EEF2F3] to-[#E5ECEF] flex flex-col justify-between"
      >
        {/* Ambient radial gradient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] rounded-full bg-gradient-to-tr from-[#c7d6dc]/75 via-[#f8fafb]/90 to-[#e3d7d1]/55 blur-3xl"
        />

        {/* Giant background typography */}
        <div
          className={`relative z-0 text-center pt-6 sm:pt-8 md:pt-10 px-4 ${
            !showIntro ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          <p className="font-serif text-base sm:text-xl md:text-2xl tracking-[0.28em] text-neutral-700 uppercase">
            Nakamura
          </p>
          <h1 className="font-serif text-[21vw] sm:text-[18vw] lg:text-[15.5rem] leading-[0.82] tracking-tight bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-600 bg-clip-text text-transparent select-none">
            KAZUHA
          </h1>
        </div>

        {/* Full-bleed center cutout taking over the screen */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end ${
            !showIntro ? 'animate-hero-scale delay-150' : 'opacity-0'
          }`}
        >
          <img
            src="/images/kazuha.png"
            alt="Nakamura Kazuha"
            className="h-[80vh] sm:h-[86vh] md:h-[79vh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_28px_48px_rgba(0,0,0,0.16)] animate-float-slow"
          />
        </div>

        {/* Bottom-anchored overlay text (always on top & readable) */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-10 pb-8 sm:pb-10 pt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div
            className={`max-w-xs ${
              !showIntro ? 'animate-fade-up delay-300' : 'opacity-0'
            }`}
          >
            <p className="text-sm leading-relaxed text-neutral-900">
              Nakamura Kazuha is a Japanese dancer, singer-songwriter, and
              performer under Source Music. She is best known as a member of the
              girl group{' '}
              <span className="font-semibold text-neutral-950">LE SSERAFIM</span>.
            </p>
            <a
              href="#biography"
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-neutral-950 hover:gap-3 transition-all"
            >
              Explore Bio <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          <div
            className={`hidden sm:flex flex-col items-end text-right ${
              !showIntro ? 'animate-fade-up delay-500' : 'opacity-0'
            }`}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-600">
              Born
            </p>
            <p className="text-sm font-medium text-neutral-950">
              August 9, 2003 · Kochi / Osaka
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-neutral-600">
              Debut
            </p>
            <p className="text-sm font-medium text-neutral-950">
              May 2, 2022 · FEARLESS
            </p>
          </div>
        </div>

        {/* Bottom fade gradient blending smoothly into Biography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E5ECEF] via-[#E5ECEF]/75 to-transparent z-[15]"
        />
      </section>

      {/* Biography Section with Matching Gradient */}
      <section
        id="biography"
        className="relative bg-gradient-to-b from-[#E5ECEF] via-[#EEF2F3] to-[#EEF2F3] py-20"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
              <div className="md:col-span-5">
                <div className="overflow-hidden shadow-md bg-neutral-200 group">
                  <img
                    src="/images/kazuha-ballet.jpg"
                    alt="Kazuha Ballet Portrait"
                    className="w-full aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3">
                  01 / Biography
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-neutral-950 mb-5 leading-tight">
                  The Kazuha Nakamura Story
                </h2>
                <div className="space-y-4 text-sm md:text-[15px] leading-relaxed text-neutral-700">
                  <p>
                    Before stepping onto the K-pop stage, Kazuha spent 15 years
                    training as a classical ballerina. Her discipline took her from
                    ballet studios in Japan to the prestigious Dutch National Ballet
                    Academy in Amsterdam.
                  </p>
                  <p>
                    Scouted during her studies abroad, she brought poise, musicality,
                    and athletic precision to LE SSERAFIM—turning her signature leg
                    extensions and calm, expressive performances into defining
                    moments of the group’s identity.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-5 pt-6 border-t border-neutral-900/10 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-500">
                      Full Name
                    </p>
                    <p className="font-medium text-neutral-900 mt-0.5">
                      Nakamura Kazuha
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-500">
                      Height
                    </p>
                    <p className="font-medium text-neutral-900 mt-0.5">170 cm</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-500">
                      Group
                    </p>
                    <p className="font-medium text-neutral-900 mt-0.5">
                      LE SSERAFIM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Career Timeline / Achievements */}
      <section
        id="achievements"
        className="max-w-6xl mx-auto px-6 md:px-10 py-20 border-t border-neutral-900/10"
      >
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3">
              02 / Achievements
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-950">
              Career Timeline
            </h2>
          </div>
        </Reveal>

        <div className="space-y-16 md:space-y-20">
          {TIMELINE_ITEMS.map((item, index) => {
            const isReversed = index % 2 === 1;
            return (
              <Reveal key={item.period} delay={index * 100}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-2' : 'md:order-1 md:text-right'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-2">
                      {item.period}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl text-neutral-950 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-[15px] leading-relaxed text-neutral-700">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <div className="max-w-md mx-auto overflow-hidden group">
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        className={`w-full aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-700 ${
                          item.blendMultiply
                            ? 'mix-blend-multiply'
                            : 'shadow-md bg-neutral-200'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Discography — Clickable Spotify Links with Local Covers */}
      <section
        id="discography"
        className="max-w-6xl mx-auto px-6 md:px-10 py-20 border-t border-neutral-900/10"
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3">
                03 / Music
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-neutral-950">
                Discography
              </h2>
            </div>
            <p className="text-sm text-neutral-600">
              Click any release to listen on Spotify
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {DISCOGRAPHY.map((album, index) => (
            <Reveal key={album.title} delay={index * 80}>
              <a
                href={album.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="block group transition-transform duration-300 hover:-translate-y-2"
                aria-label={`Listen to ${album.title} on Spotify`}
              >
                <div
                  className={`relative aspect-square overflow-hidden shadow-sm group-hover:shadow-xl transition-shadow bg-gradient-to-br ${album.accent}`}
                >
                  <img
                    src={album.coverUrl}
                    alt={`${album.title} album cover`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

                  <div className="relative h-full p-4 flex flex-col justify-between text-white">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                      {album.year}
                    </span>
                    <div className="flex items-end justify-between gap-2">
                      <span className="font-serif text-lg tracking-wide leading-none">
                        {album.title}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#1DB954] group-hover:text-black transition-colors shrink-0">
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    {album.type} · {album.tracks} tracks
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="max-w-6xl mx-auto px-6 md:px-10 py-20 border-t border-neutral-900/10"
      >
        <Reveal>
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3">
              04 / Visuals
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-950">
              Gallery
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((photo, index) => (
            <Reveal key={photo.label} delay={index * 90}>
              <figure className="group">
                <div className="overflow-hidden bg-neutral-200/60">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full aspect-[4/5] object-cover object-top group-hover:scale-105 transition-transform duration-700 ${
                      photo.blendMultiply ? 'mix-blend-multiply' : ''
                    }`}
                  />
                </div>
                <figcaption className="mt-2 text-xs tracking-wide text-neutral-600">
                  {photo.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* News */}
      <section
        id="news"
        className="max-w-6xl mx-auto px-6 md:px-10 py-20 border-t border-neutral-900/10"
      >
        <Reveal>
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 mb-3">
              05 / Updates
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-950">
              Latest News
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_ITEMS.map((news, index) => (
            <Reveal key={news.title} delay={index * 100}>
              <article className="h-full bg-white/70 border border-neutral-900/10 p-6 flex flex-col justify-between hover:bg-white hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 mb-3">
                    {news.date} · {news.category}
                  </p>
                  <h3 className="font-serif text-xl text-neutral-950 leading-snug mb-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {news.summary}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-neutral-900">
                  Read More <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900/10 bg-[#E5EAEB]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start">
            <div className="inline-flex items-center gap-2">
              <ZuhaLogo className="w-6 h-6 text-neutral-900" />
              <p className="font-serif text-lg tracking-[0.18em]">ZUHA</p>
            </div>
            <p className="text-xs text-neutral-600 mt-1">
              Fanmade tribute page for Nakamura Kazuha (LE SSERAFIM).
            </p>
          </div>

          <div className="flex items-center gap-5 text-neutral-700">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/zuhazana/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-neutral-950 transition-colors"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://x.com/le_sserafim"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="hover:text-neutral-950 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@LESSERAFIM_official"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="hover:text-neutral-950 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 12 0 12 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            <a
              href="#top"
              className="text-xs uppercase tracking-wider inline-flex items-center gap-1 hover:text-neutral-950 transition-colors ml-2"
            >
              Top <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
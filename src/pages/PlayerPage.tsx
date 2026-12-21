import React, { useState } from 'react';
import { ActivePage, CONTACT, PanelViewItem } from '../types';
import panelViewsData from '../panelViews.json';
import {
  homeScreenHtml,
  guideScreenHtml,
  playScreenHtml,
  matchScreenHtml,
  phoneScreenHtml
} from '../simulatedScreens';
import {
  Tv,
  Smartphone,
  Laptop,
  Shield,
  Zap,
  Sliders,
  Radio,
  Clock,
  Film,
  CheckCircle2,
  ArrowRight,
  Send,
  MessageSquare,
  Users,
  Check,
  Play,
  Layers,
  Sparkles
} from 'lucide-react';

interface PlayerPageProps {
  onNavigate: (page: ActivePage, anchor?: string) => void;
}

export const PlayerPage: React.FC<PlayerPageProps> = ({ onNavigate }) => {
  // Panel Viewer Active Tab
  const [activePanelIdx, setActivePanelIdx] = useState<number>(0);
  const panelViews: PanelViewItem[] = panelViewsData;
  const currentView = panelViews[activePanelIdx] || panelViews[0];

  // Hero Showcase Active Tab
  const [heroView, setHeroView] = useState<'player' | 'panel'>('player');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: 'What is CBR TV?',
      a: 'CBR TV is a white-label IPTV player for Android TV, Fire TV, Android phones and tablets, Windows, Mac and Linux, together with a web control panel that lets you manage every installed device remotely. It includes no channels or subscriptions.'
    },
    {
      q: 'Does the IPTV player support Xtream Codes and M3U playlists?',
      a: 'Yes. CBR TV plays Xtream Codes logins (server, username, password) and M3U playlist URLs, with live TV, movies, series, a TV guide (EPG), favourites and recording.'
    },
    {
      q: 'Which devices does the IPTV player run on?',
      a: 'Android TV and Google TV boxes, Amazon Fire TV and Fire Stick, Android phones and tablets, Windows, macOS, Linux and a web player.'
    },
    {
      q: 'Can I manage my IPTV app remotely?',
      a: 'Yes. The CBR TV control panel shows every device, lets you assign playlists, set expiry dates, change app settings, reorder or hide categories, add EPG sources and send messages or commands to one device, a group or everyone.'
    },
    {
      q: 'Can I try the IPTV player and control panel before buying?',
      a: 'Yes. Ask for a demo app and a demo panel login to see both working together before you decide.'
    },
    {
      q: 'Is there an IPTV playlist and EPG editor?',
      a: 'Yes. The CBR TV Editor edits M3U and Xtream playlists, EPG, logos and TMDB info, and includes an AI assistant, Smart AED for PPV events and a live stream checker.'
    }
  ];

  return (
    <div className="player-page text-[var(--text)]">
      {/* ============================================================ */}
      {/* HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section id="top" className="hero relative pt-8 pb-16 lg:pt-14 lg:pb-20 overflow-hidden">
        <div className="wrap max-w-[1200px] mx-auto px-5 relative z-10">
          <div className="hero-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Headline & Value Prop */}
            <div className="lg:col-span-6 space-y-6">
              <div className="pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--bg2)] text-xs text-[var(--muted)]">
                <span className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                <span>Custom IPTV player <b>&amp; web control panel</b></span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-['Outfit'] leading-[1.08]">
                Your own IPTV player.{' '}
                <em>Managed from one dashboard.</em>
              </h1>

              <p className="lead text-lg text-[var(--muted)] leading-relaxed max-w-xl">
                A branded player for Android TV, Fire TV, phone, Windows, Mac &amp; Linux.
                Add Xtream logins and M3U playlists, control every device remotely, and deliver a clean, fast experience your viewers love.
              </p>

              <div className="cta flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('contact', '#demo')}
                  className="btn gold px-6 py-3.5 text-sm font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Try the demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('player', '#panel')}
                  className="btn ghost px-6 py-3.5 text-sm font-medium rounded-xl flex items-center gap-2 cursor-pointer"
                >
                  <span>See control panel</span>
                </button>
              </div>

              <div className="stats flex flex-wrap gap-8 pt-4 border-t border-[var(--line)]">
                <div>
                  <b>39</b>
                  <span>remote settings</span>
                </div>
                <div>
                  <b>6+</b>
                  <span>platforms</span>
                </div>
                <div>
                  <b>100%</b>
                  <span>self-hosted</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Stacked Showcase (No Overlap, Fully Visible) */}
            <div className="lg:col-span-6 space-y-6 max-w-[560px] mx-auto w-full">
              {/* 16:9 TV Frame with Home UI Simulation */}
              <div className="rounded-[16px] bg-black border-[7px] border-[#1d2129] shadow-2xl overflow-hidden aspect-[16/9] relative">
                <div
                  className="ui w-full h-full"
                  dangerouslySetInnerHTML={{ __html: homeScreenHtml }}
                />
              </div>

              {/* Control Panel Dashboard Shot */}
              <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl overflow-hidden shadow-2xl">
                <div className="bar2 flex items-center justify-between px-3.5 py-2.5 bg-[var(--bg2)] border-b border-[var(--line)] text-xs text-[var(--muted)]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="ml-2 font-mono text-[11px] text-[var(--text)]">panel.cbrtv.io / dashboard</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-500 px-2 py-0.5 rounded border border-amber-500/25">
                    Live Dashboard
                  </span>
                </div>
                <img
                  src="images/hero_shot.webp"
                  alt="CBR TV control panel dashboard"
                  className="w-full h-auto block"
                  width={2040}
                  height={1260}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: WHO IS IT FOR (#who)                                */}
      {/* ============================================================ */}
      <section id="who" className="py-20 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Who it is for
            </span>
            <h2 className="text-3xl font-bold font-['Outfit']">
              You want an IPTV app that is truly yours
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Skip generic apps where your brand gets lost. Give your viewers an app that looks like you built it from scratch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 who">
            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Service providers</h3>
              <p className="text-sm text-[var(--muted)]">
                Branded app for Fire TV and Android TV boxes. Change settings, replace playlists, block non-payers and help users without ever visiting them.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Tv className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Resellers &amp; communities</h3>
              <p className="text-sm text-[var(--muted)]">
                Hand every customer an app ready to play. Add their playlist in the panel and their box configures itself on first start.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Film className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Hotels, bars &amp; venues</h3>
              <p className="text-sm text-[var(--muted)]">
                Run TV in every room or on every screen from one desk. Lock down menus with a PIN and update all screens in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: THE SUITE (#suite)                                  */}
      {/* ============================================================ */}
      <section id="suite" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Complete Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              The ultimate IPTV suite – smart from the playlist to the screen
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Three products engineered to work together as one cohesive ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="ic mb-4">
                  <Tv className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-['Outfit'] mb-2">01. The Player</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  A custom-branded player for Android TV, Fire TV, phone and computer. Fast ExoPlayer playback, EPG guide, Match Center, and favorites.
                </p>
              </div>
              <button
                onClick={() => onNavigate('player', '#player')}
                className="btn ghost sm text-xs font-semibold cursor-pointer w-max"
              >
                Explore player features
              </button>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <div className="ic mb-4">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-['Outfit'] mb-2">02. Web Control Panel</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  Your central command deck. Manage every registered device, assign Xtream playlists, set expiry dates, and broadcast updates remotely.
                </p>
              </div>
              <button
                onClick={() => onNavigate('player', '#panel')}
                className="btn ghost sm text-xs font-semibold cursor-pointer w-max"
              >
                Inspect control panel
              </button>
            </div>

            <div className="feat bg-[var(--card)] border border-amber-500/40 rounded-2xl p-7 flex flex-col justify-between shadow-md">
              <div>
                <div className="ic mb-4 text-amber-500">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-['Outfit'] mb-2">03. The IPTV Editor</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  Clean playlists, auto-map EPG guides, discover live PPV sporting events with Smart AED, and probe stream health in real time.
                </p>
              </div>
              <button
                onClick={() => onNavigate('editor')}
                className="btn gold sm text-xs font-semibold cursor-pointer w-max"
              >
                Open Editor Suite
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: PLAYER FEATURES (#player)                           */}
      {/* ============================================================ */}
      <section id="player" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Player features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Everything viewers expect from a premium IPTV app
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Tested on thousands of Android TV boxes and Fire Sticks. Fast channel zapping, clear audio, and zero learning curve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Xtream Codes &amp; M3U</h3>
              <p className="text-sm text-[var(--muted)]">
                Connect using server URL, username and password or plain M3U links. Supports live TV, movies, series and catch-up.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Modern TV Guide (EPG)</h3>
              <p className="text-sm text-[var(--muted)]">
                Full-screen electronic program guide with timeline, channel logos, program pictures, descriptions, and automatic time-shift.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Match Center</h3>
              <p className="text-sm text-[var(--muted)]">
                Live sporting scores right on the home screen. Viewers can see live football scores and click straight to the broadcast.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Film className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Movies &amp; Series with TMDB</h3>
              <p className="text-sm text-[var(--muted)]">
                Rich movie cover art, cast lists, IMDb ratings, episode descriptions, and resume playback across sessions.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Recording &amp; Catch-Up</h3>
              <p className="text-sm text-[var(--muted)]">
                Record live TV streams directly to local storage or USB. One-click catch-up lets viewers re-watch past programs.
              </p>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <div className="ic mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-['Outfit'] mb-2">Parental PIN &amp; Controls</h3>
              <p className="text-sm text-[var(--muted)]">
                Lock adult or premium categories with a secure 4-digit PIN. Set global defaults or override per individual device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: PLAYER SCREENS GALLERY (#screens)                   */}
      {/* ============================================================ */}
      <section id="screens" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Player screens
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              A clean, dark, TV-first interface
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Big focus frames for the remote, gold accent you can recolour per customer, and fast navigation between Live TV, Movies, Series, Guide and Favourites.
            </p>
          </div>

          <div className="gallery reveal grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="frame">
                <div
                  className="ui w-full h-full"
                  dangerouslySetInnerHTML={{ __html: homeScreenHtml }}
                />
              </div>
              <p className="cap">
                Home – continue watching, banner message, categories
              </p>
            </div>

            <div className="stack">
              <div>
                <div className="frame">
                  <div
                    className="ui w-full h-full"
                    dangerouslySetInnerHTML={{ __html: guideScreenHtml }}
                  />
                </div>
                <p className="cap">TV Guide (EPG)</p>
              </div>
            </div>

            <div>
              <div className="frame">
                <div
                  className="ui play w-full h-full"
                  dangerouslySetInnerHTML={{ __html: playScreenHtml }}
                />
              </div>
              <p className="cap">
                Player – subtitles, audio, picture shape, sleep timer, record
              </p>
            </div>

            <div className="stack">
              <div>
                <div className="frame">
                  <div
                    className="ui w-full h-full"
                    dangerouslySetInnerHTML={{ __html: matchScreenHtml }}
                  />
                </div>
                <p className="cap">Match Center – live sports score ticker</p>
              </div>
            </div>

            <div className="lg:col-span-2 pt-6" style={{ gridColumn: '1 / -1' }}>
              <div className="phone w-[240px] rounded-[30px] border-[8px] border-[#1d2129] bg-black aspect-[9/19] overflow-hidden shadow-2xl mx-auto">
                <div
                  className="ui w-full h-full"
                  dangerouslySetInnerHTML={{ __html: phoneScreenHtml }}
                />
              </div>
              <p className="cap mt-3 text-center">The same app on a phone or tablet</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: SUPPORTED DEVICES (#devices)                        */}
      {/* ============================================================ */}
      <section id="devices" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Devices
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              One player for the TV, the phone and the computer
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Consistent look, smooth remote control navigation, and optimized touch gestures.
            </p>
          </div>

          <div className="dev grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-[var(--gold)]">
                <Tv className="w-6 h-6" />
              </div>
              <b className="block text-base font-bold font-['Outfit'] text-[var(--text)]">
                Android TV &amp; Google TV
              </b>
              <span className="text-xs text-[var(--muted)] block">
                Nvidia Shield, Chromecast 4K, Sony, TCL, Philips
              </span>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-[var(--gold)]">
                <Radio className="w-6 h-6" />
              </div>
              <b className="block text-base font-bold font-['Outfit'] text-[var(--text)]">
                Amazon Fire TV
              </b>
              <span className="text-xs text-[var(--muted)] block">
                Firestick 4K, 4K Max, Fire TV Cube, Smart TVs
              </span>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-[var(--gold)]">
                <Smartphone className="w-6 h-6" />
              </div>
              <b className="block text-base font-bold font-['Outfit'] text-[var(--text)]">
                Mobile &amp; Tablets
              </b>
              <span className="text-xs text-[var(--muted)] block">
                Android Phones, Samsung Galaxy Tabs, Foldables
              </span>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-[var(--gold)]">
                <Laptop className="w-6 h-6" />
              </div>
              <b className="block text-base font-bold font-['Outfit'] text-[var(--text)]">
                Desktop &amp; Web
              </b>
              <span className="text-xs text-[var(--muted)] block">
                Windows 10/11, macOS, Linux, Web Browsers
              </span>
            </div>
          </div>

          <div className="specs grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-bold font-['Outfit'] mb-4 text-[var(--text)]">
                Player Engine &amp; Media Codecs
              </h3>
              <ul className="tick space-y-2 text-sm text-[var(--muted)]">
                <li><b>ExoPlayer &amp; VLC:</b> Hardware acceleration with instant channel switching</li>
                <li><b>Streaming Protocols:</b> HLS (.m3u8), MPEG-TS (.ts), DASH (.mpd), RTMP</li>
                <li><b>Video Codecs:</b> H.264 (AVC), H.265 (HEVC), AV1, VP9</li>
                <li><b>Audio:</b> AAC, AC3, Dolby Digital Plus (E-AC3), multi-track audio</li>
              </ul>
            </div>

            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-bold font-['Outfit'] mb-4 text-[var(--text)]">
                Control Panel Requirements
              </h3>
              <ul className="tick space-y-2 text-sm text-[var(--muted)]">
                <li><b>Hosted Option:</b> 100% cloud managed by CBR TV. Instant activation</li>
                <li><b>Self-Hosted Option:</b> Docker container or Node.js on Ubuntu / Debian VPS</li>
                <li><b>Security:</b> Signed HttpOnly session cookies, brute-force protection</li>
                <li><b>Zero Cloud Lock-in:</b> Full database backup and export anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: CONTROL PANEL EXPLORER (#panel)                     */}
      {/* ============================================================ */}
      <section id="panel" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Control panel
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Run every device from one dashboard
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Click through the tabs below to view real control panel screens.
            </p>
          </div>

          <div className="viewer grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 12 Tabs */}
            <div className="vtabs lg:col-span-4 space-y-1 overflow-x-auto pb-2 lg:pb-0 flex lg:flex-col">
              {panelViews.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActivePanelIdx(i)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer shrink-0 lg:shrink flex flex-col gap-0.5 ${
                    activePanelIdx === i
                      ? 'bg-[var(--card)] border-[var(--gold)] shadow-md text-[var(--text)]'
                      : 'border-transparent text-[var(--muted)] hover:bg-[var(--card)]/60 hover:text-[var(--text)]'
                  }`}
                >
                  <b className="font-semibold text-sm font-['Outfit'] text-[var(--text)]">
                    {v.title}
                  </b>
                  <span className="text-xs text-[var(--muted)] line-clamp-1">
                    {v.subtitle}
                  </span>
                </button>
              ))}
            </div>

            {/* Screenshot Display Card */}
            <div className="vshot lg:col-span-8 bg-[var(--card)] border border-[var(--line)] rounded-2xl overflow-hidden shadow-2xl">
              <div className="bar2 flex items-center justify-between px-4 py-3 border-b border-[var(--line)] bg-[var(--bg2)] text-xs text-[var(--muted)]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 px-3 py-1 rounded bg-[var(--bg)] text-[11px] font-mono text-[var(--muted)] border border-[var(--line)]">
                    panel.cbrtv.io / {currentView.id}
                  </span>
                </div>
                <span className="font-medium text-xs hidden sm:inline">
                  {activePanelIdx + 1} of {panelViews.length}
                </span>
              </div>

              <div className="p-3 bg-slate-950/60 overflow-hidden">
                <img
                  src={currentView.image.startsWith('/') ? currentView.image.slice(1) : currentView.image}
                  alt={`${currentView.title} screen of the control panel`}
                  className="w-full h-auto rounded-lg shadow-inner border border-white/5 object-cover"
                />
              </div>

              <div className="vtext p-6 sm:p-8 space-y-4 border-t border-[var(--line)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold font-['Outfit'] text-[var(--text)]">
                    {currentView.title}
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    {currentView.subtitle}
                  </span>
                </div>

                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {currentView.desc}
                </p>

                {currentView.ticks && currentView.ticks.length > 0 && (
                  <ul className="tick grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {currentView.ticks.map((tick, tIdx) => (
                      <li key={tIdx} className="text-xs sm:text-sm text-[var(--text)]">
                        <span>{tick}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: DEMO & PLANS (#plans)                               */}
      {/* ============================================================ */}
      <section id="plans" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Pricing &amp; Licences
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Try it first, then pick how you want to run it
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Ask for a demo app and demo panel login. When you are ready, choose hosted or self-hosted.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 plans">
            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="tag">Cloud Managed</span>
                <h3 className="text-2xl font-bold font-['Outfit'] text-[var(--text)] mb-2">Hosted Panel</h3>
                <p className="text-sm text-[var(--muted)]">
                  We host and manage the panel on fast cloud servers. Automatic SSL, updates, and daily backups included.
                </p>
                <ul className="tick pt-4">
                  <li>Instant setup on our cloud</li>
                  <li>No Linux knowledge required</li>
                  <li>Automatic updates and daily backups</li>
                  <li>Custom domain with SSL</li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('contact', '#hosted')}
                className="btn ghost w-full justify-center text-sm font-semibold cursor-pointer"
              >
                Request hosted demo
              </button>
            </div>

            <div className="feat hl bg-[var(--card)] border-2 border-[var(--gold)] rounded-2xl p-7 flex flex-col justify-between space-y-6 relative shadow-xl">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--gold)] text-[#1a1200] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                Most Popular
              </div>
              <div>
                <span className="tag">Full Customization</span>
                <h3 className="text-2xl font-bold font-['Outfit'] text-[var(--text)] mb-2">Custom White-Label</h3>
                <p className="text-sm text-[var(--muted)]">
                  Your app name, your logo, your package name and your launcher icons. Completely branded to your service.
                </p>
                <ul className="tick pt-4">
                  <li>Dedicated APK build with your branding</li>
                  <li>Custom Downloader shortcode</li>
                  <li>Firestick &amp; Android TV optimized</li>
                  <li>Connects directly to your control panel</li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('contact', '#demo')}
                className="btn gold w-full justify-center text-sm font-semibold cursor-pointer shadow-md"
              >
                Request white-label demo
              </button>
            </div>

            <div className="feat bg-[var(--card)] border border-[var(--line)] rounded-2xl p-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="tag">One-Time / Ownership</span>
                <h3 className="text-2xl font-bold font-['Outfit'] text-[var(--text)] mb-2">Self-Hosted License</h3>
                <p className="text-sm text-[var(--muted)]">
                  Deploy the complete panel on your own Ubuntu VPS or dedicated server. Full data sovereignty with zero monthly fees.
                </p>
                <ul className="tick pt-4">
                  <li>Runs on your own VPS or server</li>
                  <li>No device limits or recurring platform fees</li>
                  <li>Docker container &amp; setup script</li>
                  <li>Direct database access</li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('contact', '#self')}
                className="btn ghost w-full justify-center text-sm font-semibold cursor-pointer"
              >
                Request self-hosted quote
              </button>
            </div>
          </div>

          <div className="trybar mt-12">
            <div>
              <h3 className="text-lg font-bold font-['Outfit'] text-[var(--text)]">Try it first</h3>
              <p className="text-sm text-[var(--muted)]">
                Ask for a demo app (APK) and demo panel credentials to test with your own streams before deciding.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact', '#demo')}
              className="btn gold sm cursor-pointer"
            >
              Get demo access
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: HOW IT WORKS (#how)                                 */}
      {/* ============================================================ */}
      <section id="how" className="py-20 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Deployment
            </span>
            <h2 className="text-3xl font-bold font-['Outfit']">
              From install to full control in four steps
            </h2>
          </div>

          <div className="steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold font-['Outfit'] mb-2 text-[var(--text)]">Install the app</h3>
              <p className="text-sm text-[var(--muted)]">
                Download the APK on your Fire TV, Android TV, phone or computer. The app shows a short registration code.
              </p>
            </div>

            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold font-['Outfit'] mb-2 text-[var(--text)]">Add device to panel</h3>
              <p className="text-sm text-[var(--muted)]">
                Enter the device code in the control panel, give it a customer name, and assign it to a group.
              </p>
            </div>

            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold font-['Outfit'] mb-2 text-[var(--text)]">Assign playlist</h3>
              <p className="text-sm text-[var(--muted)]">
                Pick an Xtream login or M3U link from your panel library. The app configures itself immediately.
              </p>
            </div>

            <div className="box bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6">
              <h3 className="text-lg font-semibold font-['Outfit'] mb-2 text-[var(--text)]">Manage remotely</h3>
              <p className="text-sm text-[var(--muted)]">
                Update expiry dates, change channel ordering, and broadcast messages from anywhere in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: FAQ (#faq)                                          */}
      {/* ============================================================ */}
      <section id="faq" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[860px] mx-auto px-5">
          <div className="center text-center mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Questions, answered
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                open={openFaq === idx}
                onClick={(e) => {
                  e.preventDefault();
                  toggleFaq(idx);
                }}
              >
                <summary className="font-semibold text-base font-['Outfit'] text-[var(--text)]">
                  <span>{faq.q}</span>
                </summary>
                <p className="text-sm text-[var(--muted)] leading-relaxed pt-2">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: FINAL CTA (#contact)                                */}
      {/* ============================================================ */}
      <section id="contact" className="py-20 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1000px] mx-auto px-5">
          <div className="final">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit']">
              Ready to run your own IPTV player and control panel?
            </h2>
            <p className="lead mt-3 mx-auto max-w-xl text-[var(--muted)]">
              Send us a message to get a demo APK and a demo panel login. We typically respond in minutes.
            </p>

            <div className="cta flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => onNavigate('contact', '#demo')}
                className="btn gold cursor-pointer"
              >
                <span>Request a demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ghost"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ghost"
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

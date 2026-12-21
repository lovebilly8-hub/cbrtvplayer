import React, { useState } from 'react';
import { ActivePage, CONTACT, EditorPaneItem } from '../types';
import editorPanesData from '../editorPanes.json';
import {
  Sparkles,
  Zap,
  Sliders,
  Radio,
  Clock,
  Film,
  CheckCircle2,
  ArrowRight,
  Send,
  MessageSquare,
  Activity,
  Layers,
  Database,
  Search,
  Check,
  ShieldCheck,
  Server,
  FileSpreadsheet
} from 'lucide-react';

interface EditorPageProps {
  onNavigate: (page: ActivePage, anchor?: string) => void;
}

export const EditorPage: React.FC<EditorPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const panes: EditorPaneItem[] = editorPanesData;
  const currentPane = panes[activeTab] || panes[0];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const editorFaqs = [
    {
      q: 'What is the CBR TV Editor?',
      a: 'The CBR TV Editor is a comprehensive web application for IPTV providers and power users to organize, clean, filter, and enrich M3U and Xtream playlist streams. It operates entirely in your browser or self-hosted server without ever modifying or endangering your original provider upstream.'
    },
    {
      q: 'How does Smart AED (Automatic Event Detection) work?',
      a: 'Smart AED scans upcoming Pay-Per-View and live broadcast events for major leagues (Premier League, UEFA Champions League, UFC, Boxing, NFL, NBA, Formula 1). It creates dedicated temporary event channels with team logos and countdowns, routes the best live stream, and automatically removes them when the game ends.'
    },
    {
      q: 'What does the Stream Health Checker monitor?',
      a: 'The Stream Checker automatically tests streams for HTTP response status (200 OK vs 404/503), video codec (H.264/HEVC), audio codec, actual bitrate, and packet loss. You get a clear visual report and can disable or replace dead feeds before subscribers notice.'
    },
    {
      q: 'Can the AI Assistant rename channels and fetch logos automatically?',
      a: 'Yes. The integrated AI engine analyzes channel names, strips unwanted spam tags (e.g., "[4K] VIP 1080p | RAW"), categorizes them by language and genre, and matches official high-definition transparent PNG station logos from a curated library of over 30,000 channels.'
    },
    {
      q: 'Does it work with Xtream Codes and M3U playlists?',
      a: 'Yes, seamlessly. You can import M3U / M3U8 URLs, raw files, or connect directly via Xtream Codes credentials (server, username, password). You can export clean output links for your viewers or control panel.'
    }
  ];

  return (
    <div className="editor-page text-[var(--text)]">
      {/* ============================================================ */}
      {/* HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section id="top" className="hero relative pt-8 pb-16 lg:pt-14 lg:pb-20 overflow-hidden">
        <div className="wrap max-w-[1200px] mx-auto px-5 relative z-10">
          <div className="hero-grid grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--bg2)] text-xs text-[var(--muted)]">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Playlist, EPG &amp; AI suite <b>for IPTV providers</b></span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-['Outfit'] leading-[1.08]">
                Clean playlists.{' '}
                <em>Happy viewers.</em>
              </h1>

              <p className="lead text-lg text-[var(--muted)] leading-relaxed max-w-xl">
                Edit M3U and Xtream playlists with ease. Map TV guide channels automatically, discover live pay-per-view events with Smart AED, and probe stream health in real time.
              </p>

              <div className="cta flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('contact', '#editor')}
                  className="btn gold px-6 py-3.5 text-sm font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Request an editor demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#aed"
                  className="btn ghost px-6 py-3.5 text-sm font-medium rounded-xl flex items-center gap-2 cursor-pointer"
                >
                  <span>Smart AED for sports</span>
                </a>
              </div>

              <div className="stats flex flex-wrap gap-8 pt-4 border-t border-[var(--line)]">
                <div>
                  <b>100k+</b>
                  <span>channels handled</span>
                </div>
                <div>
                  <b>30k+</b>
                  <span>station logos</span>
                </div>
                <div>
                  <b>Smart AED</b>
                  <span>PPV automation</span>
                </div>
              </div>
            </div>

            {/* Hero Channel Editor Screenshot */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-2.5 shadow-2xl overflow-hidden">
                <img
                  src="images/editor_feature_1_cbr_tv_editor_channel_editor.webp"
                  alt="CBR TV Editor channel editor"
                  className="w-full h-auto rounded-xl block object-cover"
                  width={1600}
                  height={1000}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: 7 WORKSPACES (FROM PROVIDER TO PLAYLIST)            */}
      {/* ============================================================ */}
      <section id="workspaces" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Workspaces
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              From provider list to perfect playlist
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Seven dedicated tools for every part of your stream setup. Everything updates in real time.
            </p>
          </div>

          {/* Interactive Workspace Tab Bar */}
          <div className="etabs flex items-center justify-center gap-1.5 flex-wrap mb-10 bg-[var(--card)] p-1.5 rounded-2xl border border-[var(--line)] max-w-4xl mx-auto shadow-sm">
            {panes.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === idx
                    ? 'bg-[var(--gold)] text-[#1a1200] shadow-md font-bold'
                    : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--bg)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Active Workspace Showcase Card */}
          <div className="bg-[var(--card)] border border-[var(--line)] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[var(--line)] bg-slate-950 shadow-lg">
              <div className="bar2 flex items-center justify-between px-4 py-2.5 bg-[var(--bg2)] border-b border-[var(--line)] text-xs text-[var(--muted)]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 font-mono text-[11px]">
                    editor.cbrtv.io / {currentPane.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                  </span>
                </div>
              </div>
              <img
                src={currentPane.image.startsWith('/') ? currentPane.image.slice(1) : currentPane.image}
                alt={currentPane.title}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  {currentPane.label} Workspace
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-[var(--text)]">
                  {currentPane.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {currentPane.desc}
                </p>
              </div>

              <ul className="tick space-y-2.5 text-sm text-[var(--text)] border-t border-[var(--line)] pt-4">
                {currentPane.ticks.map((t, idx) => (
                  <li key={idx} className="text-xs sm:text-sm">
                    {t}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onNavigate('contact', '#editor')}
                className="btn gold sm text-xs font-semibold cursor-pointer w-max"
              >
                Request trial of this tool
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: AI ASSISTANT (#ai)                                  */}
      {/* ============================================================ */}
      <section id="ai" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              AI Assistant
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Tell it what you want. It sets up the playlist.
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              An intelligent assistant built right into the editor. It renames messy streams, fixes language codes, and applies approved rules automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-2">
              <div className="text-xs font-semibold text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                Chat with the AI Assistant
              </div>
              <img
                src="images/editor_feature_2_ai_assistant_chat.webp"
                alt="AI assistant chat"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-2">
              <div className="text-xs font-semibold text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                Review and approve proposed changes
              </div>
              <img
                src="images/editor_feature_3_ai_proposals_approved.webp"
                alt="AI proposals approved"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-2">
              <div className="text-xs font-semibold text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                Custom rules per playlist
              </div>
              <img
                src="images/editor_feature_4_rules_per_playlist.webp"
                alt="Rules per playlist"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-2">
              <div className="text-xs font-semibold text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                Secure AI API connection
              </div>
              <img
                src="images/editor_feature_5_ai_connection.webp"
                alt="AI connection"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: SMART AED (#aed)                                    */}
      {/* ============================================================ */}
      <section id="aed" className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
                Smart AED
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] leading-tight">
                PPV &amp; event channels get a guide by themselves
              </h2>

              <p className="text-base text-[var(--muted)] leading-relaxed">
                No more looking up fight cards or kick-off times on weekend afternoons. Smart AED monitors upcoming sports events and creates temporary event channels with team crests and start times automatically.
              </p>

              <ul className="tick space-y-2.5 text-sm text-[var(--text)]">
                <li><b>Automatic discovery</b> – Premier League, Champions League, UFC, Boxing, F1, NFL</li>
                <li><b>Crests and posters</b> – team logos and competition branding included</li>
                <li><b>Smart routing</b> – switches to backup stream if primary link drops</li>
                <li><b>Auto clean-up</b> – event channels disappear automatically when the game ends</li>
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact', '#editor')}
                  className="btn gold cursor-pointer"
                >
                  <span>Request Smart AED access</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[var(--line)] bg-[var(--card)] shadow-2xl p-3">
              <div className="text-xs font-semibold px-2 py-1 text-[var(--muted)] flex items-center justify-between border-b border-[var(--line)] mb-2">
                <span>Smart AED Live Schedule</span>
                <span className="text-emerald-400">Automatic Sync</span>
              </div>
              <img
                src="images/editor_feature_6_smart_aed_event_guide.webp"
                alt="Smart AED event guide"
                className="w-full h-auto rounded-xl shadow-inner border border-white/5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: STREAM CHECKER (#checker)                           */}
      {/* ============================================================ */}
      <section id="checker" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Stream Checker
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Know which channels really play. Remove the dead ones in one click.
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Probes streams in parallel for HTTP status, bitrate, resolution, and codecs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                <span className="font-semibold text-[var(--text)]">Stream Checker Setup</span>
                <span className="text-amber-500 font-mono">Parallel Probes</span>
              </div>
              <img
                src="images/editor_feature_7_stream_checker_setup.webp"
                alt="Stream checker setup"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                <span className="font-semibold text-[var(--text)]">Stream Health Results</span>
                <span className="text-emerald-400 font-mono">Instant Audit</span>
              </div>
              <img
                src="images/editor_feature_8_stream_checker_results.webp"
                alt="Stream checker results"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: AUTOMATIC TOOLS                                     */}
      {/* ============================================================ */}
      <section className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Automation
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Automatic tools, with every change under your control
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Run automated searches across your entire playlist, inspect the proposed matches, and apply only what looks good.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_16_automatic_epg_search.webp"
                alt="Automatic EPG search"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Automatic EPG search
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Matches station codes and channel call letters across country guides.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_17_automatic_logo_search.webp"
                alt="Automatic logo search"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Automatic logo search
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Connects 30,000+ vector logos with transparent backgrounds.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_18_automatic_name_optimizer.webp"
                alt="Automatic name optimizer"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Name optimizer
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Strips junk prefixes, quality brackets, and duplicate tags.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_19_automatic_tmdb_info.webp"
                alt="Automatic TMDB info"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Automatic TMDB info
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Pulls movie covers, descriptions, cast, and IMDb ratings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: CUSTOMER MANAGEMENT & PROXIES                       */}
      {/* ============================================================ */}
      <section id="customers" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[var(--line)] bg-[var(--card)] shadow-2xl p-3">
              <img
                src="images/editor_feature_22_customer_management.webp"
                alt="Customer management"
                className="w-full h-auto rounded-xl border border-white/5"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
                Customer delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
                Deliver perfect playlists to every customer
              </h2>
              <p className="text-base text-[var(--muted)] leading-relaxed">
                Create custom playlist outputs for each customer or reseller. Filter out categories they didn't pay for, cap simultaneous connections, and set custom EPG priorities.
              </p>
              <ul className="tick space-y-2 text-sm text-[var(--text)]">
                <li><b>Tailored channel sets</b> – hide sports or adult categories per user</li>
                <li><b>Proxy protection</b> – protect your main upstream servers with rotating proxies</li>
                <li><b>Live connection monitor</b> – see who is streaming what in real time</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: COMPLETE OPERATIONS WORKFLOW                        */}
      {/* ============================================================ */}
      <section className="py-24 border-t border-[var(--line)] bg-[var(--bg2)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              One editor for the whole workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_23_stream_monitor.webp"
                alt="Stream monitor"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Stream monitor
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Real-time active connection tracking and bitrate charts.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_24_playlist_manager.webp"
                alt="Playlist manager"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Playlist manager
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Manage multiple provider feeds and combine them into one master list.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_25_proxy_servers.webp"
                alt="Proxy servers"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Proxy servers
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Route stream requests through high-speed proxies to bypass ISP blocks.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-4 shadow-md space-y-2">
              <img
                src="images/editor_feature_26_editor_settings.webp"
                alt="Editor settings"
                className="w-full h-auto rounded-xl border border-white/5"
              />
              <h3 className="font-bold text-sm font-['Outfit'] text-[var(--text)] pt-1">
                Editor settings
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Fine-tune cron schedules, TMDB API keys, and automated exports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: COMPARISON TABLE (#editors)                         */}
      {/* ============================================================ */}
      <section id="editors" className="py-24 border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="wrap max-w-[1200px] mx-auto px-5">
          <div className="center text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit']">
              Built for huge playlists
            </h2>
            <p className="lead text-base text-[var(--muted)]">
              Why providers choose CBR TV Editor over generic m3u tools.
            </p>
          </div>

          <div className="tw overflow-x-auto border border-[var(--line)] rounded-2xl bg-[var(--card)] shadow-lg">
            <table className="table w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--bg2)] text-xs text-[var(--muted)] uppercase font-semibold">
                  <th className="p-4 sm:p-5">Feature</th>
                  <th className="p-4 sm:p-5 text-amber-500 font-bold font-['Outfit'] text-sm">CBR TV Editor</th>
                  <th className="p-4 sm:p-5">Generic Online Editors</th>
                  <th className="p-4 sm:p-5">Manual Notepad / Excel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)] text-xs sm:text-sm">
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-[var(--text)]">Smart AED (PPV Events)</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">Automatic Detection &amp; Teardown</td>
                  <td className="p-4 sm:p-5 text-slate-400">Not Available</td>
                  <td className="p-4 sm:p-5 text-slate-400">Hours of manual typing</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-[var(--text)]">Live Stream Health Checker</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">50+ Parallel Probers + Bitrate</td>
                  <td className="p-4 sm:p-5 text-slate-400">Slow single-thread check</td>
                  <td className="p-4 sm:p-5 text-slate-400">Impossible</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-[var(--text)]">AI Name &amp; Category Cleaner</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">Integrated Generative AI</td>
                  <td className="p-4 sm:p-5 text-slate-400">Basic search &amp; replace</td>
                  <td className="p-4 sm:p-5 text-slate-400">Manual regex</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-[var(--text)]">TV Guide (EPG) Multi-Source</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">Smart station call-sign matching</td>
                  <td className="p-4 sm:p-5 text-slate-400">Strict channel-id match only</td>
                  <td className="p-4 sm:p-5 text-slate-400">Manual XMLTV tagging</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-[var(--text)]">TMDB Movie &amp; Series Posters</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">Automatic 4K Posters &amp; Cast</td>
                  <td className="p-4 sm:p-5 text-slate-400">Limited / Paid add-on</td>
                  <td className="p-4 sm:p-5 text-slate-400">Manual image copy</td>
                </tr>
              </tbody>
            </table>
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
            {editorFaqs.map((faq, idx) => (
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
              Ready to take your streaming to the next level?
            </h2>
            <p className="lead mt-3 mx-auto max-w-xl text-[var(--muted)]">
              Request an interactive trial of the CBR TV Editor and test it with your own M3U playlists.
            </p>

            <div className="cta flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => onNavigate('contact', '#editor')}
                className="btn gold cursor-pointer"
              >
                <span>Request editor demo</span>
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

import React from 'react';
import { ActivePage, CONTACT } from '../types';
import { MessageSquare, Send, Phone, Disc as DiscordIcon, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: ActivePage, anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg2)] text-[var(--muted)] text-[14px] pt-16 pb-12 transition-colors">
      <div className="wrap max-w-[1240px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[var(--line)]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/cbrtv_logo.png"
                alt="CBR TV Logo"
                className="w-8 h-8 rounded-lg object-cover border border-white/10"
              />
              <span className="font-bold text-xl text-[var(--text)] font-['Outfit']">
                CBR <span className="text-[var(--gold)]">TV</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Custom IPTV Player and centralized remote web control panel for Android TV, Fire TV, phones, tablets, and desktop systems. White-label software solutions for modern operators.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] hover:border-[var(--gold)] text-xs text-[var(--text)] transition-colors hover:text-[var(--gold)]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] hover:border-[var(--gold)] text-xs text-[var(--text)] transition-colors hover:text-[var(--gold)]"
              >
                <span>Telegram</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={CONTACT.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] hover:border-[var(--gold)] text-xs text-[var(--text)] transition-colors hover:text-[var(--gold)]"
              >
                <span>Discord</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] hover:border-[var(--gold)] text-xs text-[var(--text)] transition-colors hover:text-[var(--gold)]"
              >
                <span>{CONTACT.phone}</span>
              </a>
            </div>
          </div>

          {/* Player & Panel */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-[var(--text)] font-['Outfit'] uppercase tracking-wider">
              IPTV Player
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('player', '#top')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('player', '#features')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Features &amp; Codecs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('player', '#panel')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Web Control Panel
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('player', '#devices')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Supported Devices
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('player', '#pricing')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Pricing &amp; Editions
                </button>
              </li>
            </ul>
          </div>

          {/* CBR TV Editor */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-[var(--text)] font-['Outfit'] uppercase tracking-wider">
              Editor Suite
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('editor')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Playlist &amp; EPG Editor
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('editor', '#aed')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Smart AED (PPV Events)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('editor', '#checker')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Stream Health Checker
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('editor', '#ai')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  AI Assistant &amp; TMDB
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('editor', '#editors')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Comparison vs Generic
                </button>
              </li>
            </ul>
          </div>

          {/* Demos & Contact */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-[var(--text)] font-['Outfit'] uppercase tracking-wider">
              Get Started
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('contact', '#demo')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Request APK Demo
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact', '#hosted')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Hosted Panel Setup
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact', '#self')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Self-Hosted License
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('player', '#faq')}
                  className="hover:text-[var(--text)] text-left transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p className="max-w-2xl leading-relaxed">
            <strong className="text-[var(--text)] font-medium">Important Notice: </strong>
            CBR TV develops and supplies application software, web management dashboards, and playlist editing utilities only. CBR TV does not supply, host, broadcast, or resell any media streams, television channels, audio feeds, or IPTV subscriptions. Users are solely responsible for providing their own lawful content credentials.
          </p>
          <p className="whitespace-nowrap shrink-0">
            &copy; {new Date().getFullYear()} CBR TV. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

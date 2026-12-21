import React, { useState, useEffect } from 'react';
import { CONTACT } from '../types';
import {
  MessageSquare,
  Send,
  Phone,
  Disc as DiscordIcon,
  Copy,
  Check,
  CheckCircle2,
  Tv,
  Radio,
  Smartphone,
  Laptop,
  Monitor,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Clock
} from 'lucide-react';

interface ContactPageProps {
  initialTopic?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialTopic = 'demo' }) => {
  const TOPICS: Record<string, { label: string; text: string }> = {
    demo: {
      label: 'Demo App (APK & Login)',
      text: 'Hello CBR TV, I would like a demo app (APK) and a demo panel login to try before buying.'
    },
    hosted: {
      label: 'Hosted Control Panel',
      text: 'Hello CBR TV, I am interested in the hosted control panel with my own custom app. Please send details and pricing.'
    },
    self: {
      label: 'Self-Hosted License',
      text: 'Hello CBR TV, I am interested in self-hosting the control panel on my own server. Please send details and pricing.'
    },
    editor: {
      label: 'CBR TV Editor Suite',
      text: 'Hello CBR TV, I would like a demo of the CBR TV Editor (playlist, EPG, Smart AED and AI tools). Please send details.'
    },
    general: {
      label: 'General Enquiry',
      text: 'Hello CBR TV, I would like to know more about the IPTV player, control panel and editor suite.'
    }
  };

  const DEVICES = [
    { id: 'android-tv', label: 'Android TV / Google TV' },
    { id: 'fire-tv', label: 'Firestick / Fire TV' },
    { id: 'android-mobile', label: 'Android Phone / Tablet' },
    { id: 'windows', label: 'Windows PC' },
    { id: 'macos-linux', label: 'macOS / Linux' }
  ];

  const [selectedTopic, setSelectedTopic] = useState<string>(
    TOPICS[initialTopic] ? initialTopic : 'demo'
  );
  const [name, setName] = useState<string>('');
  const [selectedDevs, setSelectedDevs] = useState<Set<string>>(
    new Set(['android-tv', 'fire-tv'])
  );
  const [message, setMessage] = useState<string>('');
  const [manuallyEdited, setManuallyEdited] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-build message when not manually edited
  useEffect(() => {
    if (!manuallyEdited) {
      let t = TOPICS[selectedTopic]?.text || TOPICS.demo.text;
      if (name.trim()) {
        t += `\n\nMy name: ${name.trim()}`;
      }
      if (selectedDevs.size > 0) {
        const devNames = [...selectedDevs]
          .map((id) => DEVICES.find((d) => d.id === id)?.label || id)
          .join(', ');
        t += `\nTarget devices: ${devNames}`;
      }
      setMessage(t);
    }
  }, [selectedTopic, name, selectedDevs, manuallyEdited]);

  const toggleDevice = (devId: string) => {
    setSelectedDevs((prev) => {
      const next = new Set(prev);
      if (next.has(devId)) {
        next.delete(devId);
      } else {
        next.add(devId);
      }
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(message);
      showToast('Message copied to clipboard!');
      return true;
    } catch (err) {
      // Fallback
      showToast('Select text to copy manually');
      return false;
    }
  };

  const handleOpenWhatsApp = () => {
    const waUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenTelegram = async () => {
    await copyToClipboard();
    showToast('Message copied! Paste it into the Telegram chat.');
    setTimeout(() => {
      window.open(CONTACT.telegram, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  const handleOpenDiscord = async () => {
    await copyToClipboard();
    showToast('Message copied! Paste it in the Discord server.');
    setTimeout(() => {
      window.open(CONTACT.discord, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <div className="contact-page text-[var(--text)] py-12 lg:py-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--gold)] text-[#1a1200] font-bold text-sm px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 stroke-[3]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="wrap max-w-[1180px] mx-auto px-5">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="eyebrow text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
            Instant Demo &amp; Quote Request
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Try CBR TV on your devices
          </h1>
          <p className="lead text-base text-[var(--muted)]">
            Configure your message below and send it directly via WhatsApp, Telegram, or Discord. We typically respond in under 15 minutes.
          </p>
        </div>

        {/* Direct Channels Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--card)] border border-[var(--line)] hover:border-emerald-500/50 rounded-2xl p-5 flex items-center gap-3.5 transition-all shadow-sm hover:-translate-y-1 group"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <b className="block text-sm font-bold font-['Outfit'] text-[var(--text)]">WhatsApp</b>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Fastest response</span>
              </span>
            </div>
          </a>

          <a
            href={CONTACT.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--card)] border border-[var(--line)] hover:border-sky-500/50 rounded-2xl p-5 flex items-center gap-3.5 transition-all shadow-sm hover:-translate-y-1 group"
          >
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:bg-sky-500/20">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <b className="block text-sm font-bold font-['Outfit'] text-[var(--text)]">Telegram</b>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Direct chat</span>
              </span>
            </div>
          </a>

          <a
            href={CONTACT.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--card)] border border-[var(--line)] hover:border-indigo-500/50 rounded-2xl p-5 flex items-center gap-3.5 transition-all shadow-sm hover:-translate-y-1 group"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20">
              <DiscordIcon className="w-5 h-5" />
            </div>
            <div>
              <b className="block text-sm font-bold font-['Outfit'] text-[var(--text)]">Discord Server</b>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span>Community &amp; support</span>
              </span>
            </div>
          </a>

          <a
            href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
            className="bg-[var(--card)] border border-[var(--line)] hover:border-amber-500/50 rounded-2xl p-5 flex items-center gap-3.5 transition-all shadow-sm hover:-translate-y-1 group"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500/20">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <b className="block text-sm font-bold font-['Outfit'] text-[var(--text)]">Direct Line</b>
              <span className="text-xs text-[var(--muted)]">{CONTACT.phone}</span>
            </div>
          </a>
        </div>

        {/* Interactive Form & Live Message Builder */}
        <div id="form" className="bg-[var(--card)] border border-[var(--line)] rounded-3xl p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-6 space-y-6">
            {/* Topic Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                1. Select your topic:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(TOPICS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSelectedTopic(key);
                      setManuallyEdited(false);
                    }}
                    className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedTopic === key
                        ? 'border-[var(--gold)] bg-amber-500/10 text-[var(--gold)]'
                        : 'border-[var(--line)] bg-[var(--bg2)] text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Devices */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                2. Which devices do you want to test?
              </label>
              <div className="flex flex-wrap gap-2">
                {DEVICES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      toggleDevice(d.id);
                      setManuallyEdited(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedDevs.has(d.id)
                        ? 'border-[var(--gold)] bg-[var(--gold)] text-[#1a1200] font-bold shadow-sm'
                        : 'border-[var(--line)] bg-[var(--bg2)] text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {selectedDevs.has(d.id) && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Customer Name */}
            <div className="space-y-2">
              <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                3. Your Name or Brand (Optional):
              </label>
              <input
                id="name-input"
                type="text"
                placeholder="e.g. Alex or Apex Media"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setManuallyEdited(false);
                }}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg2)] border border-[var(--line)] text-sm text-[var(--text)] focus:border-[var(--gold)] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Right Column: Generated Message & Action Buttons */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2 flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <label htmlFor="message-textarea" className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Live Generated Message:
                </label>
                {manuallyEdited && (
                  <span className="text-[11px] text-amber-500 font-medium">Custom edited</span>
                )}
              </div>
              <textarea
                id="message-textarea"
                rows={6}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setManuallyEdited(true);
                }}
                className="w-full flex-1 min-h-[140px] p-4 rounded-xl bg-[var(--bg2)] border border-[var(--line)] text-sm text-[var(--text)] focus:border-[var(--gold)] focus:outline-none transition-colors resize-y font-sans leading-relaxed"
              />
            </div>

            {/* Action Buttons to Send / Copy */}
            <div className="space-y-3 pt-2">
              {/* Primary WhatsApp Direct Button */}
              <button
                type="button"
                onClick={handleOpenWhatsApp}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="py-2.5 px-3 rounded-xl border border-[var(--line)] bg-[var(--bg2)] hover:border-[var(--gold)] text-xs font-semibold text-[var(--text)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenTelegram}
                  className="py-2.5 px-3 rounded-xl border border-[var(--line)] bg-[var(--bg2)] hover:border-sky-500 text-xs font-semibold text-[var(--text)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-sky-400" />
                  <span>Telegram</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenDiscord}
                  className="py-2.5 px-3 rounded-xl border border-[var(--line)] bg-[var(--bg2)] hover:border-indigo-500 text-xs font-semibold text-[var(--text)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <DiscordIcon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Discord</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Assurance Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto sm:mx-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base font-['Outfit'] text-[var(--text)]">
              No Commitments
            </h4>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Test the app on your own Firestick or Android TV box with no credit card required.
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto sm:mx-0">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base font-['Outfit'] text-[var(--text)]">
              Fast Response
            </h4>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Our engineering team is active on WhatsApp, Telegram, and Discord for rapid turnarounds.
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto sm:mx-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base font-['Outfit'] text-[var(--text)]">
              Custom Branding
            </h4>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Ask how we can tailor the colors, logos, and package names to match your IPTV brand.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

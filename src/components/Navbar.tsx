import React, { useState } from 'react';
import { ActivePage } from '../types';
import { Sun, Moon, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, anchor?: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: ActivePage, anchor?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, anchor);
  };

  return (
    <nav className="top sticky top-0 z-50 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--line)] transition-colors duration-200">
      <div className="wrap max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Zone */}
        <button
          onClick={() => handleNavClick('player', '#top')}
          className="brand flex items-center gap-2.5 cursor-pointer group text-left shrink-0"
          title="CBR TV Home"
        >
          <img
            src="/images/cbrtv_logo.png"
            alt="CBR TV Logo"
            className="w-8 h-8 rounded-lg object-cover border border-white/10"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className="font-bold text-xl tracking-tight text-[var(--text)] font-['Outfit'] whitespace-nowrap">
            CBR <span className="text-[var(--gold)]">TV</span>
          </span>
        </button>

        {/* Desktop Navigation Links (Visible on XL screens: 1280px and up so no item clips) */}
        <div className="hidden xl:flex items-center gap-1.5 2xl:gap-3 text-[13px] 2xl:text-[14px] font-medium text-[var(--muted)]">
          <button
            onClick={() => handleNavClick('player', '#suite')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            The suite
          </button>

          <button
            onClick={() => handleNavClick('player', '#player')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            Player
          </button>

          <button
            onClick={() => handleNavClick('player', '#screens')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            Screens
          </button>

          <button
            onClick={() => handleNavClick('player', '#devices')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            Devices
          </button>

          <button
            onClick={() => handleNavClick('player', '#panel')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            Control panel
          </button>

          <button
            onClick={() => handleNavClick('player', '#plans')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            Demo &amp; plans
          </button>

          <button
            onClick={() => handleNavClick('editor', '#top')}
            className={`cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 rounded-lg ${
              activePage === 'editor' ? 'text-[var(--gold)] font-semibold' : ''
            }`}
          >
            Editor
          </button>

          <button
            onClick={() => handleNavClick('editor', '#ai')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 rounded-lg flex items-center gap-1 group"
          >
            <span>AI</span>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-500 px-1.5 py-0.2 rounded border border-amber-500/25 group-hover:bg-amber-500/25">
              Assistant
            </span>
          </button>

          <button
            onClick={() => handleNavClick('player', '#how')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            How it works
          </button>

          <button
            onClick={() => handleNavClick('player', '#faq')}
            className="cursor-pointer transition-colors hover:text-[var(--text)] whitespace-nowrap py-1 px-1.5 hover:bg-[var(--card)]/50 rounded-lg"
          >
            FAQ
          </button>
        </div>

        {/* Action Zone: Theme Toggle & Primary Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--gold)] flex items-center justify-center transition-colors cursor-pointer"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('contact', '#demo')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-[#1a1200] bg-[var(--gold)] hover:bg-[var(--gold2)] rounded-xl transition-all shadow-sm hover:shadow-amber-500/20 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>Try the demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger button (Visible below 1280px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-9 h-9 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] flex items-center justify-center cursor-pointer"
            aria-label="Open mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Visible on screens below 1280px) */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-[var(--line)] bg-[var(--bg2)] px-5 py-5 space-y-3 shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-1 text-sm font-medium">
            <button
              onClick={() => handleNavClick('player', '#suite')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              The suite
            </button>
            <button
              onClick={() => handleNavClick('player', '#player')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              Player
            </button>
            <button
              onClick={() => handleNavClick('player', '#screens')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              Screens
            </button>
            <button
              onClick={() => handleNavClick('player', '#devices')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              Devices
            </button>
            <button
              onClick={() => handleNavClick('player', '#panel')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              Control panel
            </button>
            <button
              onClick={() => handleNavClick('player', '#plans')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              Demo &amp; plans
            </button>
            <button
              onClick={() => handleNavClick('editor', '#top')}
              className={`text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] flex items-center justify-between cursor-pointer ${
                activePage === 'editor' ? 'text-[var(--gold)] font-bold bg-[var(--card)]' : 'text-[var(--text)]'
              }`}
            >
              <span>Editor</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded">
                Smart AED
              </span>
            </button>
            <button
              onClick={() => handleNavClick('editor', '#ai')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] flex items-center justify-between cursor-pointer text-[var(--text)]"
            >
              <span>AI Assistant</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                AI
              </span>
            </button>
            <button
              onClick={() => handleNavClick('player', '#how')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              How it works
            </button>
            <button
              onClick={() => handleNavClick('player', '#faq')}
              className="text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] text-[var(--text)] cursor-pointer"
            >
              FAQ
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-left py-2 px-3 rounded-lg hover:bg-[var(--card)] cursor-pointer ${
                activePage === 'contact' ? 'text-[var(--gold)] font-bold bg-[var(--card)]' : 'text-[var(--text)]'
              }`}
            >
              Contact &amp; Custom Quote
            </button>
          </div>

          <div className="pt-2 border-t border-[var(--line)]">
            <button
              onClick={() => handleNavClick('contact', '#demo')}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#1a1200] bg-[var(--gold)] hover:bg-[var(--gold2)] rounded-xl transition-all cursor-pointer shadow-md"
            >
              <span>Try the demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

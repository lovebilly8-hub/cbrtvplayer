import React, { useState, useEffect } from 'react';
import { ActivePage } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PlayerPage } from './pages/PlayerPage';
import { EditorPage } from './pages/EditorPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const getInitialPage = (): ActivePage => {
    try {
      const search = new URLSearchParams(window.location.search);
      const pageParam = search.get('page');
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      if (pageParam === 'editor' || hash.includes('#editor') || path.includes('editor')) return 'editor';
      if (pageParam === 'contact' || hash.includes('#contact') || path.includes('contact')) return 'contact';
    } catch (_) {}
    return 'player';
  };

  const getInitialTopic = (): string => {
    try {
      const search = new URLSearchParams(window.location.search);
      const topic = search.get('topic');
      if (topic && ['demo', 'hosted', 'self', 'editor', 'general'].includes(topic)) return topic;
      const hash = window.location.hash.replace('#', '');
      if (['demo', 'hosted', 'self', 'editor', 'general'].includes(hash)) return hash;
    } catch (_) {}
    return 'demo';
  };

  const [activePage, setActivePage] = useState<ActivePage>(getInitialPage);
  const [contactTopic, setContactTopic] = useState<string>(getInitialTopic);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('cbrtv_theme') as 'dark' | 'light' | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } else {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        const initial = prefersLight ? 'light' : 'dark';
        setTheme(initial);
        document.documentElement.dataset.theme = initial;
        if (initial === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    } catch (_) {
      document.documentElement.dataset.theme = 'dark';
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('cbrtv_theme', next);
    } catch (_) {}
  };

  const handleNavigate = (page: ActivePage, anchor?: string) => {
    const isPageChange = page !== activePage;
    setActivePage(page);

    if (page === 'contact' && anchor) {
      const cleanTopic = anchor.replace('#', '');
      if (['demo', 'hosted', 'self', 'editor', 'general'].includes(cleanTopic)) {
        setContactTopic(cleanTopic);
      }
    }

    try {
      const newUrl =
        page === 'player'
          ? (anchor || '/')
          : page === 'editor'
          ? `/editor.html${anchor || ''}`
          : `/contact.html${anchor || ''}`;
      window.history.replaceState({ page, anchor }, '', newUrl);
    } catch (_) {}

    if (anchor && anchor !== '#top') {
      const scrollTarget = () => {
        const el = document.querySelector(anchor);
        if (el) {
          const navHeight = 70;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = Math.max(0, elementPosition - navHeight);

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          return true;
        }
        return false;
      };

      if (!isPageChange) {
        scrollTarget();
      } else {
        // Multi-attempt scroll after page switch to guarantee layout is ready
        setTimeout(scrollTarget, 60);
        setTimeout(scrollTarget, 180);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-200 selection:bg-amber-500 selection:text-black">
      {/* Primary Sticky Top Bar with Working Menu & Mobile Drawer */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activePage === 'player' && <PlayerPage onNavigate={handleNavigate} />}
        {activePage === 'editor' && <EditorPage onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactPage initialTopic={contactTopic} />}
      </main>

      {/* Shared Site Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

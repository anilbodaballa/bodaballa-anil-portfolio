import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';
import { GithubIcon } from './TechIcons';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-white/[0.14] bg-[#0B1120]/75 shadow-[0_14px_40px_rgba(2,6,23,0.7),0_0_24px_rgba(59,130,246,0.1)]'
              : 'border-white/[0.12] bg-white/[0.04] shadow-[0_8px_30px_rgba(2,6,23,0.45)]'
          } hover:border-cyan-400/25 hover:shadow-[0_14px_40px_rgba(2,6,23,0.7),0_0_28px_rgba(34,211,238,0.12)]`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-violet-500/30 text-sm font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-300 group-hover:scale-105">
              BA
            </span>
            <div className="hidden sm:block">
              <span className="font-display block whitespace-nowrap text-sm font-semibold tracking-tight text-[#F8FAFC]">
                {PROFILE.name}
              </span>
              <span className="hidden whitespace-nowrap text-[11px] text-slate-400 lg:block">
                Full-Stack • Cloud & DevOps
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pills */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className={`relative whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 shadow-[0_0_16px_rgba(34,211,238,0.16),inset_0_1px_0_rgba(255,255,255,0.15)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.1] hover:text-white sm:inline-flex"
            >
              <GithubIcon className="h-3.5 w-3.5 text-cyan-300" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="glass-btn-primary hidden items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold text-white md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>Hire Me</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.12] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Premium Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <div
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#050816]/70 backdrop-blur-md"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute top-3 right-3 bottom-3 flex w-[min(86vw,340px)] flex-col justify-between rounded-3xl border border-white/[0.14] bg-[#0B1120]/90 p-6 shadow-[0_24px_60px_rgba(2,6,23,0.85)] backdrop-blur-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/35 to-cyan-400/25 text-sm font-bold text-white">
                      BA
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-slate-400">Navigation</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-slate-300 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.a
                        key={item.id}
                        href={`#${item.id}`}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * idx }}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(item.id);
                        }}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
                          isActive
                            ? 'border-cyan-400/35 bg-gradient-to-r from-blue-500/20 to-cyan-400/15 text-white shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                            : 'border-white/[0.06] bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.07] hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-btn-secondary flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-white"
                >
                  <GithubIcon className="h-4 w-4 text-cyan-300" />
                  <span>Explore GitHub</span>
                </a>
                <p className="text-center text-xs text-slate-400">
                  {PROFILE.email}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

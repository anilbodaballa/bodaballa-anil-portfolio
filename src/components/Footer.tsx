import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './TechIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050816]/60 py-10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-violet-500/30 text-xs font-bold text-white">
            BA
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-white">{PROFILE.name}</p>
            <p className="text-xs text-slate-400">
              © {CURRENT_YEAR} • Engineered with React, Tailwind CSS &amp; Framer Motion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 transition hover:border-cyan-400/45 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 transition hover:border-cyan-400/45 hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 transition hover:border-cyan-400/45 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

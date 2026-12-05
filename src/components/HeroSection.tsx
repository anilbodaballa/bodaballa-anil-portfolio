import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Cloud,
  Code2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './TechIcons';
import { HERO_FLOATING_BADGES, PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: GithubIcon },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: LinkedinIcon },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
    { label: 'Phone', href: `tel:${PROFILE.phone}`, icon: Phone },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Typography & Glass Intro Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="glass-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-slate-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          {/* Large Professional Name Typography */}
          <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="relative inline-block">
              <span className="relative z-10">{PROFILE.name}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-gradient-to-r from-blue-500/35 via-cyan-400/30 to-violet-500/35 blur-sm"
              />
            </span>
          </h1>

          {/* Animated Gradient Text Designation */}
          <div className="mt-4 flex min-h-[2.5rem] items-center">
            <motion.p
              key={roleIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display animate-gradient-text text-xl font-semibold tracking-tight sm:text-2xl lg:text-[1.75rem]"
            >
              {PROFILE.roles[roleIndex]}
            </motion.p>
          </div>

          {/* Glassmorphism Introduction Card */}
          <div className="glass-panel glass-border-glow mt-6 w-full rounded-3xl p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.tagline}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-cyan-300">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Full-Stack</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-200">
                  React, Node, SQL &amp; APIs
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-blue-300">
                  <Cloud className="h-3.5 w-3.5" />
                  <span>Cloud &amp; DevOps</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-200">
                  AWS ECS, Docker &amp; CI/CD
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-violet-300">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Problem Solving</span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-200">
                  150+ Consecutive DSA Days
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              <span>{PROFILE.location}</span>
              <span className="text-white/20">•</span>
              <span>B.Tech CSE @ LPU</span>
            </div>
          </div>

          {/* Glass-Style CTA Buttons & Social Icons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="glass-btn-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="glass-btn-secondary inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-slate-100"
            >
              <span>Let&apos;s Connect</span>
            </button>

            {/* Translucent Circular Social Containers */}
            <div className="flex items-center gap-2.5 sm:ml-2">
              {socials.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith('http');
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.06] text-slate-200 shadow-[0_6px_20px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-colors duration-300 hover:border-cyan-400/50 hover:bg-blue-500/20 hover:text-white hover:shadow-[0_0_22px_rgba(34,211,238,0.28)]"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column — Circular Glass Profile Frame & Floating Tech Badges */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative flex items-center justify-center p-6 sm:p-10">
            {/* Ambient halo glow behind circular glass frame */}
            <div
              aria-hidden="true"
              className="absolute h-72 w-72 rounded-full opacity-55 blur-[72px] sm:h-88 sm:w-88"
              style={{
                background:
                  'conic-gradient(from 90deg, rgba(59,130,246,0.55), rgba(34,211,238,0.45), rgba(139,92,246,0.5), rgba(59,130,246,0.55))',
              }}
            />

            {/* Outer rotating subtle gradient glass ring */}
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full p-[3px] sm:h-80 sm:w-80">
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-0 rounded-full opacity-75"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(34,211,238,0.7), rgba(59,130,246,0.2) 35%, rgba(139,92,246,0.65) 65%, rgba(34,211,238,0.2) 85%, rgba(34,211,238,0.7))',
                }}
              />

              {/* Multi-layered circular glass bezel */}
              <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full border border-white/20 bg-[#0B1120]/70 p-3 shadow-[0_24px_60px_rgba(2,6,23,0.85),inset_0_2px_12px_rgba(255,255,255,0.16)] backdrop-blur-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-[#101A35]">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} — Full-Stack Developer & Cloud/DevOps Engineer`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle top-left glass reflection sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 42%, rgba(5,8,22,0.28) 100%)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Floating Technology Badges */}
            {HERO_FLOATING_BADGES.map((badge) => (
              <motion.div
                key={badge.label}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -10, 0],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.5, delay: 0.3 + badge.delay * 0.25 },
                        scale: { duration: 0.5, delay: 0.3 + badge.delay * 0.25 },
                        y: {
                          duration: 4.2 + badge.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: badge.delay,
                        },
                      }
                }
                className={`glass-panel-elevated absolute z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold text-white shadow-[0_12px_30px_rgba(2,6,23,0.65)] ${badge.position}`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: badge.color,
                    boxShadow: `0 0 10px ${badge.color}`,
                  }}
                />
                <span className="font-mono-code tracking-tight">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

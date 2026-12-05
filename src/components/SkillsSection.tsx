import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'Frontend',
  'Backend',
  'Cloud & DevOps',
  'Databases',
  'Languages',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillItem['category']>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="glass-pill mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-cyan-300">
              <Cpu className="h-3.5 w-3.5" />
              <span>Technical Stack</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Skills &amp; <span className="animate-gradient-text">Core Technologies</span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              A balanced full-stack and cloud-native toolkit spanning responsive React interfaces,
              scalable Node.js services, relational databases, and automated AWS DevOps pipelines.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                    active ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-500/25 via-cyan-400/15 to-violet-500/25 shadow-[0_0_18px_rgba(34,211,238,0.16)]"
                    />
                  ) : (
                    <span className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[0.04]" />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Glassmorphism Skills Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.35),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="glass-panel-subtle glass-border-glow glass-card-hover group relative overflow-hidden rounded-2xl p-4 sm:p-5"
            >
              {/* Subtle radial corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-45"
                style={{ backgroundColor: skill.accent }}
              />

              <div className="relative z-10 flex items-center gap-4">
                {/* Technology Icon Container */}
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-transform duration-300 group-hover:scale-105"
                  style={{
                    boxShadow: `0 0 22px ${skill.accent}18, inset 0 1px 0 rgba(255,255,255,0.14)`,
                  }}
                >
                  <TechIcon iconKey={skill.iconKey} color={skill.accent} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display truncate text-base font-semibold text-[#F8FAFC]">
                      {skill.name}
                    </h3>
                    <span className="font-mono-code shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300">
                      {skill.category}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-400">
                    {skill.level}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

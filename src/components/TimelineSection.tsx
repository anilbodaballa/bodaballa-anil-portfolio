import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_AND_CERTS, TIMELINE_ITEMS } from '../data/portfolioData';

export function TimelineSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="journey" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-pill mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-cyan-300">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Background &amp; Credentials</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Experience &amp; <span className="animate-gradient-text">Education</span>
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Hands-on cloud infrastructure training, computer science education, competitive
            problem solving, and verified technical certifications.
          </p>
        </motion.div>

        {/* Vertical Glassmorphism Timeline */}
        <div className="relative mt-12">
          {/* Gradient vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/45 to-violet-500/20 sm:left-6"
          />

          <div className="space-y-6">
            {TIMELINE_ITEMS.map((item, idx) => {
              const isExperience = item.type === 'experience';
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Gradient Timeline Indicator Node */}
                  <div
                    className={`absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 shadow-[0_0_20px_rgba(34,211,238,0.35)] sm:left-2 ${
                      isExperience
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-600'
                        : 'bg-gradient-to-br from-blue-500 to-violet-600'
                    }`}
                  >
                    {isExperience ? (
                      <Briefcase className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5 text-white" />
                    )}
                  </div>

                  {/* Translucent Dark Glass Card */}
                  <div className="glass-panel glass-border-glow glass-card-hover rounded-3xl p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              isExperience
                                ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
                                : 'border-violet-400/35 bg-violet-400/10 text-violet-300'
                            }`}
                          >
                            {isExperience ? 'Virtual Internship' : 'Education'}
                          </span>
                          <span className="font-mono-code rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-200">
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="font-display mt-2.5 text-lg font-bold text-[#F8FAFC] sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-blue-300">
                          {item.organization}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
                        <span className="font-mono-code inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-200">
                          <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {item.summary.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievements & Certifications Sub-Grid */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <Award className="h-5 w-5 text-cyan-300" />
            <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Achievements &amp; Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS_AND_CERTS.map((item, idx) => {
              const isAchievement = item.category === 'Achievement';
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="glass-panel-subtle glass-border-glow glass-card-hover rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        isAchievement
                          ? 'border-amber-400/30 bg-amber-400/10 text-amber-200'
                          : 'border-blue-400/30 bg-blue-400/10 text-blue-200'
                      }`}
                    >
                      {isAchievement ? (
                        <Trophy className="h-3 w-3" />
                      ) : (
                        <ShieldCheck className="h-3 w-3" />
                      )}
                      {item.category}
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-400">
                      {item.date}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-base font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.subtitle}
                  </p>
                  {item.issuer && (
                    <p className="font-mono-code mt-3 text-[11px] text-cyan-300">
                      {item.issuer}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

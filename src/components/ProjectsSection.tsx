import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { GithubIcon } from './TechIcons';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectVisualPreview({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'freshrush') {
    return (
      <div className="relative min-h-[14rem] w-full overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#0B1120] via-[#101A35] to-[#081226] p-3.5 sm:h-64 sm:p-4">
        {/* Ambient glow */}
        <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-blue-500/25 blur-3xl" />

        {/* Mock Browser Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-1.5 backdrop-blur-md sm:px-3">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono-code truncate text-[10px] text-cyan-300">
            freshrush.app • Customer / Admin / Rider
          </span>
          <span className="shrink-0 rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-medium text-emerald-300">
            LIVE
          </span>
        </div>

        {/* Mock Dashboard & Map Grid */}
        <div className="relative z-10 mt-3 grid grid-cols-1 gap-2.5 sm:h-[calc(100%-2.75rem)] sm:grid-cols-12">
          {/* Left Panel: Order & Stripe Flow */}
          <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md sm:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                  <ShoppingBag className="h-3.5 w-3.5 text-cyan-300" />
                  Order Orchestration
                </span>
                <span className="font-mono-code text-[10px] text-blue-300">
                  Stripe Webhook ✓
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-[10px]">
                  <span className="text-slate-300">Inngest Rider Dispatch</span>
                  <span className="text-cyan-300">Async Active</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-[10px]">
                  <span className="text-slate-300">PostgreSQL + MySQL</span>
                  <span className="text-violet-300">Synced</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>OTP Verified Last-Mile Delivery</span>
            </div>
          </div>

          {/* Right Panel: Leaflet GPS Telemetry */}
          <div className="relative overflow-hidden rounded-xl border border-cyan-400/20 bg-[#071427]/80 p-3 sm:col-span-5">
            <div className="bg-glass-grid absolute inset-0 opacity-60" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[10px] text-cyan-300">Leaflet GPS</span>
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              </div>
              <svg viewBox="0 0 120 70" className="my-1 w-full">
                <path
                  d="M 12 54 Q 42 18, 66 36 T 108 16"
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <defs>
                  <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <circle cx="12" cy="54" r="4.5" fill="#3B82F6" />
                <circle cx="66" cy="36" r="4" fill="#8B5CF6" />
                <circle cx="108" cy="16" r="5" fill="#22D3EE" />
              </svg>
              <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1 text-[9px] text-slate-200">
                ETA: 8 mins • OTP #4921
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[14.5rem] w-full overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#0B1120] via-[#101A35] to-[#081022] p-3.5 sm:h-64 sm:p-4">
      <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-blue-500/25 blur-3xl" />

      {/* Pipeline Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-1.5 backdrop-blur-md sm:px-3">
        <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-medium text-blue-300">
          <GitBranch className="h-3.5 w-3.5 shrink-0" />
          <span className="font-mono-code truncate">github-actions → ecr → ecs</span>
        </div>
        <span className="shrink-0 rounded-md bg-cyan-500/20 px-1.5 py-0.5 text-[9px] font-medium text-cyan-300">
          AUTO-SCALING
        </span>
      </div>

      {/* Cloud Architecture Topology */}
      <div className="relative z-10 mt-3 grid grid-cols-1 gap-2 sm:h-[calc(100%-2.75rem)] sm:grid-cols-3 sm:gap-2.5">
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <Layers className="h-3.5 w-3.5 text-blue-400" />
            <span>CI/CD</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] sm:grid-cols-1">
            <div className="rounded-lg bg-white/[0.05] px-2 py-1 text-slate-300">Docker Build</div>
            <div className="rounded-lg bg-white/[0.05] px-2 py-1 text-cyan-300">Amazon ECR</div>
          </div>
          <span className="font-mono-code text-[9px] text-slate-400">Zero-Downtime</span>
        </div>

        <div className="flex flex-col justify-between gap-2 rounded-xl border border-cyan-400/25 bg-blue-500/[0.08] p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <Cloud className="h-3.5 w-3.5 text-cyan-300" />
            <span>ECS Fargate</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] sm:grid-cols-1">
            <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1 text-slate-200">
              ALB Health Check
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1 text-emerald-300">
              CPU Target Scale
            </div>
          </div>
          <span className="font-mono-code text-[9px] text-cyan-200">Serverless Tasks</span>
        </div>

        <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <Activity className="h-3.5 w-3.5 text-violet-400" />
            <span>Telemetry</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] sm:grid-cols-1">
            <div className="rounded-lg bg-white/[0.05] px-2 py-1 text-slate-300">CloudWatch</div>
            <div className="rounded-lg bg-white/[0.05] px-2 py-1 text-violet-300">SNS Alerts</div>
          </div>
          <span className="font-mono-code text-[9px] text-slate-400">IAM Secured</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-pill mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-cyan-300">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Featured Engineering</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Production <span className="animate-gradient-text">Projects &amp; Systems</span>
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            End-to-end applications and cloud infrastructure architected with reliability, security,
            and real-world operational workflows in mind.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="glass-panel glass-border-glow glass-card-hover group flex flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <div>
                {/* Visual Preview with subtle zoom on card hover */}
                <div className="overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <ProjectVisualPreview type={project.visualType} />
                  </div>
                </div>

                {/* Metadata & Title */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                    {project.date}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric.label}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        <span className="text-slate-400">{metric.label}: </span>
                        <span className="font-semibold text-white">{metric.value}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#F8FAFC] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-300 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {project.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200 transition-colors group-hover:border-blue-400/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <GithubIcon className="h-4 w-4 text-cyan-300" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>

                {project.hasLivePreview && project.liveDemoUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-cyan-200" />
                    <span>Live Demo &amp; Architecture</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    <Server className="h-3.5 w-3.5 text-cyan-200" />
                    <span>Inspect Architecture</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Glass Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-elevated relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-code inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                {selectedProject.date} • System Breakdown
              </span>
              <h3
                id="project-modal-title"
                className="font-display mt-3 pr-8 text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{selectedProject.description}</p>

              <div className="mt-6 space-y-3">
                <h4 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Execution Pipeline
                </h4>
                {selectedProject.architectureSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-code flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/25 text-xs font-semibold text-cyan-300">
                        0{index + 1}
                      </span>
                      <h5 className="font-display text-sm font-semibold text-white">
                        {step.title}
                      </h5>
                    </div>
                    <p className="mt-1.5 pl-8.5 text-xs leading-relaxed text-slate-300">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2">
                <h4 className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="glass-btn-secondary rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './TechIcons';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  const socialProfiles = [
    {
      label: 'GitHub',
      handle: '@anilbodaballa',
      href: PROFILE.github,
      icon: GithubIcon,
    },
    {
      label: 'LinkedIn',
      handle: 'Bodaballa Anil',
      href: PROFILE.linkedin,
      icon: LinkedinIcon,
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-pill mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-cyan-300">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Let&apos;s Build <span className="animate-gradient-text">Something Impactful</span>
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Available for full-stack software engineering, cloud/DevOps internships, and
            collaborative product builds. Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Direct Contact & Social Links */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="glass-panel glass-border-glow flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Prefer a quick email or call? Copy my contact details or connect on GitHub and
                LinkedIn.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-400/30">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-blue-500/15 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-400">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-400/30">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-violet-500/15 text-violet-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-400">Phone</p>
                      <a
                        href={`tel:${PROFILE.phone}`}
                        className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location Card */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-cyan-500/15 text-cyan-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Social Profiles
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socialProfiles.map((profile) => {
                  const Icon = profile.icon;
                  return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-all duration-300 hover:border-cyan-400/45 hover:bg-white/[0.08]"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-cyan-300" />
                        <div>
                          <p className="text-xs font-semibold text-white">{profile.label}</p>
                          <p className="text-[11px] text-slate-400">{profile.handle}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Translucent Form Container */}
          <motion.form
            onSubmit={handleSubmit}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-panel glass-border-glow rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Fill out the form below to launch a pre-addressed message directly to{' '}
              <span className="text-cyan-300">{PROFILE.email}</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all duration-300 outline-none focus:border-cyan-400/65 focus:bg-white/[0.07] focus:shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all duration-300 outline-none focus:border-cyan-400/65 focus:bg-white/[0.07] focus:shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Full-Stack / Cloud DevOps Opportunity"
                className="w-full rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all duration-300 outline-none focus:border-blue-400/65 focus:bg-white/[0.07] focus:shadow-[0_0_24px_rgba(59,130,246,0.2)]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project architecture, or collaboration..."
                className="w-full resize-none rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 backdrop-blur-md transition-all duration-300 outline-none focus:border-cyan-400/65 focus:bg-white/[0.07] focus:shadow-[0_0_24px_rgba(34,211,238,0.18)]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="glass-btn-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4 text-cyan-200" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
                >
                  <Check className="h-3.5 w-3.5" />
                  Opening your email client...
                </motion.span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

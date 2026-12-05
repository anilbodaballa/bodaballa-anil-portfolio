import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '8%', top: '18%', size: 3, duration: 7, delay: 0, color: '#22D3EE' },
  { id: 2, left: '22%', top: '72%', size: 2, duration: 9, delay: 1.2, color: '#3B82F6' },
  { id: 3, left: '36%', top: '28%', size: 3, duration: 8.5, delay: 0.5, color: '#8B5CF6' },
  { id: 4, left: '54%', top: '14%', size: 2, duration: 10, delay: 2, color: '#22D3EE' },
  { id: 5, left: '68%', top: '62%', size: 3, duration: 7.5, delay: 0.8, color: '#3B82F6' },
  { id: 6, left: '82%', top: '24%', size: 2, duration: 9.5, delay: 1.6, color: '#22D3EE' },
  { id: 7, left: '91%', top: '78%', size: 3, duration: 8, delay: 0.3, color: '#8B5CF6' },
  { id: 8, left: '14%', top: '48%', size: 2, duration: 11, delay: 2.4, color: '#3B82F6' },
  { id: 9, left: '47%', top: '84%', size: 2, duration: 8.8, delay: 1.1, color: '#22D3EE' },
  { id: 10, left: '75%', top: '42%', size: 2.5, duration: 9.2, delay: 0.9, color: '#8B5CF6' },
];

export function BackgroundEffects() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const orbTopY = useTransform(scrollY, [0, 1800], [0, 140]);
  const orbMidY = useTransform(scrollY, [0, 1800], [0, -110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050816]"
    >
      {/* Base deep gradient mesh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(16, 26, 53, 0.95) 0%, rgba(11, 17, 32, 0.72) 48%, #050816 100%)',
        }}
      />

      {/* Subtle architectural grid with soft radial mask */}
      <div
        className="bg-glass-grid absolute inset-0 opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 70% at 50% 30%, rgba(0,0,0,0.9) 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 70% at 50% 30%, rgba(0,0,0,0.9) 25%, transparent 100%)',
        }}
      />

      {/* Ambient Blurred Orbs with lightweight parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orbTopY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.35, 0.48, 0.35],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.36) 0%, rgba(34, 211, 238, 0.14) 50%, transparent 72%)',
          }}
        />
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { y: orbMidY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.28, 0.42, 0.28],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute top-[18%] -right-36 h-[520px] w-[520px] rounded-full blur-[130px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.14) 52%, transparent 74%)',
          }}
        />
      </motion.div>

      <div
        className="absolute bottom-[-160px] left-1/3 h-[440px] w-[540px] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.26) 0%, rgba(16, 26, 53, 0.1) 60%, transparent 75%)',
        }}
      />

      {/* Layered translucent glass shapes for subtle depth */}
      <div className="absolute top-32 right-[12%] hidden h-44 w-44 rotate-12 rounded-3xl border border-white/[0.05] bg-white/[0.015] backdrop-blur-[2px] lg:block" />
      <div className="absolute top-[52%] left-[4%] hidden h-32 w-32 -rotate-12 rounded-2xl border border-cyan-400/[0.06] bg-cyan-400/[0.015] lg:block" />

      {/* Subtle floating particles */}
      {!shouldReduceMotion &&
        PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              boxShadow: `0 0 10px ${particle.color}`,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.22, 0.65, 0.22],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useInView } from 'framer-motion';

const HeroScene = dynamic(() => import('../three/HeroScene'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        width: 80,
        height: 80,
        border: '2px solid rgba(99, 102, 241, 0.2)',
        borderTop: '2px solid #6366f1',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      }} />
    </div>
  ),
});

const STATS = [
  { value: '2+', label: 'Internships' },
  { value: '6+', label: 'Production Projects' },
  { value: '250+', label: 'DSA Problems' },
  { value: '8.9', label: 'CGPA' },
];

import type { Variants } from 'framer-motion';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg)',
      }}
    >
      {/* Background radial glows */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
            gap: '4rem',
            alignItems: 'center',
            minHeight: 'calc(100vh - 80px)',
            paddingTop: 80,
          }}
          className="hero-grid"
        >
          {/* Left: Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            style={{ maxWidth: 600 }}
          >
            {/* Eyebrow */}
            <motion.div variants={item} style={{ marginBottom: '1.5rem' }}>
              <span
                className="tag"
                style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#10b981',
                    display: 'inline-block',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                Available for Work
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={item} style={{ marginBottom: '0.5rem' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: 'var(--text)',
                }}
              >
                Himanshu
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Gupta
              </span>
            </motion.h1>

            {/* Role */}
            <motion.p
              variants={item}
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.375rem)',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                fontFamily: 'var(--font-display)',
              }}
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              variants={item}
              style={{
                fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                marginBottom: '2rem',
                letterSpacing: '0.02em',
              }}
            >
              Building AI-Powered Web Applications
            </motion.p>

            {/* Specializations */}
            <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
              {['Next.js', 'React', 'TypeScript', 'Firebase', 'MongoDB', 'Shopify', 'AI Integrations'].map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              style={{
                fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: 520,
              }}
            >
              I build high-performance web applications, AI-powered products, e-commerce
              platforms, and modern digital experiences that solve real-world problems.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <span>View My Work</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="/himanshu(1).pdf" download className="btn-secondary">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2v8M5 7l3 3 3-3M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="btn-ghost"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <span>Hire Me</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: '60vh',
              maxHeight: 600,
              minHeight: 400,
              position: 'relative',
            }}
            className="hero-scene"
          >
            {loaded && <HeroScene />}
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          borderTop: '1px solid var(--border)',
          background: 'rgba(13, 17, 23, 0.6)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0',
              padding: '1.5rem 0',
            }}
            className="stats-grid"
          >
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  textAlign: 'center',
                  padding: '0.75rem',
                  borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.2,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                    marginTop: '0.25rem',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: 100,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.1em',
          zIndex: 1,
        }}
        className="scroll-hint"
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 20,
            height: 32,
            border: '1.5px solid rgba(99, 102, 241, 0.4)',
            borderRadius: 100,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '4px',
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              borderRadius: 100,
              background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
            }}
          />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; padding-top: 100px !important; min-height: auto !important; }
          .hero-scene { height: 40vh !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .scroll-hint { display: none !important; }
        }
      `}</style>
    </section>
  );
}

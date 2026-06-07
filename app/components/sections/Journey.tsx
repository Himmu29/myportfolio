'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  {
    year: '2022',
    title: 'Started B.Tech ECE',
    description: 'Began my engineering journey at BVCOE, discovering a passion for software and web technologies.',
    icon: '🎓',
    color: '#6366f1',
  },
  {
    year: '2024',
    title: 'Full-Stack Development',
    description: 'Dove deep into modern web development — React, Next.js, Node.js, databases, and cloud platforms.',
    icon: '💻',
    color: '#8b5cf6',
  },
  {
    year: '2025',
    title: 'D Square Consulting Services',
    description: 'Joined as a Full Stack Developer Intern. Built Angular and Tailwind projects, collaborated on GitHub, debugged complex systems.',
    icon: '🏢',
    color: '#06b6d4',
  },
  {
    year: '2026',
    title: 'Nimbuzki Enterprises',
    description: 'Joined as a Full Stack Developer Intern. Built production-grade business websites and e-commerce platforms using Next.js and Shopify.',
    icon: '🚀',
    color: '#f59e0b',
  },
  {
    year: 'Present',
    title: 'AI-Powered Products',
    description: 'Building scalable web applications, AI integrations, and digital experiences that create real impact.',
    icon: '⚡',
    color: '#10b981',
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical progress line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section"
      style={{ background: 'var(--bg)' }}
    >
      {/* Background glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '50%',
          right: '-20%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '5rem', textAlign: 'center' }}
        >
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>
            Career Timeline
          </span>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            My{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Journey
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            A cinematic timeline of growth, learning, and building real-world impact.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          {/* Vertical Line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 1,
              background: 'var(--border)',
              transform: 'translateX(-50%)',
            }}
            className="timeline-line"
          >
            <div
              ref={lineRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(180deg, #6366f1, #8b5cf6, #06b6d4)',
                transformOrigin: 'top center',
              }}
            />
          </div>

          {/* Milestones */}
          {MILESTONES.map((milestone, i) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start',
                paddingRight: i % 2 === 0 ? 'calc(50% + 2.5rem)' : 0,
                paddingLeft: i % 2 === 0 ? 0 : 'calc(50% + 2.5rem)',
                marginBottom: '3rem',
                position: 'relative',
              }}
              className="milestone-item"
            >
              {/* Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '1.5rem',
                  transform: 'translateX(-50%)',
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: milestone.color,
                  border: '3px solid var(--bg)',
                  boxShadow: `0 0 20px ${milestone.color}80`,
                  zIndex: 2,
                }}
              />

              {/* Card */}
              <div
                className="glass"
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  maxWidth: 340,
                  width: '100%',
                  position: 'relative',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${milestone.color}20`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{milestone.icon}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: milestone.color,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {milestone.year}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    marginBottom: '0.5rem',
                    color: 'var(--text)',
                  }}
                >
                  {milestone.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { left: 1.5rem !important; }
          .milestone-item {
            padding-left: 3.5rem !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
          .milestone-item > div:first-child {
            left: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

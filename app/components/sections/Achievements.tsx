'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ACHIEVEMENTS = [
  {
    value: 250,
    suffix: '+',
    label: 'DSA Problems Solved',
    icon: '⚡',
    color: '#6366f1',
    description: 'LeetCode, GFG, Codeforces',
  },
  {
    value: 8.9,
    suffix: '',
    label: 'CGPA',
    icon: '🎓',
    color: '#8b5cf6',
    description: 'B.Tech ECE — BVCOE',
    isFloat: true,
  },
  {
    value: 2,
    suffix: 'nd',
    label: 'Rank in Semester',
    icon: '🏆',
    color: '#f59e0b',
    description: 'Academic excellence',
  },
  {
    value: 1,
    suffix: 'st',
    label: 'Techathon Winner',
    icon: '🥇',
    color: '#10b981',
    description: '1st Place — Techathon',
  },
  {
    value: 2,
    suffix: '+',
    label: 'Hackathon Finalist',
    icon: '🚀',
    color: '#ec4899',
    description: 'Special Mention — Hack2Hustle',
  },
  {
    value: 6,
    suffix: '+',
    label: 'Production Projects',
    icon: '💻',
    color: '#06b6d4',
    description: 'Live & deployed',
  },
];

function Counter({
  value,
  suffix,
  isFloat,
  color,
}: {
  value: number;
  suffix: string;
  isFloat?: boolean;
  color: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!ref.current) return;
      const el = ref.current;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.from(
            { val: 0 },
            {
              val: value,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function () {
                if (el) {
                  const v = this.targets()[0].val;
                  el.textContent = isFloat
                    ? v.toFixed(1)
                    : Math.round(v).toString();
                }
              },
            }
          );
        },
      });
    });
    return () => ctx.revert();
  }, [value, isFloat]);

  return (
    <span
      ref={ref}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
        fontWeight: 800,
        background: `linear-gradient(135deg, ${color}, ${color}88)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        letterSpacing: '-0.03em',
        lineHeight: 1,
      }}
    >
      {isFloat ? value.toFixed(1) : value}
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section" style={{ background: 'var(--bg)' }}>
      {/* Grid background */}
      <div
        aria-hidden
        className="grid-bg"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '4rem', textAlign: 'center' }}
        >
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>
            Milestones
          </span>
          <h2 className="section-title">
            Numbers That{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Define Me
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            Academic excellence, competitive programming, and real-world achievements.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {ACHIEVEMENTS.map((achievement, i) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="glass"
                style={{
                  borderRadius: '20px',
                  padding: '2rem',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px ${achievement.color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {/* Glow */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    top: -30,
                    right: -30,
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${achievement.color}20 0%, transparent 70%)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Icon */}
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{achievement.icon}</div>

                {/* Counter */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.125rem', marginBottom: '0.25rem' }}>
                  <Counter
                    value={achievement.value}
                    suffix={achievement.suffix}
                    isFloat={achievement.isFloat}
                    color={achievement.color}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                      fontWeight: 800,
                      background: `linear-gradient(135deg, ${achievement.color}, ${achievement.color}88)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {achievement.suffix}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                    marginBottom: '0.375rem',
                  }}
                >
                  {achievement.label}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {achievement.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hackathon callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{ marginTop: '3rem' }}
        >
          <div
            style={{
              borderRadius: '20px',
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(236,72,153,0.06))',
              border: '1px solid rgba(99,102,241,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '2.5rem' }}>🏅</span>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--text)',
                  marginBottom: '0.25rem',
                }}
              >
                Special Mention — Hack2Hustle Hackathon
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Recognized for innovative problem-solving and technical implementation under 24-hour constraints.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

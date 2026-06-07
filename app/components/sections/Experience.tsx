'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const EXPERIENCES = [
  {
    company: 'D Square Consulting Services',
    role: 'Full Stack Developer Intern',
    period: '2025',
    description:
      'Developed Angular-based web applications with Tailwind CSS, contributed to component architecture, debugged production issues, and collaborated via GitHub.',
    skills: ['Angular', 'Tailwind CSS', 'Component Development', 'Debugging', 'GitHub'],
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))',
    logo: 'DS',
  },
  {
    company: 'Nimbuzki Enterprises',
    role: 'Full Stack Developer Intern',
    period: '2026',
    description:
      'Built production-grade business websites and e-commerce platforms. Led SEO optimization, API development, and Shopify integration for real client projects.',
    skills: ['Next.js', 'Shopify', 'SEO', 'E-Commerce', 'API Development'],
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(99,102,241,0.08))',
    logo: 'NE',
  },
];

function ExperienceCard({ exp }: { exp: typeof EXPERIENCES[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        style={{
          background: exp.gradient,
          border: `1px solid ${exp.color}30`,
          borderRadius: '24px',
          padding: '2.5rem',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          backdropFilter: 'blur(10px)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}60`;
          (e.currentTarget as HTMLElement).style.boxShadow = `0 30px 60px ${exp.color}15`;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}30`;
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      >
        {/* Subtle glow */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${exp.color}20 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '1.5rem' }}>
          {/* Logo */}
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '14px',
              background: `linear-gradient(135deg, ${exp.color}, ${exp.color}88)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1rem',
              color: 'white',
              flexShrink: 0,
              boxShadow: `0 8px 24px ${exp.color}40`,
            }}
          >
            {exp.logo}
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--text)',
                marginBottom: '0.25rem',
              }}
            >
              {exp.company}
            </h3>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.875rem',
                  color: exp.color,
                  fontWeight: 500,
                }}
              >
                {exp.role}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  background: 'rgba(255,255,255,0.05)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '100px',
                }}
              >
                {exp.period}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: '0.9375rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '1.5rem',
          }}
        >
          {exp.description}
        </p>

        {/* Skills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {exp.skills.map((skill) => (
            <span
              key={skill}
              style={{
                padding: '0.3rem 0.875rem',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                color: exp.color,
                background: `${exp.color}15`,
                border: `1px solid ${exp.color}30`,
                letterSpacing: '0.02em',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '4rem', textAlign: 'center' }}
        >
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>
            Work Experience
          </span>
          <h2 className="section-title">
            Where I&apos;ve{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Worked
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            Real-world experience building production applications at scale.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2rem',
          }}
        >
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.company} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}

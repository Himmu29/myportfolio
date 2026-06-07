'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TECH_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#6366f1',
    techs: [
      { name: 'React', icon: '⚛', desc: 'Building dynamic, component-driven UIs' },
      { name: 'Next.js', icon: '▲', desc: 'Full-stack React framework for production' },
      { name: 'TypeScript', icon: 'TS', desc: 'Type-safe JavaScript at scale' },
      { name: 'Tailwind CSS', icon: '🌊', desc: 'Utility-first CSS framework' },
      { name: 'JavaScript', icon: 'JS', desc: 'The language of the web' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: '#8b5cf6',
    techs: [
      { name: 'Node.js', icon: '🟢', desc: 'Server-side JavaScript runtime' },
      { name: 'Express.js', icon: '⚡', desc: 'Minimal, flexible Node.js framework' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: '#06b6d4',
    techs: [
      { name: 'MongoDB', icon: '🍃', desc: 'Flexible NoSQL document database' },
      { name: 'Firebase', icon: '🔥', desc: 'Real-time database and auth by Google' },
      { name: 'SQL', icon: '🗄', desc: 'Relational database querying' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    color: '#f59e0b',
    techs: [
      { name: 'GitHub', icon: '🐙', desc: 'Version control and collaboration' },
      { name: 'Clerk', icon: '🔐', desc: 'Authentication and user management' },
      { name: 'Shopify', icon: '🛒', desc: 'E-commerce platform and APIs' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    color: '#10b981',
    techs: [
      { name: 'Gemini', icon: '♊', desc: 'Google AI for powerful generative tasks' },
      { name: 'Vapi', icon: '🎙', desc: 'Voice AI for conversational applications' },
      { name: 'Prompt Engineering', icon: '✨', desc: 'Crafting precise AI instructions' },
    ],
  },
];

type Tech = { name: string; icon: string; desc: string };

function TechBadge({ tech, color }: { tech: Tech; color: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{
          scale: hovered ? 1.12 : 1,
          boxShadow: hovered ? `0 0 24px ${color}60, 0 0 48px ${color}20` : '0 0 0 transparent',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        style={{
          padding: '0.625rem 1.125rem',
          borderRadius: '12px',
          background: hovered ? `${color}20` : 'rgba(255,255,255,0.04)',
          border: `1px solid ${hovered ? color + '60' : 'rgba(255,255,255,0.08)'}`,
          cursor: 'default',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'background 0.25s, border-color 0.25s',
          userSelect: 'none',
        }}
      >
        <span style={{ fontSize: '1rem' }}>{tech.icon}</span>
        <span
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            color: hovered ? color : 'var(--text)',
            fontFamily: 'var(--font-sans)',
            transition: 'color 0.25s',
            whiteSpace: 'nowrap',
          }}
        >
          {tech.name}
        </span>
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 8px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(13, 17, 23, 0.98)',
              border: `1px solid ${color}40`,
              borderRadius: '10px',
              padding: '0.625rem 0.875rem',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
              zIndex: 10,
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 16px ${color}20`,
            }}
          >
            {tech.desc}
            <div
              style={{
                position: 'absolute',
                bottom: -5,
                left: '50%',
                transform: 'translateX(-50%) rotate(45deg)',
                width: 8,
                height: 8,
                background: 'rgba(13, 17, 23, 0.98)',
                border: `1px solid ${color}40`,
                borderTop: 'none',
                borderLeft: 'none',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? TECH_CATEGORIES.filter((c) => c.id === activeCategory)
    : TECH_CATEGORIES;

  return (
    <section id="tech-stack" className="section" style={{ background: 'var(--bg)' }}>
      {/* Background glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '30%',
          left: '-15%',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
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
            Technology
          </span>
          <h2 className="section-title">
            Tech{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Universe
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            The tools and technologies I use to build remarkable digital experiences.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3.5rem' }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '100px',
              border: `1px solid ${activeCategory === null ? '#6366f1' : 'var(--border)'}`,
              background: activeCategory === null ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: activeCategory === null ? '#a5b4fc' : 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            All
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '100px',
                border: `1px solid ${activeCategory === cat.id ? cat.color : 'var(--border)'}`,
                background: activeCategory === cat.id ? `${cat.color}15` : 'transparent',
                color: activeCategory === cat.id ? cat.color : 'var(--text-secondary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Tech Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <AnimatePresence mode="wait">
            {filtered.map((category, ci) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: ci * 0.05 }}
              >
                <div
                  className="glass"
                  style={{
                    borderRadius: '20px',
                    padding: '2rem',
                    borderColor: `${category.color}20`,
                  }}
                >
                  {/* Category label */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: category.color,
                        boxShadow: `0 0 10px ${category.color}`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '0.8125rem',
                        color: category.color,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {category.label}
                    </span>
                  </div>

                  {/* Tech badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
                    {category.techs.map((tech, i) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                      >
                        <TechBadge tech={tech} color={category.color} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

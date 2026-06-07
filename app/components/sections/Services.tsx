'use client';

import { motion } from 'framer-motion';

const SERVICES = [
  {
    icon: '⚡',
    title: 'Web Development',
    description:
      'Full-stack web applications built with Next.js, React, and Node.js. Performance-first, scalable, and modern.',
    tags: ['Next.js', 'React', 'Node.js'],
    color: '#6366f1',
  },
  {
    icon: '🤖',
    title: 'AI Integrations',
    description:
      'Embed powerful AI capabilities into your product — chatbots, voice agents, content generators, and smart automations.',
    tags: ['Gemini', 'Vapi', 'Prompt Eng.'],
    color: '#8b5cf6',
  },
  {
    icon: '🛒',
    title: 'E-Commerce Development',
    description:
      'Custom Shopify stores and full-stack e-commerce platforms that convert visitors into loyal customers.',
    tags: ['Shopify', 'Custom Store', 'Payments'],
    color: '#f59e0b',
  },
  {
    icon: '🚀',
    title: 'Website Optimization',
    description:
      'Audit and optimize existing websites for speed, Core Web Vitals, and overall performance scores.',
    tags: ['Lighthouse 95+', 'Core Web Vitals', 'Caching'],
    color: '#06b6d4',
  },
  {
    icon: '📈',
    title: 'SEO Improvements',
    description:
      'Technical SEO, on-page optimization, structured data, and strategies to drive organic traffic growth.',
    tags: ['Technical SEO', 'Structured Data', 'Analytics'],
    color: '#10b981',
  },
  {
    icon: '📊',
    title: 'Custom Dashboards',
    description:
      'Beautiful admin panels and analytics dashboards with real-time data, charts, and actionable insights.',
    tags: ['Real-time', 'Charts', 'Admin UI'],
    color: '#ec4899',
  },
];

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg-surface)' }}>
      {/* Radial glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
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
            Freelance Services
          </span>
          <h2 className="section-title">
            What I Can{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Build For You
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            End-to-end digital solutions tailored to your business goals.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  background: 'rgba(13, 17, 23, 0.7)',
                  border: `1px solid ${service.color}15`,
                  borderRadius: '20px',
                  padding: '2rem',
                  height: '100%',
                  cursor: 'default',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(-8px)';
                  el.style.borderColor = `${service.color}40`;
                  el.style.boxShadow = `0 20px 50px ${service.color}12`;
                  el.style.background = `linear-gradient(135deg, ${service.color}06, rgba(13,17,23,0.8))`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(0)';
                  el.style.borderColor = `${service.color}15`;
                  el.style.boxShadow = 'none';
                  el.style.background = 'rgba(13, 17, 23, 0.7)';
                }}
              >
                {/* Hover corner glow */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: 100,
                    height: 100,
                    borderRadius: '0 0 100% 0',
                    background: `radial-gradient(circle at 0 0, ${service.color}12, transparent)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '14px',
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}25`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '1.25rem',
                  }}
                >
                  {service.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.6875rem',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '100px',
                        background: `${service.color}10`,
                        color: service.color,
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        border: `1px solid ${service.color}20`,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

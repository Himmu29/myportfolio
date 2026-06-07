'use client';

import { motion } from 'framer-motion';

const COMPANIES = [
  {
    name: 'Nimbuzki',
    url: 'https://nimbuzki.com/',
    abbr: 'NB',
    color: '#6366f1',
    role: 'Full Stack Developer',
  },
  {
    name: 'Defencor',
    url: 'http://defencor.in/',
    abbr: 'DC',
    color: '#8b5cf6',
    role: 'Web Developer',
  },
  {
    name: 'FishnChipzzz',
    url: 'https://fishnchipzzz.com/',
    abbr: 'FC',
    color: '#f59e0b',
    role: 'Shopify Developer',
  },
  {
    name: 'D Square Consulting',
    url: '#',
    abbr: 'DS',
    color: '#06b6d4',
    role: 'Full Stack Intern',
  },
];

const TRUST_INDICATORS = [
  { label: 'On-time delivery', icon: '✓' },
  { label: 'Production-grade code', icon: '✓' },
  { label: 'Clean, documented code', icon: '✓' },
  { label: 'Performance first', icon: '✓' },
];

export default function Companies() {
  return (
    <section id="companies" className="section" style={{ background: 'var(--bg)' }}>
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
            Trusted By
          </span>
          <h2 className="section-title">
            Companies I&apos;ve{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Worked With
            </span>
          </h2>
        </motion.div>

        {/* Companies Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginBottom: '4rem',
          }}
        >
          {COMPANIES.map((company, i) => (
            <motion.a
              key={company.name}
              href={company.url}
              target={company.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.25rem',
                borderRadius: '16px',
                background: 'rgba(13, 17, 23, 0.8)',
                border: `1px solid ${company.color}20`,
                textDecoration: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                cursor: company.url !== '#' ? 'pointer' : 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${company.color}50`;
                el.style.boxShadow = `0 12px 30px ${company.color}12`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${company.color}20`;
                el.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${company.color}20, ${company.color}10)`,
                  border: `1px solid ${company.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  color: company.color,
                  flexShrink: 0,
                }}
              >
                {company.abbr}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    color: 'var(--text)',
                    marginBottom: '0.125rem',
                  }}
                >
                  {company.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: company.color, fontWeight: 500 }}>
                  {company.role}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          {TRUST_INDICATORS.map((indicator) => (
            <div
              key={indicator.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ color: '#10b981', fontWeight: 700 }}>{indicator.icon}</span>
              {indicator.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    name: 'Nimbuzki',
    tagline: 'Digital Agency Website',
    url: 'https://nimbuzki.com/',
    description:
      'A production-grade digital agency website with stunning animations, SSR optimization, and a 95+ Lighthouse score. The definitive online presence for a modern agency.',
    role: 'Full Stack Developer',
    highlights: ['95+ Lighthouse', 'SSR Optimized', 'Lead Generation', 'Custom Animations'],
    tech: ['Next.js', 'Tailwind CSS', 'SEO'],
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    bgPattern: 'radial-gradient(ellipse at 30% 50%, rgba(99,102,241,0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(139,92,246,0.2) 0%, transparent 50%)',
  },
  {
    id: '02',
    name: 'Defencor',
    tagline: 'Defence Sector Platform',
    url: 'http://defencor.in/',
    description:
      'A credible, authoritative web platform for the defence sector. Niche SEO strategy, trust-first design, and lightning-fast load times built for a specialized audience.',
    role: 'Full Stack Developer',
    highlights: ['Niche SEO', 'Trust Design', 'Fast Load Times', 'Sector Specific'],
    tech: ['Next.js', 'Tailwind CSS', 'SEO'],
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    bgPattern: 'radial-gradient(ellipse at 70% 40%, rgba(139,92,246,0.3) 0%, transparent 60%), radial-gradient(ellipse at 20% 70%, rgba(99,102,241,0.2) 0%, transparent 50%)',
  },
  {
    id: '03',
    name: 'FishnChipzzz',
    tagline: 'Food E-Commerce Store',
    url: 'https://fishnchipzzz.com/',
    description:
      'A custom Shopify theme built for a premium food brand. Conversion-optimized product pages, SEO-rich structure, and a delightful mobile shopping experience.',
    role: 'Shopify Developer',
    highlights: ['Custom Theme', 'Product SEO', 'Conversion UX', 'Mobile First'],
    tech: ['Shopify', 'Liquid', 'SEO'],
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    bgPattern: 'radial-gradient(ellipse at 50% 60%, rgba(245,158,11,0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(239,68,68,0.2) 0%, transparent 50%)',
  },
  {
    id: '04',
    name: 'Nimbuzki Store',
    tagline: 'Full-Stack E-Commerce App',
    url: 'https://nimbuzki-store.vercel.app/',
    description:
      'A complete custom e-commerce platform built from scratch. Full product management, cart system, serverless API, MongoDB Atlas, and an admin dashboard — beyond Shopify limits.',
    role: 'Full Stack Developer',
    highlights: ['Custom CMS', 'MongoDB Atlas', 'Serverless API', 'Admin Panel'],
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS'],
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    bgPattern: 'radial-gradient(ellipse at 40% 30%, rgba(6,182,212,0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(99,102,241,0.2) 0%, transparent 50%)',
  },
  {
    id: '05',
    name: 'Logix Junction',
    tagline: 'Logistics Web Platform',
    url: 'https://logixjunction.com/',
    description:
      'A modern logistics platform that breaks the mold of boring industry websites. Creative UI animations, engaging interactive components, and a design that earns trust instantly.',
    role: 'Frontend Developer',
    highlights: ['React Bits', 'Creative UI', 'Interactive Design', 'Industry Disruptor'],
    tech: ['React', 'React Bits', 'Tailwind CSS'],
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
    bgPattern: 'radial-gradient(ellipse at 60% 40%, rgba(16,185,129,0.3) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(6,182,212,0.2) 0%, transparent 50%)',
  },
  {
    id: '06',
    name: 'MockGuru',
    tagline: 'AI Interview Practice',
    url: 'https://www.mockguru.dev/sign-in',
    description:
      'Voice-powered AI interview coach. Users speak, AI listens, evaluates, and gives personalized feedback. Built with Vapi for voice, Firebase for real-time data, and Clerk for auth.',
    role: 'Full Stack Developer',
    highlights: ['Voice AI (Vapi)', 'Real-time DB', 'AI Feedback', 'Auth (Clerk)'],
    tech: ['Next.js', 'Firebase', 'Vapi', 'AI'],
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    bgPattern: 'radial-gradient(ellipse at 50% 50%, rgba(236,72,153,0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.2) 0%, transparent 50%)',
  },
  {
    id: '07',
    name: 'EnhancResume',
    tagline: 'AI Resume Enhancement',
    url: 'https://enhancresume.vercel.app/auth?next=/',
    description:
      'Upload your PDF resume, get an AI-powered analysis instantly. ATS score, improvement tips, keyword optimization — gives job seekers the edge over the competition.',
    role: 'Full Stack Developer',
    highlights: ['PDF Parsing', 'ATS Score', 'AI Analysis', 'Improvement Tips'],
    tech: ['React', 'PDF Processing', 'AI'],
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
    bgPattern: 'radial-gradient(ellipse at 30% 50%, rgba(249,115,22,0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(236,72,153,0.2) 0%, transparent 50%)',
  },
];

// Browser mockup frame for each project
function ProjectVisual({ project }: { project: typeof PROJECTS[0] }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'rgba(3, 7, 18, 0.8)',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `0 40px 80px ${project.color}20, 0 0 0 1px ${project.color}15`,
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          height: 40,
          background: 'rgba(13,17,23,0.95)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: 8,
          flexShrink: 0,
        }}
      >
        {/* Traffic lights */}
        {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
          <div key={i} style={{ width: 11, height: 11, borderRadius: '50%', background: c, opacity: 0.8 }} />
        ))}
        {/* URL bar */}
        <div
          style={{
            flex: 1,
            height: 22,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            padding: '0 10px',
            marginLeft: 12,
            fontSize: 11,
            color: 'rgba(255,255,255,0.3)',
            fontFamily: 'monospace',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          🔒 {project.url.replace('https://', '').replace('http://', '')}
        </div>
      </div>

      {/* Site preview */}
      <div
        style={{
          flex: 1,
          background: project.bgPattern,
          backgroundColor: 'rgba(8, 10, 20, 0.95)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Decorative grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${project.color}08 1px, transparent 1px), linear-gradient(90deg, ${project.color}08 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Floating UI elements as decoration */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          {/* Fake hero headline */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 180,
                height: 10,
                background: `linear-gradient(90deg, ${project.color}, transparent)`,
                borderRadius: 5,
                marginBottom: 8,
                opacity: 0.7,
              }}
            />
            <div
              style={{
                width: 130,
                height: 8,
                background: `rgba(255,255,255,0.12)`,
                borderRadius: 4,
                margin: '0 auto 4px',
              }}
            />
            <div
              style={{
                width: 100,
                height: 8,
                background: `rgba(255,255,255,0.07)`,
                borderRadius: 4,
                margin: '0 auto',
              }}
            />
          </div>

          {/* Fake CTA button */}
          <div
            style={{
              padding: '8px 24px',
              background: `linear-gradient(135deg, ${project.color}, ${project.color}88)`,
              borderRadius: 100,
              fontSize: 10,
              color: 'white',
              fontWeight: 700,
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              boxShadow: `0 8px 24px ${project.color}40`,
            }}
          >
            {project.name}
          </div>
        </div>

        {/* Glowing orb */}
        <div
          style={{
            position: 'absolute',
            bottom: -40,
            right: -40,
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${project.color}40, transparent 70%)`,
            filter: 'blur(20px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -30,
            left: -30,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${project.color}25, transparent 70%)`,
            filter: 'blur(15px)',
          }}
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const ctx = gsap.context(() => {
      const totalScroll = track.scrollWidth - track.offsetWidth;

      gsap.to(track, {
        x: () => -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" style={{ background: 'var(--bg)' }}>
      {/* Section header — scrolls normally above */}
      <div
        className="container"
        style={{
          paddingTop: '5rem',
          paddingBottom: '3rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ textAlign: 'center' }}
        >
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>
            Featured Work
          </span>
          <h2 className="section-title">
            Projects That Created{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Real Impact
            </span>
          </h2>
          <p className="section-subtitle" style={{ margin: '1rem auto 0', textAlign: 'center' }}>
            Scroll to explore → production-deployed applications solving real problems.
          </p>

          {/* Scroll hint */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '2rem',
              color: 'var(--text-muted)',
              fontSize: '0.8125rem',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.08em',
            }}
          >
            <span>SCROLL TO EXPLORE</span>
            <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
              <path d="M0 6h38M34 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* ─── Sticky horizontal scroll wrapper ─── */}
      <div ref={wrapperRef} style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
        {/* Fade edges */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: 'linear-gradient(90deg, var(--bg), transparent)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: 'linear-gradient(-90deg, var(--bg), transparent)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />

        {/* Scrolling track */}
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            paddingLeft: '6vw',
            paddingRight: '6vw',
            gap: '2rem',
            willChange: 'transform',
          }}
        >
          {/* Progress label */}
          <div
            style={{
              flexShrink: 0,
              width: '14vw',
              minWidth: 140,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {PROJECTS.length} Projects
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.04em',
                color: 'var(--text)',
              }}
            >
              My <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Work
              </span>
            </div>
          </div>

          {/* Project cards */}
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              style={{
                flexShrink: 0,
                width: 'clamp(340px, 42vw, 600px)',
                height: '75vh',
                maxHeight: 680,
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                background: 'rgba(13, 17, 23, 0.95)',
                border: `1px solid ${project.color}20`,
                display: 'flex',
                flexDirection: 'column',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${project.color}50`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${project.color}20`;
              }}
            >
              {/* Top gradient bar */}
              <div style={{ height: 3, background: project.gradient, flexShrink: 0 }} />

              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '2rem', gap: '1.25rem', overflow: 'hidden' }}>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: project.color,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        opacity: 0.8,
                      }}
                    >
                      {project.id}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        color: 'var(--text)',
                        lineHeight: 1.1,
                        marginTop: '0.25rem',
                      }}
                    >
                      {project.name}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: project.color, fontWeight: 500, marginTop: '0.25rem' }}>
                      {project.tagline}
                    </p>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      padding: '0.5rem 1rem',
                      borderRadius: '100px',
                      background: `${project.color}15`,
                      border: `1px solid ${project.color}40`,
                      color: project.color,
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${project.color}28`;
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${project.color}15`;
                      (e.currentTarget as HTMLElement).style.transform = 'none';
                    }}
                  >
                    Visit ↗
                  </a>
                </div>

                {/* Visual preview */}
                <div style={{ flex: 1, minHeight: 0, flexShrink: 1 }}>
                  <ProjectVisual project={project} />
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    flexShrink: 0,
                  }}
                >
                  {project.description}
                </p>

                {/* Footer: role + tech */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexShrink: 0, gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: '0.6875rem',
                          padding: '0.2rem 0.625rem',
                          borderRadius: '100px',
                          background: `${project.color}12`,
                          color: project.color,
                          fontWeight: 600,
                          fontFamily: 'var(--font-mono)',
                          border: `1px solid ${project.color}25`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {project.role}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* End spacer */}
          <div style={{ flexShrink: 0, width: '6vw' }} />
        </div>
      </div>

    </section>
  );
}

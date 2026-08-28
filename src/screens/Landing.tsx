import React, { useState, useEffect, useRef } from 'react';

interface LandingProps {
  onExplore: () => void;
}

const NAV_LINKS = ['Solution', 'How It Works', 'Capabilities', 'Preview'];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const STATUS_COLORS = {
  verified: { bg: '#f0fdf4', text: '#15803d', border: '#86efac', dot: '#22c55e', label: 'Verified' },
  failed:   { bg: '#fef2f2', text: '#b91c1c', border: '#fca5a5', dot: '#ef4444', label: 'Failed' },
  review:   { bg: '#fffbeb', text: '#b45309', border: '#fcd34d', dot: '#f59e0b', label: 'Review' },
  unverified:{ bg: '#f9fafb', text: '#6b7280', border: '#e5e7eb', dot: '#9ca3af', label: 'Unverified' },
};

function StatusPill({ status }: { status: keyof typeof STATUS_COLORS }) {
  const s = STATUS_COLORS[status];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '2px 8px', borderRadius: 99,
      background: s.bg, color: s.text, border: `1px solid ${s.border}`,
      fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot }} />
      {s.label}
    </span>
  );
}

function ConfBar({ value, color }: { value: number; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ flex: 1, height: 4, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 99 }} />
      </div>
      <span style={{ fontSize: 10, fontWeight: 600, color: '#6b7280', fontFamily: 'JetBrains Mono', width: 28 }}>{value}%</span>
    </div>
  );
}

const REQUIREMENTS = [
  { id: 'R-001', label: 'Annual Turnover ≥ ₹10 Cr', required: '₹10.0 Cr', found: '₹7.82 Cr', status: 'failed' as const, conf: 94, mandatory: true, note: 'Annual Report FY2023-24, Page 14' },
  { id: 'R-002', label: 'Years in Operation ≥ 5 years', required: '5 years', found: '8 years', status: 'verified' as const, conf: 99, mandatory: true, note: 'MCA21 Incorporation Date' },
  { id: 'R-003', label: 'ISO 13485:2016 Certification', required: 'Valid cert.', found: 'Valid, expires Feb 2025', status: 'verified' as const, conf: 97, mandatory: true, note: 'Certificate Doc, Page 1' },
  { id: 'R-004', label: 'ISO 9001:2015 Certification', required: 'Valid cert.', found: 'Expires 14 Nov 2024', status: 'review' as const, conf: 78, mandatory: false, note: 'Near expiry — requires manual check' },
  { id: 'R-005', label: 'Prior Government Supply', required: '₹2 Cr+', found: '₹3.1 Cr', status: 'verified' as const, conf: 88, mandatory: true, note: 'Work Order WO-2022-0412' },
  { id: 'R-006', label: 'GeM Registration Active', required: 'Active', found: 'Active', status: 'verified' as const, conf: 99, mandatory: true, note: 'GeM Portal — Live status' },
  { id: 'R-007', label: 'MSME/Startup Registration', required: 'Optional', found: 'MSME Reg. valid', status: 'verified' as const, conf: 96, mandatory: false, note: 'Udyam Registration Certificate' },
  { id: 'R-008', label: 'Net Worth ≥ ₹2 Cr', required: '₹2.0 Cr', found: 'Pending extraction', status: 'unverified' as const, conf: 0, mandatory: false, note: 'Balance sheet pending OCR' },
];

const CAPABILITIES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'AI Document Verification',
    desc: 'OCR + LLM extraction from PDFs, scanned docs and certificates. Reads financial statements, work orders and certificates with cited page references.',
    color: '#1d4ed8',
    bg: '#eff6ff',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    title: 'Requirement Extraction',
    desc: 'Automatically identifies mandatory and optional requirements from tender documents — turnover, certifications, prior experience, GeM eligibility and more.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: 'Multi-Source Verification',
    desc: 'Cross-references findings against MCA21, GSTN, GeM Portal, and Income Tax databases — triangulating AI extractions with live government registry data.',
    color: '#0891b2',
    bg: '#ecfeff',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    title: 'Automated Compliance Engine',
    desc: 'Requirement-by-requirement pass/fail logic with configurable thresholds. Mandatory criteria trigger hard failures; optional criteria feed the overall compliance score.',
    color: '#16a34a',
    bg: '#f0fdf4',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
      </svg>
    ),
    title: 'Risk & Compliance Scoring',
    desc: 'Quantified compliance scores per bidder with risk categorisation — High, Medium, Low — enabling procurement officers to prioritise review effort effectively.',
    color: '#d97706',
    bg: '#fffbeb',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Evidence-Based AI',
    desc: 'Every AI finding links directly to a source — PDF page, database record, or registry entry — so officers can verify, challenge or accept each conclusion.',
    color: '#1d4ed8',
    bg: '#eff6ff',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Human Review Workflow',
    desc: 'Borderline cases are automatically queued for officer review. Officers make final decisions with full AI context — AI advises, humans decide.',
    color: '#0891b2',
    bg: '#ecfeff',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Complete Audit Trail',
    desc: "Every extraction, verification and decision is timestamped and logged with actor credentials, IP address and justification — meeting CAG and RTI compliance requirements.",
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
];

export default function Landing({ onExplore }: LandingProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeReq, setActiveReq] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'failed' | 'review'>('all');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const heroIn = useInView(0.05);
  const problemIn = useInView(0.1);
  const solutionIn = useInView(0.1);
  const stepsIn = useInView(0.1);
  const capsIn = useInView(0.1);
  const previewIn = useInView(0.05);
  const officerIn = useInView(0.1);
  const ctaIn = useInView(0.1);

  const filteredReqs = REQUIREMENTS.filter(r =>
    activeTab === 'all' ? true : r.status === activeTab
  );

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#ffffff', color: '#0f172a', overflowX: 'hidden' }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(11,21,38,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#1d4ed8,#2563eb)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 15, color: '#ffffff', letterSpacing: '-0.01em' }}>GeM Compliance</span>
              <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 15, color: '#60a5fa', letterSpacing: '-0.01em' }}> Intelligence</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {NAV_LINKS.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
              >{l}</a>
            ))}
            <button onClick={onExplore} style={{
              height: 34, padding: '0 16px', borderRadius: 8, background: '#1d4ed8',
              color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = '#1e40af')}
              onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = '#1d4ed8')}
            >
              Explore Platform
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section ref={heroIn.ref} style={{
        background: 'linear-gradient(160deg, #0b1526 0%, #0f2548 55%, #0b1a3a 100%)',
        minHeight: '100vh', paddingTop: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* subtle grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        {/* accent glow */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(29,78,216,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{
          maxWidth: 1100, margin: '0 auto', padding: '80px 32px 60px',
          opacity: heroIn.visible ? 1 : 0, transform: heroIn.visible ? 'none' : 'translateY(24px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          {/* SIH badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 14px', borderRadius: 99, background: 'rgba(29,78,216,0.2)', border: '1px solid rgba(96,165,250,0.3)', color: '#93c5fd', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#60a5fa' }} />
              SIH26100 · Smart India Hackathon 2024
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(40px,6vw,72px)', lineHeight: 1.08, textAlign: 'center', color: '#fff', margin: '0 0 20px', letterSpacing: '-0.03em' }}>
            Verify Every Bid.<br />
            <span style={{ color: '#60a5fa' }}>With Evidence.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, textAlign: 'center', color: 'rgba(255,255,255,0.65)', maxWidth: 620, margin: '0 auto 36px', fontWeight: 400 }}>
            AI-powered compliance intelligence for faster, transparent and auditable GeM procurement. Every finding backed by a source. Every decision by an officer.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 52 }}>
            <button onClick={onExplore} style={{
              height: 48, padding: '0 28px', borderRadius: 10, background: '#1d4ed8',
              color: '#fff', border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 4px 24px rgba(29,78,216,0.45)',
              transition: 'background 0.15s, box-shadow 0.15s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#1e40af'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#1d4ed8'; }}
            >
              Explore Platform
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </button>
            <a href="#how-it-works" style={{
              height: 48, padding: '0 24px', borderRadius: 10,
              background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)',
              fontSize: 15, fontWeight: 600, cursor: 'pointer', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.13)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
            >
              See How It Works
            </a>
          </div>

          {/* Trust statement */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 56, flexWrap: 'wrap' }}>
            {['AI-assisted', 'Evidence-backed', 'Human decision controlled'].map((t, i) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 500 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                {t}
              </div>
            ))}
          </div>

          {/* Hero Dashboard Preview */}
          <div style={{
            background: 'rgba(255,255,255,0.04)', borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.1)',
            padding: 2,
            boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
            maxWidth: 900, margin: '0 auto',
          }}>
            {/* Browser chrome */}
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '14px 14px 0 0', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
              <div style={{ flex: 1, margin: '0 12px', height: 22, background: 'rgba(255,255,255,0.06)', borderRadius: 6, display: 'flex', alignItems: 'center', paddingLeft: 10 }}>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono' }}>gem-compliance.gov.in/verification/T-2024-0041</span>
              </div>
            </div>

            {/* Dashboard content */}
            <div style={{ background: '#0f172a', borderRadius: '0 0 14px 14px', padding: 20 }}>
              {/* Header row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 2, fontFamily: 'JetBrains Mono' }}>GEM/2024/B/4182934</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', fontFamily: 'Manrope, sans-serif' }}>Supply of ICU Ventilators — Medequip Technologies</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#fbbf24', fontSize: 10, fontWeight: 600 }}>MEDIUM RISK</span>
                  <span style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', color: '#93c5fd', fontSize: 10, fontWeight: 600 }}>UNDER EVALUATION</span>
                </div>
              </div>

              {/* KPI strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8, marginBottom: 16 }}>
                {[
                  { label: 'Compliance Score', value: '82%', color: '#f59e0b' },
                  { label: 'Requirements', value: '8 Total', color: '#93c5fd' },
                  { label: 'Verified', value: '5', color: '#4ade80' },
                  { label: 'Failed', value: '1', color: '#f87171' },
                  { label: 'Review', value: '2', color: '#fbbf24' },
                ].map((k) => (
                  <div key={k.label} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '10px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{k.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: k.color, fontFamily: 'Manrope, sans-serif' }}>{k.value}</div>
                  </div>
                ))}
              </div>

              {/* Requirement rows — abbreviated */}
              <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)' }}>
                {[
                  { id: 'R-001', label: 'Annual Turnover ≥ ₹10 Cr', status: 'failed', detail: 'Found ₹7.82 Cr — Financial Statement, Page 14' },
                  { id: 'R-002', label: 'Years in Operation ≥ 5 yrs', status: 'verified', detail: 'Found 8 years — MCA21 Registry' },
                  { id: 'R-003', label: 'ISO 13485:2016 Certification', status: 'verified', detail: 'Valid until Feb 2025 — Certificate, Page 1' },
                  { id: 'R-004', label: 'ISO 9001:2015 Certification', status: 'review', detail: 'Expires 14 Nov — borderline date' },
                  { id: 'R-005', label: 'Prior Government Supply', status: 'verified', detail: 'Found ₹3.1 Cr — Work Order WO-2022-0412' },
                ].map((r, i) => {
                  const sc = STATUS_COLORS[r.status as keyof typeof STATUS_COLORS];
                  return (
                    <div key={r.id} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px',
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                      borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'rgba(255,255,255,0.3)', width: 32 }}>{r.id}</span>
                      <span style={{ flex: 1, fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{r.label}</span>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', flex: 1 }}>{r.detail}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '1px 7px', borderRadius: 99, background: sc.bg + '22', border: `1px solid ${sc.dot}44`, color: sc.dot, fontSize: 9, fontWeight: 700 }}>
                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: sc.dot }} />{sc.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Evidence callout */}
              <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: '#f87171', fontFamily: 'JetBrains Mono' }}>FAILED · R-001</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Required ₹10.0 Cr</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                <span style={{ fontSize: 11, color: '#f87171', fontWeight: 600 }}>Found ₹7.82 Cr</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Annual Report FY2024, Page 14</span>
                <span style={{ marginLeft: 'auto', padding: '2px 8px', background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, fontSize: 9, color: '#f87171', fontWeight: 700 }}>MANDATORY FAILURE</span>
              </div>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.3)', animation: 'bounce 2s infinite' }}>
          <span style={{ fontSize: 10, letterSpacing: '0.1em', fontWeight: 500 }}>SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </section>

      {/* ── The Problem ── */}
      <section id="solution" ref={problemIn.ref} style={{ background: '#f8fafc', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: problemIn.visible ? 1 : 0, transform: problemIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 16 }}>THE PROBLEM</span>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: '0 0 16px', color: '#0f172a' }}>
              Manual verification is slow,<br />inconsistent, and impossible to audit.
            </h2>
            <p style={{ fontSize: 16, color: '#64748b', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
              GeM procurement officers spend days cross-checking bid documents against multiple portals — with no standardised process, no evidence trail, and high risk of oversight.
            </p>
          </div>

          {/* Problem flow */}
          <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, overflowX: 'auto' }}>
            {([
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                  </svg>
                ),
                title: 'Tender Documents', desc: 'Hundreds of pages of PDFs, scanned certificates and financial statements',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                ),
                title: 'Multiple Portals', desc: 'MCA21, GSTN, Income Tax, GeM — each requiring manual login and lookup',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                ),
                title: 'Manual Cross-checking', desc: 'Officers extract values by hand and compare against requirements',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                ),
                title: 'Days of Delays', desc: 'Each tender takes 3–7 days. Complex tenders with many bidders take weeks',
              },
              {
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                ),
                title: 'Human Errors', desc: 'Missed requirements, inconsistent standards, and no audit trail',
              },
            ] as { icon: React.ReactNode; title: string; desc: string }[]).map((step, i) => (
              <React.Fragment key={step.title}>
                <div style={{
                  flex: 1, minWidth: 160, padding: '28px 20px', background: '#fff',
                  border: '1px solid #e2e8f0', borderRadius: 12,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12,
                }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {step.icon}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', fontFamily: 'Manrope, sans-serif' }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>{step.desc}</div>
                </div>
                {i < 4 && (
                  <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', flexShrink: 0 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Solution ── */}
      <section style={{ background: '#0f172a', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: solutionIn.visible ? 1 : 0, transform: solutionIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }} ref={solutionIn.ref}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 16 }}>THE SOLUTION</span>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: '0 0 16px', color: '#fff' }}>
              One unified AI platform that reads,<br />verifies and explains every bid.
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', justifyContent: 'center' }}>
            {([
              {
                label: 'Tender Upload', color: '#60a5fa',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
              },
              {
                label: 'AI Extraction', color: '#a78bfa',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M8 9l2 2 4-4"/></svg>,
              },
              {
                label: 'Evidence Linking', color: '#34d399',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
              },
              {
                label: 'Compliance Check', color: '#60a5fa',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
              },
              {
                label: 'Risk Scoring', color: '#fbbf24',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
              },
              {
                label: 'Officer Review', color: '#f87171',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
              },
              {
                label: 'Decision', color: '#4ade80',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 6h14M5 12h14M5 18h14"/><circle cx="5" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="18" r="1.5" fill="currentColor" stroke="none"/></svg>,
              },
              {
                label: 'Audit Trail', color: '#94a3b8',
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
              },
            ] as { label: string; color: string; icon: React.ReactNode }[]).map((step, i) => (
              <React.Fragment key={step.label}>
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  padding: '16px 12px',
                }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `${step.color}18`, border: `1px solid ${step.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: step.color }}>
                    {step.icon}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: step.color, textAlign: 'center', maxWidth: 72 }}>{step.label}</span>
                </div>
                {i < 7 && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" ref={stepsIn.ref} style={{ background: '#fff', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: stepsIn.visible ? 1 : 0, transform: stepsIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 16 }}>HOW IT WORKS</span>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: 0, color: '#0f172a' }}>
              From tender to decision in four steps
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {[
              {
                step: '01', title: 'Understand', color: '#1d4ed8', bg: '#eff6ff',
                desc: 'Upload the tender document. The AI engine parses all pages, identifies mandatory and optional requirements, and extracts structured criteria with cited sources.',
                detail: 'NLP · OCR · Requirement parsing',
              },
              {
                step: '02', title: 'Verify', color: '#7c3aed', bg: '#f5f3ff',
                desc: "For each bidder, the system analyses submitted documents — financial statements, certificates, work orders — and cross-checks extracted values against tender requirements.",
                detail: 'Document extraction · Registry lookups',
              },
              {
                step: '03', title: 'Assess', color: '#0891b2', bg: '#ecfeff',
                desc: "The compliance engine produces a requirement-by-requirement verdict — Verified, Failed, Review or Unverified — with confidence scores and linked evidence for every finding.",
                detail: 'Compliance scoring · Risk classification',
              },
              {
                step: '04', title: 'Decide', color: '#16a34a', bg: '#f0fdf4',
                desc: "Procurement officers receive a structured review queue. They review AI findings, examine evidence, and make final decisions — with every action logged in a tamper-evident audit trail.",
                detail: 'Human decision · Audit logging',
              },
            ].map((s, i) => (
              <div key={s.step} style={{
                border: '1px solid #e2e8f0', borderRadius: 16, padding: 28, background: '#fff',
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                opacity: stepsIn.visible ? 1 : 0,
                transform: stepsIn.visible ? 'none' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 16, color: s.color }}>{s.step}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20, color: s.color, margin: '0 0 12px', letterSpacing: '-0.01em' }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.65, margin: '0 0 16px' }}>{s.desc}</p>
                <div style={{ padding: '6px 10px', background: '#f8fafc', borderRadius: 7, border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: 10, color: '#94a3b8', fontFamily: 'JetBrains Mono', letterSpacing: '0.02em' }}>{s.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Capabilities ── */}
      <section id="capabilities" ref={capsIn.ref} style={{ background: '#f8fafc', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: capsIn.visible ? 1 : 0, transform: capsIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: '#f5f3ff', border: '1px solid #ddd6fe', color: '#7c3aed', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 16 }}>CORE CAPABILITIES</span>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: 0, color: '#0f172a' }}>
              Purpose-built for GeM compliance
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {CAPABILITIES.map((c, i) => (
              <div key={c.title} style={{
                background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0',
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.2s, border-color 0.2s, transform 0.2s',
                cursor: 'default',
                opacity: capsIn.visible ? 1 : 0,
                transform: capsIn.visible ? 'none' : 'translateY(16px)',
                transitionDelay: `${i * 0.05}s`,
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = '#d1d5db';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = '#e2e8f0';
                  (e.currentTarget as HTMLDivElement).style.transform = 'none';
                }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, marginBottom: 16 }}>
                  {c.icon}
                </div>
                <h4 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 14, color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.01em' }}>{c.title}</h4>
                <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Compliance Preview ── */}
      <section id="preview" ref={previewIn.ref} style={{ background: '#fff', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: previewIn.visible ? 1 : 0, transform: previewIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: '#f0fdf4', border: '1px solid #86efac', color: '#15803d', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 16 }}>LIVE PREVIEW</span>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: '0 0 14px', color: '#0f172a' }}>
              Requirement-by-requirement verification
            </h2>
            <p style={{ fontSize: 15, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
              See exactly how GeM Compliance Intelligence verifies each bidder criterion — with evidence, confidence scores and AI-generated explanations.
            </p>
          </div>

          {/* Bidder header */}
          <div style={{ background: '#0f172a', borderRadius: '16px 16px 0 0', padding: '20px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono', marginBottom: 3 }}>BIDDER · T-2024-0041</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fff', fontFamily: 'Manrope, sans-serif' }}>Medequip Technologies Pvt. Ltd.</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2, fontFamily: 'JetBrains Mono' }}>CIN: U85110MH2016PTC284392 · GSTIN: 27AABCM1234A1Z5</div>
            </div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              {[
                { label: 'Score', value: '52', color: '#f87171' },
                { label: 'Verified', value: '5', color: '#4ade80' },
                { label: 'Failed', value: '1', color: '#f87171' },
                { label: 'Review', value: '2', color: '#fbbf24' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: 'Manrope', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ background: '#f8fafc', borderLeft: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0', padding: '12px 28px', display: 'flex', gap: 8 }}>
            {(['all', 'failed', 'review'] as const).map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                height: 28, padding: '0 12px', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 11, fontWeight: 600,
                background: activeTab === t ? '#1d4ed8' : 'transparent',
                color: activeTab === t ? '#fff' : '#64748b',
                transition: 'all 0.15s',
              }}>
                {t === 'all' ? 'All Requirements' : t === 'failed' ? '1 Failed' : '2 Review'}
              </button>
            ))}
          </div>

          {/* Requirements table */}
          <div style={{ border: '1px solid #e2e8f0', borderTop: 'none', borderRadius: '0 0 16px 16px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                  {['Req ID', 'Requirement', 'Required', 'Found', 'Status', 'Confidence', 'Source'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredReqs.map((r, i) => {
                  const active = activeReq === r.id;
                  const sc = STATUS_COLORS[r.status];
                  return (
                    <React.Fragment key={r.id}>
                      <tr
                        onClick={() => setActiveReq(active ? null : r.id)}
                        style={{
                          borderBottom: '1px solid #f1f5f9', cursor: 'pointer',
                          background: active ? '#fafbff' : i % 2 === 0 ? '#fff' : '#fafafa',
                          borderLeft: `3px solid ${active ? sc.dot : 'transparent'}`,
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => !active && ((e.currentTarget as HTMLTableRowElement).style.background = '#f8fafc')}
                        onMouseLeave={e => !active && ((e.currentTarget as HTMLTableRowElement).style.background = i % 2 === 0 ? '#fff' : '#fafafa')}
                      >
                        <td style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono', fontSize: 11, color: '#94a3b8' }}>{r.id}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <span style={{ fontSize: 13, fontWeight: 500, color: '#0f172a' }}>{r.label}</span>
                            {r.mandatory && <span style={{ fontSize: 9, fontWeight: 700, color: '#c2410c', background: '#fff7ed', border: '1px solid #fed7aa', padding: '1px 5px', borderRadius: 4 }}>MANDATORY</span>}
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono', fontSize: 12, color: '#374151', fontWeight: 600 }}>{r.required}</td>
                        <td style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 700, color: r.status === 'failed' ? '#dc2626' : r.status === 'verified' ? '#15803d' : '#92400e' }}>
                          {r.found || '—'}
                        </td>
                        <td style={{ padding: '12px 16px' }}><StatusPill status={r.status} /></td>
                        <td style={{ padding: '12px 16px', minWidth: 120 }}>
                          {r.conf > 0 ? <ConfBar value={r.conf} color={r.conf >= 90 ? '#16a34a' : r.conf >= 70 ? '#d97706' : '#dc2626'} /> : <span style={{ fontSize: 11, color: '#d1d5db' }}>—</span>}
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 11, color: '#94a3b8', maxWidth: 180 }}>
                          <span style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.note}</span>
                        </td>
                      </tr>
                      {active && (
                        <tr style={{ background: '#f0f7ff', borderBottom: '1px solid #e2e8f0' }}>
                          <td colSpan={7} style={{ padding: '14px 20px 14px 52px' }}>
                            <div style={{ display: 'flex', gap: 16 }}>
                              <div style={{ flex: 1, padding: '12px 16px', background: '#fff', borderRadius: 10, border: '1px solid #e2e8f0' }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.06em', marginBottom: 6 }}>AI EXPLANATION</div>
                                <p style={{ fontSize: 12, color: '#374151', lineHeight: 1.6, margin: 0 }}>
                                  {r.status === 'failed'
                                    ? `Revenue from Operations extracted from Annual Report FY2023-24, page 14, as ₹7,82,34,950. Three-year average: ₹7,73,06,517. Both values are below the mandatory threshold of ₹10,00,00,000. Confidence 94% — value clearly stated in audited financials.`
                                    : r.status === 'review'
                                    ? `Certificate found and validated against issuer database. However, the expiry date (14 Nov 2024) falls within the evaluation window. Manual officer confirmation required to determine if this is acceptable under tender conditions.`
                                    : `Value successfully extracted and verified against primary document and cross-referenced with ${r.note}. AI confidence high — no ambiguity detected.`}
                                </p>
                              </div>
                              <div style={{ padding: '12px 16px', background: '#fff', borderRadius: 10, border: '1px solid #e2e8f0', minWidth: 200 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.06em', marginBottom: 8 }}>EVIDENCE SOURCE</div>
                                <div style={{ fontSize: 12, color: '#374151', fontWeight: 500, marginBottom: 4 }}>{r.note}</div>
                                <button onClick={onExplore} style={{ marginTop: 8, height: 26, padding: '0 10px', borderRadius: 6, background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                                  View in Platform →
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: 'center', fontSize: 12, color: '#94a3b8', marginTop: 16 }}>Click any row to expand the AI explanation and evidence source.</p>
        </div>
      </section>

      {/* ── Built for Procurement Officers ── */}
      <section ref={officerIn.ref} style={{ background: '#0f172a', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          opacity: officerIn.visible ? 1 : 0, transform: officerIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div>
              <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 99, background: 'rgba(96,165,250,0.15)', border: '1px solid rgba(96,165,250,0.25)', color: '#93c5fd', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', marginBottom: 20 }}>FOR PROCUREMENT OFFICERS</span>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(24px,3.5vw,40px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 20px' }}>
                Designed around how<br />officers actually work
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: '0 0 32px' }}>
                GeM Compliance Intelligence doesn't replace procurement officers — it gives them superpowers. AI handles the tedious extraction and cross-checking. Officers focus on judgement, exceptions and accountability.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: '10× Faster', detail: 'Reduce per-tender verification from days to hours', color: '#60a5fa' },
                  { label: 'Full Traceability', detail: 'Every finding links to a source document or registry entry', color: '#4ade80' },
                  { label: 'Standardised Process', detail: 'Same criteria applied consistently across all bidders and tenders', color: '#a78bfa' },
                  { label: 'CAG-Ready Audit Trail', detail: 'Tamper-evident log of every extraction, check and decision', color: '#fbbf24' },
                ].map(b => (
                  <div key={b.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: b.color, marginTop: 6, flexShrink: 0 }} />
                    <div>
                      <span style={{ fontWeight: 700, color: '#fff', fontSize: 14 }}>{b.label}</span>
                      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14 }}> — {b.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { metric: '94%', label: 'AI extraction accuracy across document types' },
                { metric: '<2h', label: 'Average time from bid upload to compliance score' },
                { metric: '100%', label: 'Evidence linkage — every finding has a source' },
                { metric: '0', label: 'Undocumented decisions — all actions are logged' },
              ].map((s, i) => (
                <div key={s.metric} style={{
                  padding: 24, borderRadius: 14,
                  background: i === 0 ? '#1d4ed8' : 'rgba(255,255,255,0.04)',
                  border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 36, color: '#fff', lineHeight: 1, marginBottom: 8 }}>{s.metric}</div>
                  <div style={{ fontSize: 12, color: i === 0 ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section ref={ctaIn.ref} style={{ background: '#f8fafc', padding: '96px 32px' }}>
        <div style={{
          maxWidth: 760, margin: '0 auto', textAlign: 'center',
          opacity: ctaIn.visible ? 1 : 0, transform: ctaIn.visible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{ width: 64, height: 64, background: 'linear-gradient(135deg,#1d4ed8,#2563eb)', borderRadius: 18, margin: '0 auto 28px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(29,78,216,0.3)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.12, letterSpacing: '-0.03em', color: '#0f172a', margin: '0 0 20px' }}>
            Turn Manual Bid Verification Into<br />Intelligent Decision Support.
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Explore the full platform — 18 screens covering the complete procurement workflow from tender creation to audit trail.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={onExplore} style={{
              height: 52, padding: '0 32px', borderRadius: 12, background: '#1d4ed8',
              color: '#fff', border: 'none', fontSize: 16, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: '0 4px 24px rgba(29,78,216,0.35)',
              transition: 'background 0.15s, box-shadow 0.15s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#1e40af'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 32px rgba(29,78,216,0.45)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#1d4ed8'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 24px rgba(29,78,216,0.35)'; }}
            >
              Explore the Platform
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
          <div style={{ marginTop: 36, display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['AI-assisted decision support', 'Evidence-backed findings', 'Officer control at every step', 'Complete audit trail'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94a3b8' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#0b1526', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '48px 32px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
                <div style={{ width: 28, height: 28, background: '#1d4ed8', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                </div>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 14, color: '#fff' }}>GeM Compliance Intelligence</span>
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, maxWidth: 260, margin: '0 0 16px' }}>
                AI-powered bid compliance verification platform for transparent and auditable GeM procurement.
              </p>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ padding: '3px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }}>SIH26100</span>
                <span style={{ padding: '3px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Smart India Hackathon 2024</span>
              </div>
            </div>
            {[
              { heading: 'Platform', links: ['Dashboard', 'Tender Management', 'Compliance Engine', 'Review Queue', 'Reports', 'Audit Trail'] },
              { heading: 'Capabilities', links: ['Document AI', 'Requirement Extraction', 'Multi-Source Verify', 'Risk Scoring', 'Human Workflow'] },
              { heading: 'Resources', links: ['How It Works', 'GeM Guidelines', 'Procurement Rules', 'Technical Docs', 'Support'] },
            ].map(col => (
              <div key={col.heading}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginBottom: 14 }}>{col.heading.toUpperCase()}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.links.map(l => (
                    <button key={l} onClick={l === 'Dashboard' ? onExplore : undefined} style={{
                      background: 'none', border: 'none', padding: 0, textAlign: 'left',
                      fontSize: 12, color: 'rgba(255,255,255,0.45)', cursor: 'pointer',
                      transition: 'color 0.15s',
                    }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
                    >{l}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>© 2024 GeM Compliance Intelligence · Built for SIH26100</span>
            <div style={{ display: 'flex', gap: 16 }}>
              {['Ministry of Commerce & Industry', 'Government e-Marketplace', 'NIC'].map(p => (
                <span key={p} style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </div>
  );
}

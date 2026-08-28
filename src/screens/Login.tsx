import React, { useState } from 'react';
import { Button, Input } from '../components/ui';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 900);
  }

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Inter, sans-serif' }}>
      {/* Left — dark panel */}
      <div style={{
        width: '52%', background: '#0b1526', display: 'flex', flexDirection: 'column',
        padding: '48px 56px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Subtle grid texture */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.025,
          backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative', marginBottom: 'auto' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 2L3 6v6c0 4.5 4 8 8 9.5 4-1.5 8-5 8-9.5V6L11 2z" fill="white" fillOpacity="0.95"/>
              <path d="M7.5 11l2.5 2.5 5-5" stroke="#0b1526" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 16, color: '#fff', letterSpacing: '-0.02em' }}>BidVerify AI</div>
            <div style={{ fontSize: 11, color: '#4b5563', letterSpacing: '0.08em', textTransform: 'uppercase' }}>GeM Compliance Platform</div>
          </div>
        </div>

        {/* Hero text */}
        <div style={{ position: 'relative', marginTop: '25vh' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#3b82f6', marginBottom: 16 }}>
            SIH 2026 · Problem Statement 26100
          </div>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 40, color: '#fff', lineHeight: 1.1, letterSpacing: '-0.03em', margin: '0 0 20px' }}>
            AI-Powered Bid<br/>Compliance<br/>Verification
          </h1>
          <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.7, maxWidth: 400, margin: 0 }}>
            Automated requirement extraction, evidence-based document analysis, and risk-weighted compliance scoring for GeM procurement tenders.
          </p>
        </div>

        {/* Feature list */}
        <div style={{ position: 'relative', marginTop: 48 }}>
          {[
            ['AI extracts eligibility criteria from tender PDFs automatically'],
            ['Document-level evidence with exact page citations'],
            ['Cross-references MCA21, GSTN, and GeM debarred lists'],
            ['Full timestamped audit trail for every officer decision'],
          ].map(([f]) => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 18, height: 18, borderRadius: 5, background: 'rgba(29,78,216,0.3)', border: '1px solid rgba(59,130,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 5-5" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.5 }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Bottom badges */}
        <div style={{ position: 'relative', marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 8, alignItems: 'center' }}>
          {['NIC', 'GeM Portal', 'MEITY', 'MCA21'].map(b => (
            <span key={b} style={{ fontSize: 10, fontWeight: 700, color: '#4b5563', padding: '3px 8px', borderRadius: 5, border: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.05em' }}>{b}</span>
          ))}
          <span style={{ fontSize: 11, color: '#374151', marginLeft: 4 }}>Integrated data sources</span>
        </div>
      </div>

      {/* Right — form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f5f7', padding: 40 }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 26, color: '#111827', margin: '0 0 6px', letterSpacing: '-0.03em' }}>Sign in</h2>
            <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>Access the procurement compliance portal</p>
          </div>

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Input
              label="Employee ID / Email"
              type="email"
              defaultValue="rajesh.kumar@meity.gov.in"
              placeholder="officer@ministry.gov.in"
            />
            <Input
              label="Password"
              type="password"
              defaultValue="••••••••••"
              placeholder="Password"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked style={{ width: 13, height: 13 }} />
                Keep me signed in
              </label>
              <a href="#" style={{ color: '#1d4ed8', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
            </div>
            <Button variant="primary" size="lg" fullWidth loading={loading} type="submit">
              {loading ? 'Authenticating…' : 'Sign in to Dashboard'}
            </Button>
          </form>

          <div style={{ margin: '24px 0', position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
            <span style={{ fontSize: 11, color: '#9ca3af', whiteSpace: 'nowrap' }}>or continue with</span>
            <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
          </div>

          <button
            onClick={submit}
            style={{
              width: '100%', height: 40, borderRadius: 9, border: '1px solid #e5e7eb',
              background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, fontSize: 13, fontWeight: 500, color: '#374151',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="6.5" height="6.5" rx="1" fill="#1d4ed8"/>
              <rect x="8.5" y="1" width="6.5" height="6.5" rx="1" fill="#0f172a"/>
              <rect x="1" y="8.5" width="6.5" height="6.5" rx="1" fill="#16a34a"/>
              <rect x="8.5" y="8.5" width="6.5" height="6.5" rx="1" fill="#f59e0b"/>
            </svg>
            Continue with NIC SSO
          </button>

          <p style={{ marginTop: 28, fontSize: 11, color: '#9ca3af', textAlign: 'center', lineHeight: 1.6 }}>
            Protected under IT Act 2000. Authorised personnel only.<br/>All activity is logged and audited.
          </p>
        </div>
      </div>
    </div>
  );
}

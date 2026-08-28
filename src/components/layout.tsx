import React, { ReactNode, useState } from 'react';
import type { Screen } from '../data';

interface LayoutProps {
  screen: Screen;
  setScreen: (s: Screen) => void;
  children: ReactNode;
  onLogout?: () => void;
  onGoHome?: () => void;
}

type NavItem = { id: Screen; label: string; icon: ReactNode };

const sections: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Procurement',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <IcoDash /> },
      { id: 'tenders', label: 'Tenders', icon: <IcoTender /> },
      { id: 'documents', label: 'Documents', icon: <IcoDoc /> },
    ],
  },
  {
    heading: 'Verification',
    items: [
      { id: 'compliance-verification', label: 'Compliance', icon: <IcoShield /> },
      { id: 'review-queue', label: 'Review Queue', icon: <IcoQueue /> },
    ],
  },
  {
    heading: 'Reporting',
    items: [
      { id: 'audit-trail', label: 'Audit Trail', icon: <IcoAudit /> },
      { id: 'reports', label: 'Reports', icon: <IcoReport /> },
    ],
  },
  {
    heading: 'Admin',
    items: [
      { id: 'settings', label: 'Settings', icon: <IcoSettings /> },
    ],
  },
];

export default function Layout({ screen, setScreen, children, onLogout, onGoHome }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f4f5f7' }}>
      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col flex-shrink-0 overflow-hidden transition-all duration-200"
        style={{
          width: collapsed ? 56 : 220,
          background: '#0b1526',
          borderRight: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 flex-shrink-0"
          onClick={onGoHome}
          style={{ height: 56, padding: collapsed ? '0 14px' : '0 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: onGoHome ? 'pointer' : 'default' }}
        >
          <div className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#1d4ed8' }}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 1L1.5 4v4c0 3.5 3 6 6 7 3-1 6-3.5 6-7V4L7.5 1z" fill="white" fillOpacity="0.95"/>
              <path d="M5 7.5l2 2 3.5-3.5" stroke="#0b1526" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {!collapsed && (
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 13, color: '#fff', letterSpacing: '-0.02em' }}>BidVerify</div>
              <div style={{ fontSize: 10, color: '#4b5563', marginTop: 2, letterSpacing: '0.04em' }}>AI COMPLIANCE</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 no-scrollbar overflow-y-auto" style={{ padding: '12px 8px' }}>
          {sections.map((sec) => (
            <div key={sec.heading} style={{ marginBottom: 20 }}>
              {!collapsed && (
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', color: '#374151', textTransform: 'uppercase', padding: '0 8px', marginBottom: 4 }}>
                  {sec.heading}
                </div>
              )}
              {sec.items.map((item) => {
                const active = screen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setScreen(item.id)}
                    title={collapsed ? item.label : undefined}
                    className="w-full flex items-center transition-colors"
                    style={{
                      gap: 9,
                      padding: collapsed ? '8px 0' : '7px 9px',
                      borderRadius: 8,
                      marginBottom: 1,
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      background: active ? 'rgba(29,78,216,0.18)' : 'transparent',
                      color: active ? '#60a5fa' : '#6b7280',
                      cursor: 'pointer',
                      border: 'none',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 12.5,
                      fontWeight: active ? 600 : 400,
                    }}
                    onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                    onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    {!collapsed && <span>{item.label}</span>}
                    {!collapsed && active && (
                      <span className="ml-auto w-1 h-1 rounded-full" style={{ background: '#3b82f6' }} />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom user area */}
        <div className="flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '10px 8px' }}>
          {!collapsed && (
            <div className="flex items-center gap-2.5" style={{ padding: '6px 8px', marginBottom: 6 }}>
              <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#1d4ed8', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 11, color: '#fff' }}>
                RK
              </div>
              <div className="flex-1 overflow-hidden">
                <div style={{ fontSize: 12, fontWeight: 500, color: '#e5e7eb', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Rajesh Kumar</div>
                <div style={{ fontSize: 10, color: '#4b5563', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sr. Procurement Officer</div>
              </div>
              {onLogout && (
                <button onClick={onLogout} style={{ color: '#4b5563', background: 'none', border: 'none', cursor: 'pointer', padding: 2 }} title="Sign out">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M5 1.5H2.5A1.5 1.5 0 001 3v7a1.5 1.5 0 001.5 1.5H5M9 9.5l2.5-3L9 3.5M11.5 6.5H5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
            </div>
          )}
          <button
            onClick={() => setCollapsed(c => !c)}
            className="flex items-center justify-center transition-colors"
            style={{ width: collapsed ? '100%' : 28, height: 28, borderRadius: 7, background: 'none', border: 'none', color: '#4b5563', cursor: 'pointer' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'none')}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d={collapsed ? 'M5 3l4 4-4 4' : 'M9 3L5 7l4 4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Topbar */}
        <header
          className="flex-shrink-0 flex items-center justify-between"
          style={{ height: 56, background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0 24px' }}
        >
          <Breadcrumb screen={screen} setScreen={setScreen} />
          <div className="flex items-center gap-3">
            <button
              className="relative flex items-center justify-center transition-colors"
              style={{ width: 32, height: 32, borderRadius: 8, background: 'none', border: '1px solid #e5e7eb', color: '#6b7280', cursor: 'pointer' }}
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 2a4 4 0 014 4c0 2.5.5 3.5 1.5 4.5h-11c1-1 1.5-2 1.5-4.5a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 12.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.3"/></svg>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: '#ef4444' }} />
            </button>
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#eff6ff', border: '1.5px solid #bfdbfe', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 11, color: '#1d4ed8' }}>
              RK
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

function Breadcrumb({ screen, setScreen }: { screen: Screen; setScreen: (s: Screen) => void }) {
  type Crumb = { label: string; screen?: Screen };
  const map: Partial<Record<Screen, Crumb[]>> = {
    dashboard: [{ label: 'Dashboard' }],
    tenders: [{ label: 'Tenders' }],
    'create-tender': [{ label: 'Tenders', screen: 'tenders' }, { label: 'Create Tender' }],
    'requirement-extraction': [{ label: 'Tenders', screen: 'tenders' }, { label: 'T-2024-0041', screen: 'tender-details' }, { label: 'Requirements' }],
    'tender-details': [{ label: 'Tenders', screen: 'tenders' }, { label: 'T-2024-0041' }],
    'bidder-profile': [{ label: 'Tenders', screen: 'tenders' }, { label: 'T-2024-0041', screen: 'tender-details' }, { label: 'Medequip Technologies' }],
    documents: [{ label: 'Documents' }],
    'document-viewer': [{ label: 'Documents', screen: 'documents' }, { label: 'Annual Report FY24' }],
    'compliance-verification': [{ label: 'T-2024-0041', screen: 'tender-details' }, { label: 'Compliance Verification' }],
    'review-queue': [{ label: 'Review Queue' }],
    'manual-review': [{ label: 'Review Queue', screen: 'review-queue' }, { label: 'RQ-001 Manual Review' }],
    'final-decision': [{ label: 'Review Queue', screen: 'review-queue' }, { label: 'Final Decision' }],
    'audit-trail': [{ label: 'Audit Trail' }],
    reports: [{ label: 'Reports' }],
    settings: [{ label: 'Settings' }],
  };
  const crumbs = map[screen] || [{ label: screen }];
  return (
    <div className="flex items-center gap-1.5" style={{ fontSize: 13 }}>
      {crumbs.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{ color: '#d1d5db' }}>/</span>}
          {c.screen ? (
            <button onClick={() => setScreen(c.screen!)} style={{ color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit', fontSize: 'inherit' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#1d4ed8')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6b7280')}>
              {c.label}
            </button>
          ) : (
            <span style={{ color: i === crumbs.length - 1 ? '#111827' : '#6b7280', fontWeight: i === crumbs.length - 1 ? 500 : 400 }}>{c.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Nav icons ──────────────────────────────────────────────────────────────────
function IcoDash() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3"/></svg>; }
function IcoTender() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="1" width="10" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M4.5 4.5h5M4.5 7h5M4.5 9.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>; }
function IcoDoc() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8 1H3.5A1.5 1.5 0 002 2.5v9A1.5 1.5 0 003.5 13h7A1.5 1.5 0 0012 11.5V5L8 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M8 1v4h4M4.5 7.5h5M4.5 10h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>; }
function IcoShield() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L1.5 3.5v4C1.5 10.5 4 12.5 7 13.5c3-1 5.5-3 5.5-6v-4L7 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>; }
function IcoQueue() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 4.5v3l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function IcoAudit() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4h10M2 7h7M2 10h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>; }
function IcoReport() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 10.5l2.5-3.5 2.5 2L10 4l2 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function IcoSettings() { return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M7 1.5v1M7 11.5v1M1.5 7h1M11.5 7h1M3 3l.7.7M10.3 10.3l.7.7M3 11l.7-.7M10.3 3.7l.7-.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>; }

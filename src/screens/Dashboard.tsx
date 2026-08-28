import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, Button, StatusBadge, ScoreRing, IcoPlus, IcoChevron } from '../components/ui';
import { complianceChartData, riskDistribution, TENDERS, BIDDERS } from '../data';
import type { Screen } from '../data';

const activity = [
  { time: '2m ago',  text: 'Medequip Technologies disqualified', tender: 'T-2024-0041', type: 'failed'    as const },
  { time: '18m ago', text: 'ISO cert expiry flagged for review',  tender: 'T-2024-0041', type: 'review'    as const },
  { time: '1h ago',  text: 'Healthtech Solutions qualified',      tender: 'T-2024-0041', type: 'verified'  as const },
  { time: '2h ago',  text: 'AI processing complete — 7 bidders',  tender: 'T-2024-0041', type: 'verified'  as const },
  { time: '3h ago',  text: 'T-2024-0022 draft created',           tender: 'T-2024-0022', type: 'unverified'as const },
];

const dot: Record<string, string> = { verified: '#22c55e', failed: '#ef4444', review: '#f59e0b', unverified: '#9ca3af' };

export default function Dashboard({ setScreen }: { setScreen: (s: Screen) => void }) {
  return (
    <div style={{ padding: 24 }}>
      {/* ── Top strip: dark header ───────────────────────────────────────────── */}
      <div style={{
        background: '#0b1526', borderRadius: 16, padding: '28px 32px',
        marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 32, flexWrap: 'wrap',
      }}>
        <div style={{ flex: '0 0 auto' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4b5563', marginBottom: 6 }}>
            BidVerify AI · GeM Procurement
          </div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Compliance Dashboard
          </div>
          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 6 }}>Monday, 12 November 2024</div>
        </div>

        {/* big KPIs inside the dark band */}
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          {[
            { n: '14',   l: 'Active Tenders',   accent: '#60a5fa' },
            { n: '79%',  l: 'Compliance Rate',  accent: '#34d399' },
            { n: '7',    l: 'Pending Reviews',  accent: '#fbbf24' },
            { n: '47',   l: 'Total Bidders',    accent: '#a78bfa' },
          ].map(k => (
            <div key={k.l} style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 32, color: k.accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{k.n}</div>
              <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4, letterSpacing: '0.02em' }}>{k.l}</div>
            </div>
          ))}
        </div>

        <Button variant="primary" size="md" icon={<IcoPlus />} onClick={() => setScreen('create-tender')} style={{ flexShrink: 0 }}>
          New Tender
        </Button>
      </div>

      {/* ── Content row 1: chart + review queue + activity ────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, marginBottom: 16 }}>

        {/* Compliance trend */}
        <Card padding={false}>
          <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 14, color: '#111827' }}>Compliance Outcomes</div>
              <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>6-month trend — % of bids by result</div>
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11 }}>
              {[['#22c55e', 'Verified'], ['#f59e0b', 'Review'], ['#ef4444', 'Failed']].map(([c, l]) => (
                <div key={l as string} style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#6b7280' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: c as string, display: 'inline-block' }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={complianceChartData} margin={{ top: 8, right: 20, bottom: 8, left: 0 }}>
              <defs>
                {[['gV','#22c55e'],['gR','#f59e0b'],['gF','#ef4444']].map(([id, c]) => (
                  <linearGradient key={id as string} id={id as string} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c as string} stopOpacity={0.14}/>
                    <stop offset="95%" stopColor={c as string} stopOpacity={0}/>
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#f3f4f6" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" width={36}/>
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }}/>
              <Area type="monotone" dataKey="verified" stroke="#22c55e" fill="url(#gV)" strokeWidth={2} name="Verified" dot={false}/>
              <Area type="monotone" dataKey="review"   stroke="#f59e0b" fill="url(#gR)" strokeWidth={2} name="Review"   dot={false}/>
              <Area type="monotone" dataKey="failed"   stroke="#ef4444" fill="url(#gF)" strokeWidth={2} name="Failed"   dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Risk donut + activity stacked */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card padding={false}>
            <div style={{ padding: '14px 16px 4px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827' }}>
              Risk Distribution
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, padding: '4px 16px 14px' }}>
              <PieChart width={90} height={90}>
                <Pie data={riskDistribution} cx={40} cy={40} innerRadius={26} outerRadius={42} dataKey="value" paddingAngle={3} startAngle={90} endAngle={-270}>
                  {riskDistribution.map((e, i) => <Cell key={i} fill={e.color}/>)}
                </Pie>
              </PieChart>
              <div style={{ flex: 1, paddingLeft: 8 }}>
                {riskDistribution.map(r => (
                  <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6b7280' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, display: 'inline-block' }}/>
                      {r.name.replace(' Risk', '')}
                    </div>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827' }}>{r.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card padding={false} style={{ flex: 1 }}>
            <div style={{ padding: '14px 16px 8px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827' }}>Activity</div>
            {activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 16px', borderTop: i === 0 ? 'none' : '1px solid #f9fafb' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot[a.type], flexShrink: 0, marginTop: 4 }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: '#374151', fontWeight: 500, lineHeight: 1.3 }}>{a.text}</div>
                  <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>{a.tender} · {a.time}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* ── Content row 2: pending reviews + bidder snapshots ─────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 16, marginBottom: 16 }}>
        {/* Pending reviews */}
        <Card padding={false}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 10px' }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827' }}>Pending Reviews</div>
            <Button variant="ghost" size="xs" onClick={() => setScreen('review-queue')}>View all <IcoChevron/></Button>
          </div>
          {[
            { id: 'RQ-001', bidder: 'Medequip Technologies', issue: 'Turnover below threshold', pri: 'HIGH',   priC: '#ef4444', priBg: '#fef2f2' },
            { id: 'RQ-002', bidder: 'Apex Medical Devices',  issue: 'ISO cert expiry ambiguous', pri: 'MED', priC: '#b45309', priBg: '#fffbeb' },
            { id: 'RQ-003', bidder: 'SurgiCare Instruments', issue: 'Work order date unclear',  pri: 'LOW',   priC: '#15803d', priBg: '#f0fdf4' },
          ].map((r, i) => (
            <div
              key={r.id}
              onClick={() => setScreen('manual-review')}
              style={{ padding: '10px 16px', borderTop: '1px solid #f9fafb', cursor: 'pointer', transition: 'background 0.1s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{r.bidder}</div>
                  <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{r.issue}</div>
                  <div style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace', marginTop: 3 }}>T-2024-0041</div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 99, background: r.priBg, color: r.priC, flexShrink: 0 }}>{r.pri}</span>
              </div>
            </div>
          ))}
          <div style={{ padding: '10px 16px', borderTop: '1px solid #f3f4f6' }}>
            <Button variant="primary" size="sm" fullWidth onClick={() => setScreen('review-queue')}>Open Review Queue</Button>
          </div>
        </Card>

        {/* Active tenders table */}
        <Card padding={false}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 0' }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827' }}>Recent Tenders</div>
            <Button variant="ghost" size="xs" onClick={() => setScreen('tenders')}>All tenders <IcoChevron/></Button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['ID', 'Title', 'Department', 'Value', 'Bidders', 'Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', background: '#fafafa', borderBottom: '1px solid #f3f4f6', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TENDERS.slice(0, 5).map((t, i) => (
                  <tr
                    key={t.id}
                    onClick={() => setScreen('tender-details')}
                    style={{ cursor: 'pointer', transition: 'background 0.1s', borderBottom: '1px solid #f9fafb' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#fafafa')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '11px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#1d4ed8', fontWeight: 500 }}>{t.id}</td>
                    <td style={{ padding: '11px 16px', maxWidth: 240 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</div>
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: 12, color: '#6b7280', maxWidth: 160 }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.department}</div>
                    </td>
                    <td style={{ padding: '11px 16px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827', whiteSpace: 'nowrap' }}>{t.value}</td>
                    <td style={{ padding: '11px 16px', fontSize: 13, color: '#374151' }}>{t.bidders}</td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: '2px 9px', borderRadius: 99,
                        background: t.status === 'evaluation' ? '#fffbeb' : t.status === 'active' ? '#f0fdf4' : t.status === 'closed' ? '#f9fafb' : '#eff6ff',
                        color: t.status === 'evaluation' ? '#b45309' : t.status === 'active' ? '#15803d' : t.status === 'closed' ? '#6b7280' : '#1d4ed8',
                        border: `1px solid ${t.status === 'evaluation' ? '#fcd34d' : t.status === 'active' ? '#86efac' : t.status === 'closed' ? '#e5e7eb' : '#93c5fd'}`,
                      }}>
                        {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

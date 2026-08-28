import React, { useState } from 'react';
import { Card, Button, Input, Select, IcoSearch, IcoPlus } from '../components/ui';
import { TENDERS } from '../data';
import type { Screen, TenderStatus } from '../data';

const SCOL: Record<TenderStatus, { bg: string; color: string; border: string }> = {
  evaluation: { bg: '#fffbeb', color: '#b45309', border: '#fcd34d' },
  active:     { bg: '#f0fdf4', color: '#15803d', border: '#86efac' },
  closed:     { bg: '#f9fafb', color: '#6b7280', border: '#e5e7eb' },
  draft:      { bg: '#eff6ff', color: '#1d4ed8', border: '#93c5fd' },
};

export default function Tenders({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const filtered = TENDERS.filter(t => {
    if (status !== 'all' && t.status !== status) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22, color: '#111827', letterSpacing: '-0.02em' }}>Tenders</div>
          <div style={{ fontSize: 13, color: '#9ca3af', marginTop: 3 }}>{TENDERS.length} tenders registered</div>
        </div>
        <Button variant="primary" size="md" icon={<IcoPlus />} onClick={() => setScreen('create-tender')}>New Tender</Button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { l: 'Total', n: TENDERS.length, c: '#111827' },
          { l: 'In Evaluation', n: TENDERS.filter(t => t.status === 'evaluation').length, c: '#b45309' },
          { l: 'Active', n: TENDERS.filter(t => t.status === 'active').length, c: '#15803d' },
          { l: 'Closed', n: TENDERS.filter(t => t.status === 'closed').length, c: '#6b7280' },
        ].map(s => (
          <Card key={s.l}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{s.l}</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 28, color: s.c, letterSpacing: '-0.03em', lineHeight: 1 }}>{s.n}</div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <Input placeholder="Search by ID or title…" value={search} onChange={e => setSearch(e.target.value)} leftEl={<IcoSearch />} />
        </div>
        <Select value={status} onChange={e => setStatus(e.target.value)} style={{ width: 160 }}>
          <option value="all">All Statuses</option>
          <option value="evaluation">Evaluation</option>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </Select>
      </div>

      {/* Table */}
      <Card padding={false}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Tender ID', 'Title', 'Department', 'Category', 'Value', 'Deadline', 'Bidders', 'Status', ''].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', background: '#fafafa', borderBottom: '1px solid #f3f4f6', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => (
                <tr
                  key={t.id}
                  onClick={() => setScreen('tender-details')}
                  style={{ cursor: 'pointer', borderBottom: '1px solid #f9fafb', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#fafafa')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '13px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#1d4ed8', fontWeight: 500, whiteSpace: 'nowrap' }}>{t.id}</td>
                  <td style={{ padding: '13px 16px', maxWidth: 280 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>{t.gemId}</div>
                  </td>
                  <td style={{ padding: '13px 16px', fontSize: 12, color: '#6b7280', maxWidth: 180 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.department}</div>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{ fontSize: 11, fontWeight: 500, background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: 6 }}>{t.category}</span>
                  </td>
                  <td style={{ padding: '13px 16px', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 13, color: '#111827', whiteSpace: 'nowrap' }}>{t.value}</td>
                  <td style={{ padding: '13px 16px', fontSize: 12, color: '#6b7280', whiteSpace: 'nowrap' }}>{t.deadline}</td>
                  <td style={{ padding: '13px 16px', fontSize: 13, color: '#374151', fontWeight: 600 }}>{t.bidders}</td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{ ...SCOL[t.status], fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 99, border: `1px solid ${SCOL[t.status].border}` }}>
                      {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                    </span>
                  </td>
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{ fontSize: 12, color: '#9ca3af' }}>→</span>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan={9} style={{ padding: '40px 16px', textAlign: 'center', fontSize: 13, color: '#9ca3af' }}>No tenders match your filters</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#9ca3af' }}>Showing {filtered.length} of {TENDERS.length}</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {['Prev', '1', '2', 'Next'].map(p => (
              <button key={p} style={{ height: 28, minWidth: 28, padding: '0 8px', borderRadius: 6, border: '1px solid #e5e7eb', background: p === '1' ? '#eff6ff' : '#fff', color: p === '1' ? '#1d4ed8' : '#6b7280', fontSize: 12, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>{p}</button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

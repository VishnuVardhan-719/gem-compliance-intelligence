import React, { useState } from 'react';
import { Card, Button, StatusBadge, Input, Select } from '../components/ui';
import type { Screen } from '../data';

const reviews = [
  {
    id: 'RQ-001',
    priority: 'high',
    bidder: 'Medequip Technologies Pvt. Ltd.',
    tender: 'T-2024-0041',
    issue: 'Turnover below mandatory threshold',
    detail: 'R-001: Extracted ₹7.82 Cr vs Required ₹10 Cr. Mandatory criterion.',
    assignee: 'Rajesh Kumar',
    due: '12 Nov 2024',
    age: '2h',
    aiScore: 52,
    status: 'failed' as const,
  },
  {
    id: 'RQ-002',
    priority: 'medium',
    bidder: 'Apex Medical Devices Pvt. Ltd.',
    tender: 'T-2024-0041',
    issue: 'ISO certificate expiry ambiguous',
    detail: 'R-004: Certificate expires 14 Nov 2024. May be within evaluation window.',
    assignee: 'Priya Sharma',
    due: '13 Nov 2024',
    age: '4h',
    aiScore: 74,
    status: 'review' as const,
  },
  {
    id: 'RQ-003',
    priority: 'medium',
    bidder: 'SurgiCare Instruments Co.',
    tender: 'T-2024-0041',
    issue: 'Work order date ambiguity',
    detail: 'R-005: Work order from 2019 — date legibility issue on page 8.',
    assignee: 'Unassigned',
    due: '14 Nov 2024',
    age: '6h',
    aiScore: 88,
    status: 'review' as const,
  },
  {
    id: 'RQ-004',
    priority: 'low',
    bidder: 'Healthtech Solutions India Ltd.',
    tender: 'T-2024-0038',
    issue: 'Subsidiary financial consolidation',
    detail: 'R-001: Subsidiary turnover included — needs interpretation.',
    assignee: 'Vikram Nair',
    due: '15 Nov 2024',
    age: '1d',
    aiScore: 91,
    status: 'review' as const,
  },
  {
    id: 'RQ-005',
    priority: 'low',
    bidder: 'BharatSurgi Instruments Ltd.',
    tender: 'T-2024-0031',
    issue: 'GST registration state mismatch',
    detail: 'R-006: GST number state code vs registered office state differ.',
    assignee: 'Priya Sharma',
    due: '16 Nov 2024',
    age: '2d',
    aiScore: 82,
    status: 'review' as const,
  },
];

const priorityStyle: Record<string, string> = {
  high: 'bg-[#fef2f2] text-[#dc2626] border-[#fecaca]',
  medium: 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
  low: 'bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0]',
};

export default function ReviewQueue({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [filter, setFilter] = useState('all');

  const filtered = reviews.filter(r => filter === 'all' || r.priority === filter);

  return (
    <div className="p-6 max-w-[1100px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Review Queue</h1>
          <p className="text-sm text-[#64748b] mt-0.5">{reviews.length} cases pending officer decision</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Assign Selected</Button>
          <Button variant="primary" size="sm">Bulk Decision</Button>
        </div>
      </div>

      {/* Priority stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Total Pending', count: reviews.length, color: 'text-[#0f172a]' },
          { label: 'High Priority', count: reviews.filter(r => r.priority === 'high').length, color: 'text-[#dc2626]' },
          { label: 'Medium Priority', count: reviews.filter(r => r.priority === 'medium').length, color: 'text-[#d97706]' },
          { label: 'Low Priority', count: reviews.filter(r => r.priority === 'low').length, color: 'text-[#16a34a]' },
        ].map((s) => (
          <Card key={s.label}>
            <p className="text-xs text-[#64748b]">{s.label}</p>
            <p className={`font-display text-2xl font-bold mt-0.5 ${s.color}`}>{s.count}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {['all', 'high', 'medium', 'low'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${filter === f ? 'bg-[#1d4ed8] text-white border-[#1d4ed8]' : 'bg-white text-[#64748b] border-[#e2e8f0] hover:bg-[#f8fafc]'}`}
          >
            {f === 'all' ? 'All Cases' : f.charAt(0).toUpperCase() + f.slice(1) + ' Priority'}
          </button>
        ))}
        <div className="flex-1" />
        <Button variant="secondary" size="sm">Filter</Button>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.map((r) => (
          <Card key={r.id} padding={false}>
            <div className="p-4 flex items-start gap-4">
              <div className="flex-shrink-0 mt-0.5">
                <div className={`w-2 h-2 rounded-full mt-1.5 ${r.priority === 'high' ? 'bg-[#dc2626]' : r.priority === 'medium' ? 'bg-[#d97706]' : 'bg-[#16a34a]'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-xs text-[#94a3b8]">{r.id}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${priorityStyle[r.priority]}`}>{r.priority.toUpperCase()}</span>
                      <StatusBadge status={r.status} size="xs" />
                    </div>
                    <p className="text-sm font-semibold text-[#0f172a]">{r.bidder}</p>
                    <p className="text-xs font-medium text-[#dc2626] mt-0.5">{r.issue}</p>
                    <p className="text-xs text-[#64748b] mt-0.5">{r.detail}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="text-xs text-[#94a3b8] mb-1">AI Score</div>
                    <div className={`font-display text-lg font-bold ${r.aiScore < 60 ? 'text-[#dc2626]' : r.aiScore < 75 ? 'text-[#d97706]' : 'text-[#16a34a]'}`}>{r.aiScore}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-4 text-xs text-[#94a3b8]">
                    <span className="font-mono">{r.tender}</span>
                    <span>Assignee: <span className="font-medium text-[#374151]">{r.assignee}</span></span>
                    <span>Due: {r.due}</span>
                    <span>Age: {r.age}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <Button variant="secondary" size="xs" onClick={() => setScreen('manual-review')}>Review</Button>
                    <Button variant="ghost" size="xs">Reassign</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

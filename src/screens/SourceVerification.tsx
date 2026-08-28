import React from 'react';
import { Card, Button, StatusBadge, Tag } from '../components/ui';
import type { Screen } from '../data';

const comparisons = [
  {
    field: 'Revenue from Operations (FY2023-24)',
    submitted: '₹7,82,34,950',
    authoritative: '₹7.8–8.2 Cr range',
    source: 'MCA21 Company Registry',
    match: 'match' as const,
    confidence: 92,
    note: 'Submitted value falls within MCA21 declared range. Consistent.',
  },
  {
    field: 'Aggregate GST Turnover (FY2023-24)',
    submitted: '₹7,82,34,950',
    authoritative: '₹8,02,41,200',
    source: 'GSTN Annual Returns (GSTR-9)',
    match: 'mismatch' as const,
    confidence: 87,
    note: 'GST turnover (₹8.02 Cr) is ₹20 Lakh higher than declared revenue. Difference may indicate exempt/non-taxable supplies.',
  },
  {
    field: 'GSTIN Status',
    submitted: '27AABCM1234A1Z5 — Active',
    authoritative: 'Active — Regular Taxpayer',
    source: 'GSTN Portal (Real-time)',
    match: 'match' as const,
    confidence: 99,
    note: 'GSTIN verified as active regular taxpayer. No suspension or cancellation.',
  },
  {
    field: 'Company Status',
    submitted: 'Active / Operational',
    authoritative: 'Active — AGM Compliant',
    source: 'MCA21 ROC Records',
    match: 'match' as const,
    confidence: 99,
    note: 'Company is active and compliant with ROC filings up to FY2024.',
  },
  {
    field: 'Director Details',
    submitted: '3 Directors',
    authoritative: '3 Directors (as per MCA)',
    source: 'MCA21 DIN Registry',
    match: 'match' as const,
    confidence: 97,
    note: 'Director count and DINs match MCA21 records.',
  },
  {
    field: 'Blacklisting Status',
    submitted: 'Not Blacklisted (Self Declaration)',
    authoritative: 'No record found',
    source: 'GeM Debarred Vendor List + CPWD',
    match: 'match' as const,
    confidence: 99,
    note: 'No blacklisting or debarment records found in GeM, CPWD, or CVC databases.',
  },
];

const matchStyle = {
  match: 'bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0]',
  mismatch: 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
  fail: 'bg-[#fef2f2] text-[#dc2626] border-[#fecaca]',
};

export default function SourceVerification({ setScreen }: { setScreen: (s: Screen) => void }) {
  return (
    <div className="p-6 max-w-[1000px]">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Source Verification</h1>
          <p className="text-sm text-[#64748b] mt-0.5">Medequip Technologies — Submitted vs Authoritative Data</p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => setScreen('compliance-verification')}>← Back to Compliance</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <Card><p className="text-xs text-[#64748b]">Checks Performed</p><p className="font-display text-2xl font-bold text-[#0f172a] mt-0.5">{comparisons.length}</p></Card>
        <Card><p className="text-xs text-[#64748b]">Consistent</p><p className="font-display text-2xl font-bold text-[#16a34a] mt-0.5">{comparisons.filter(c => c.match === 'match').length}</p></Card>
        <Card><p className="text-xs text-[#64748b]">Discrepancies</p><p className="font-display text-2xl font-bold text-[#d97706] mt-0.5">{comparisons.filter(c => c.match === 'mismatch').length}</p></Card>
      </div>

      <Card padding={false}>
        <div className="px-4 py-3 border-b border-[#e2e8f0] bg-[#f8fafc]">
          <p className="text-xs font-semibold text-[#64748b] uppercase tracking-wide">Data Comparison — Submitted vs Authoritative</p>
        </div>
        <div className="divide-y divide-[#f9fafb]">
          {comparisons.map((c, i) => (
            <div key={i} className="px-5 py-4">
              <div className="flex items-start justify-between gap-4 mb-2">
                <p className="text-xs font-semibold text-[#374151]">{c.field}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${matchStyle[c.match]}`}>
                  {c.match === 'match' ? '✓ CONSISTENT' : '⚠ DISCREPANCY'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div className="p-2.5 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
                  <p className="text-[10px] text-[#94a3b8] mb-0.5">Submitted by Bidder</p>
                  <p className="text-xs font-semibold font-mono text-[#0f172a]">{c.submitted}</p>
                </div>
                <div className={`p-2.5 rounded-lg border ${c.match === 'match' ? 'bg-[#f0fdf4] border-[#bbf7d0]' : 'bg-[#fffbeb] border-[#fde68a]'}`}>
                  <p className="text-[10px] text-[#94a3b8] mb-0.5">{c.source}</p>
                  <p className={`text-xs font-semibold font-mono ${c.match === 'match' ? 'text-[#16a34a]' : 'text-[#d97706]'}`}>{c.authoritative}</p>
                </div>
              </div>
              <p className="text-xs text-[#64748b]">{c.note}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

import React, { useState } from 'react';
import { Card, Button, StatusBadge, ConfBar, Alert } from '../components/ui';
import type { Screen } from '../data';

export default function ManualReview({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [decision, setDecision] = useState<'uphold' | 'override' | null>(null);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function submit() {
    if (!decision || !notes.trim()) return;
    setSubmitted(true);
    setTimeout(() => setScreen('final-decision'), 800);
  }

  return (
    <div className="p-6 max-w-[960px]">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
            <button onClick={() => setScreen('review-queue')} className="hover:text-[#1d4ed8]">Review Queue</button>
            <span>›</span>
            <span className="text-[#0f172a] font-medium">Manual Review — RQ-001</span>
          </div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Manual Review</h1>
          <p className="text-sm text-[#64748b] mt-0.5">Medequip Technologies · R-001: Annual Turnover · T-2024-0041</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] px-3 py-1.5 rounded-lg font-medium">
          HIGH PRIORITY
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Left — Evidence */}
        <div className="space-y-4">
          {/* Requirement */}
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">Requirement</p>
            <p className="text-sm font-semibold text-[#0f172a] mb-2">Minimum Annual Turnover (3-year average)</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
                <p className="text-[10px] text-[#94a3b8]">Required</p>
                <p className="text-sm font-bold text-[#374151] font-mono">≥ ₹10.0 Crore</p>
              </div>
              <div className="p-2.5 bg-[#fef2f2] rounded-lg border border-[#fecaca]">
                <p className="text-[10px] text-[#94a3b8]">Extracted</p>
                <p className="text-sm font-bold text-[#dc2626] font-mono">₹7.82 Crore</p>
              </div>
            </div>
            <div className="mt-2 p-2 bg-[#fef2f2] rounded border border-[#fecaca]">
              <p className="text-xs text-[#dc2626] font-semibold">Shortfall: ₹2.18 Crore (21.8%)</p>
            </div>
          </Card>

          {/* AI Finding */}
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">AI Finding</p>
            <div className="flex items-center justify-between mb-2">
              <StatusBadge status="failed" size="md" />
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#94a3b8]">Confidence</span>
                <div className="w-20"><ConfBar value={94} /></div>
              </div>
            </div>
            <p className="text-xs text-[#64748b] leading-relaxed">
              Revenue from Operations extracted from Annual Report FY2023-24, page 14, as ₹7,82,34,950. Three-year average: ₹7,73,06,517. Both values are below the mandatory threshold of ₹10,00,00,000.
            </p>
            <div className="mt-3 pt-3 border-t border-[#f9fafb]">
              <p className="text-[10px] text-[#94a3b8] mb-1">Source Evidence</p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#374151]">Annual Report FY2023-24 — Page 14</p>
                <Button variant="ghost" size="xs" onClick={() => setScreen('document-viewer')}>View PDF</Button>
              </div>
            </div>
          </Card>

          {/* Source verification */}
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">Cross-Reference Check</p>
            <div className="space-y-2">
              {[
                { source: 'MCA21 Company Registry', found: 'Turnover ₹7.8–8.2 Cr range', match: true },
                { source: 'GSTN Annual Returns', found: 'Aggregate turnover ₹8.02 Cr (FY24)', match: true },
                { source: 'Income Tax Returns', found: 'Not accessible (restricted)', match: null },
              ].map((s) => (
                <div key={s.source} className="flex items-start gap-2 p-2 rounded bg-[#f8fafc] border border-[#f1f5f9]">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold ${s.match === true ? 'bg-[#f0fdf4] text-[#16a34a]' : s.match === false ? 'bg-[#fef2f2] text-[#dc2626]' : 'bg-[#f1f5f9] text-[#94a3b8]'}`}>
                    {s.match === true ? '✓' : s.match === false ? '✗' : '?'}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#374151]">{s.source}</p>
                    <p className="text-xs text-[#64748b]">{s.found}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right — Officer Decision */}
        <div className="space-y-4">
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">Officer Decision</p>

            <div className="space-y-2 mb-4">
              <button
                onClick={() => setDecision('uphold')}
                className={`w-full p-3 rounded-lg border-2 text-left transition-colors ${decision === 'uphold' ? 'border-[#dc2626] bg-[#fef2f2]' : 'border-[#e2e8f0] hover:border-[#fecaca]'}`}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${decision === 'uphold' ? 'border-[#dc2626] bg-[#dc2626]' : 'border-[#e2e8f0]'}`}>
                    {decision === 'uphold' && <span className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <p className="text-sm font-semibold text-[#0f172a]">Uphold AI Decision — Disqualify</p>
                </div>
                <p className="text-xs text-[#64748b] ml-6">Agree with AI finding. Bidder does not meet the mandatory turnover criterion.</p>
              </button>

              <button
                onClick={() => setDecision('override')}
                className={`w-full p-3 rounded-lg border-2 text-left transition-colors ${decision === 'override' ? 'border-[#16a34a] bg-[#f0fdf4]' : 'border-[#e2e8f0] hover:border-[#bbf7d0]'}`}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${decision === 'override' ? 'border-[#16a34a] bg-[#16a34a]' : 'border-[#e2e8f0]'}`}>
                    {decision === 'override' && <span className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <p className="text-sm font-semibold text-[#0f172a]">Override AI — Accept Bid</p>
                </div>
                <p className="text-xs text-[#64748b] ml-6">Override AI finding with justification. Bidder qualifies based on officer assessment.</p>
              </button>
            </div>

            <div className="mb-4">
              <label className="text-xs font-semibold text-[#374151] block mb-1.5">Officer Notes <span className="text-[#dc2626]">*</span></label>
              <textarea
                className="w-full rounded-md border border-[#e2e8f0] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]/20 focus:border-[#1d4ed8] resize-none"
                rows={5}
                placeholder="Provide detailed justification for your decision. This will be recorded in the audit trail and included in the compliance report…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <p className="text-xs text-[#94a3b8] mt-1">Minimum 50 characters. {notes.length}/50</p>
            </div>

            {decision === 'uphold' && notes.length >= 10 && (
              <Alert type="error" title="Disqualification Impact">This decision will disqualify Medequip Technologies from T-2024-0041. This action will be recorded with your credentials and cannot be undone without re-opening the review.</Alert>
            )}
            {decision === 'override' && (
              <Alert type="warning" title="Override Requires Justification">Overriding an AI finding for a mandatory criterion requires detailed written justification and supervisor countersignature.</Alert>
            )}

            <div className="flex gap-2 mt-4">
              <Button variant="secondary" className="flex-1" onClick={() => setScreen('review-queue')}>Cancel</Button>
              <Button
                variant={decision === 'override' ? 'success' : 'danger'}
                className="flex-1"
                disabled={!decision || notes.length < 10}
                loading={submitted}
                onClick={submit}
              >
                {submitted ? 'Submitting…' : decision === 'uphold' ? 'Confirm Disqualification' : 'Confirm Override'}
              </Button>
            </div>
          </Card>

          {/* Context panel */}
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] mb-3">Case Context</p>
            <div className="space-y-2 text-xs">
              {[
                ['Tender', 'T-2024-0041'],
                ['Bidder', 'Medequip Technologies'],
                ['Requirement', 'R-001 — Annual Turnover'],
                ['AI Confidence', '94%'],
                ['Assigned To', 'Rajesh Kumar'],
                ['Priority', 'HIGH'],
                ['Raised', '12 Nov 2024, 13:21'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1 border-b border-[#f9fafb]">
                  <span className="text-[#94a3b8]">{k}</span>
                  <span className="font-medium text-[#374151]">{v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

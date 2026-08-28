import React, { useState } from 'react';
import { Card, Button, StatusBadge, ScoreRing, Alert, IcoDl, IcoCheck } from '../components/ui';
import type { Screen } from '../data';

export default function FinalDecision({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [confirmed, setConfirmed] = useState(false);
  const [showMemoModal, setShowMemoModal] = useState(false);

  return (
    <div className="p-6 max-w-[920px]">
      {/* ── Header ─────────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
            <button onClick={() => setScreen('compliance-verification')} className="hover:text-[#1d4ed8]">
              Compliance Verification
            </button>
            <span>›</span>
            <span className="text-[#0f172a] font-medium">Final Committee Decision</span>
          </div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Final Evaluation Decision</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Medequip Technologies Pvt. Ltd. — GeM Bid GEM/2024/B/4182934 (T-2024-0041)
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<IcoDl />} onClick={() => setShowMemoModal(true)}>
            View Official Memo
          </Button>
          <Button variant="primary" size="sm" onClick={() => setScreen('audit-trail')}>
            Audit Trail →
          </Button>
        </div>
      </div>

      {/* ── Main Decision Card ─────────────────────────────────────────────────── */}
      {!confirmed ? (
        <div className="space-y-5">
          {/* AI Deterministic Recommendation */}
          <Card style={{ borderColor: '#fecaca', background: '#fef2f2' }}>
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0">
                <ScoreRing score={52} size={72} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#dc2626]">
                    Deterministic Engine Verdict
                  </p>
                </div>
                <p className="font-display text-xl font-bold text-[#dc2626] mb-2">DISQUALIFY (GATEKEEPER SHORTFALL)</p>
                <p className="text-sm text-[#7f1d1d] leading-relaxed">
                  Bidder fails mandatory Stage-2 Financial Eligibility (R-004). Annual turnover of <strong>₹7.82 Crore</strong> is 21.8% below the required threshold of <strong>₹10.00 Crore</strong>. Under GeM Procurement Guidelines Section 8.4.2 & GFR 2017 Rule 173, non-compliance with mandatory financial thresholds results in automatic disqualification.
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs text-[#94a3b8]">
                  <span>AI Grounding: <strong className="text-[#374151]">94% Confidence</strong></span>
                  <span>Failed Mandatory: <strong className="text-[#dc2626]">1 Criterion (R-004)</strong></span>
                  <span>Final Score: <strong className="text-[#dc2626]">52 / 100</strong></span>
                </div>
              </div>
            </div>
          </Card>

          {/* Senior Officer Review Summary */}
          <Card>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b] mb-3">
              Procurement Officer Review & Signature
            </p>
            <div className="p-3.5 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] mb-3">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded-full bg-[#1d4ed8] flex items-center justify-center text-xs font-bold text-white">
                  RK
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0f172a]">Rajesh Kumar — Senior Procurement Officer</p>
                  <p className="text-[11px] text-[#94a3b8]">Ministry of Health & Family Welfare · 12 Nov 2024, 16:38</p>
                </div>
                <div className="ml-auto">
                  <StatusBadge status="failed" size="xs" />
                </div>
              </div>
              <p className="text-xs text-[#475569] mt-2.5 leading-relaxed bg-white p-3 rounded-lg border border-[#e2e8f0]">
                "I have scrutinized the extracted Annual Report FY2023-24 (Page 14) and cross-verified with GSTN & MCA21 records. The reported Revenue from Operations is ₹7,82,34,950. The shortfall of ₹2.18 Crore is non-waivable under tender terms. Recommendation of the deterministic engine is upheld."
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#16a34a] font-medium">
              <span>✓ Digitally Signed & Locked in SHA-256 Audit Trail</span>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="danger"
              size="md"
              className="flex-1"
              onClick={() => setConfirmed(true)}
            >
              Confirm Disqualification & Issue Official Rejection Notice
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setScreen('manual-review')}
            >
              Open Officer Override Form
            </Button>
          </div>
        </div>
      ) : (
        <Card style={{ borderColor: '#86efac', background: '#f0fdf4' }}>
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-[#16a34a] text-white flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              ✓
            </div>
            <h2 className="font-display text-lg font-bold text-[#14532d]">Disqualification Decision Confirmed</h2>
            <p className="text-xs text-[#166534] max-w-md mx-auto mt-1 mb-4">
              The decision has been recorded in the immutable audit trail. Official rejection communication generated per GeM protocol.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="primary" size="sm" onClick={() => setShowMemoModal(true)}>
                Download Signed Evaluation Memo (PDF)
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setScreen('tenders')}>
                Return to Tenders List
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* ── Official Evaluation Memo Modal ────────────────────────────────────── */}
      {showMemoModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl">
            {/* Government Memo Header */}
            <div className="text-center border-b-2 border-[#0f172a] pb-4 mb-6">
              <p className="text-xs font-bold tracking-widest uppercase text-[#475569]">GOVERNMENT OF INDIA</p>
              <h2 className="font-display text-base font-extrabold text-[#0f172a] uppercase mt-1">
                MINISTRY OF HEALTH & FAMILY WELFARE
              </h2>
              <p className="text-[11px] text-[#64748b]">Central Public Procurement Portal / GeM Evaluation Cell</p>
              <div className="mt-3 inline-block bg-[#f1f5f9] px-3 py-1 rounded text-[11px] font-mono font-bold text-[#334155]">
                MEMO NO: MOHFW/GEM/2024/EVAL-0041
              </div>
            </div>

            {/* Memo Details */}
            <div className="space-y-4 text-xs text-[#334155]">
              <div className="grid grid-cols-2 gap-2 border-b border-[#f1f5f9] pb-3">
                <div><strong>Tender Title:</strong> Supply of Advanced ICU Ventilators</div>
                <div><strong>GeM Bid ID:</strong> GEM/2024/B/4182934</div>
                <div><strong>Evaluation Date:</strong> 12 November 2024</div>
                <div><strong>Evaluation Engine:</strong> Antigravity AI Platform v2.4</div>
              </div>

              <div>
                <p className="font-bold text-[#0f172a] uppercase mb-1">1. Bidder Evaluation Finding:</p>
                <p className="leading-relaxed">
                  The technical and financial bid submitted by <strong>Medequip Technologies Pvt. Ltd. (CIN: U33110MH2009PTC193412)</strong> has been scrutinized against tender eligibility criteria. The bidder achieved a composite compliance score of <strong>52/100</strong>.
                </p>
              </div>

              <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-lg">
                <p className="font-bold text-[#b91c1c] mb-1">2. Disqualification Grounds:</p>
                <p className="text-[#7f1d1d] leading-relaxed">
                  • <strong>Mandatory Financial Clause 4.1(a):</strong> Shortfall of ₹2.18 Crore in 3-year average turnover (Required: ≥ ₹10.00 Cr, Extracted: ₹7.82 Cr from Page 14 of Audited Annual Report FY24).
                </p>
              </div>

              <div>
                <p className="font-bold text-[#0f172a] uppercase mb-1">3. Competent Authority Sign-off:</p>
                <div className="flex items-center justify-between pt-6 border-t border-[#e2e8f0]">
                  <div>
                    <p className="font-bold text-[#0f172a]">Rajesh Kumar</p>
                    <p className="text-[#64748b]">Senior Procurement Officer</p>
                    <p className="text-[10px] font-mono text-[#2563eb]">DSC: 5E82910A4F (Verified)</p>
                  </div>
                  <div className="w-20 h-20 rounded-full border-2 border-[#16a34a] flex items-center justify-center text-[8px] font-bold text-[#16a34a] text-center uppercase rotate-[-10deg]">
                    GeM EVAL<br />APPROVED<br />12-NOV-24
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#e2e8f0] flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setShowMemoModal(false)}>
                Close
              </Button>
              <Button variant="primary" size="sm" onClick={() => window.print()}>
                Print / Save PDF
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

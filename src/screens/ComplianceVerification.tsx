import React, { useState } from 'react';
import { Card, Button, StatusBadge, ScoreRing, ConfBar, Drawer, Tag, IcoDoc, IcoEye } from '../components/ui';
import type { Screen } from '../data';

interface RequirementRow {
  id: string;
  stage: 'Eligibility' | 'Qualification' | 'Technical' | 'Commercial & Statutory';
  cat: string;
  desc: string;
  req: string;
  found: string;
  status: 'verified' | 'failed' | 'review' | 'unverified';
  conf: number;
  mandatory: boolean;
  src: string;
  gap: string | null;
  ruleCitation?: string;
  portalProof?: string;
}

const rows: RequirementRow[] = [
  // Stage 1: Eligibility
  { id: 'R-001', stage: 'Eligibility', cat: 'Statutory Identity', desc: 'GST Registration & Mod-36 Checksum', req: 'Active & Valid Checksum', found: '27AABCM1234A1Z5 (Mod-36 Pass)', status: 'verified', conf: 99, mandatory: true, src: 'GST Portal Sync', gap: null, portalProof: 'GSTN Live Sandbox Verified' },
  { id: 'R-002', stage: 'Eligibility', cat: 'Debarment', desc: 'Central Public Procurement Blacklist', req: 'Not Debarred / Blacklisted', found: 'Clean Record (CVC/CPWD/GeM)', status: 'verified', conf: 99, mandatory: true, src: 'CVC Central Database', gap: null, portalProof: 'GeM Debarment API' },
  { id: 'R-003', stage: 'Eligibility', cat: 'MSME Category', desc: 'Udyam Registration & NIC Trader Check', req: 'Manufacturer / Non-Trader', found: 'UDYAM-MH-01-0082914 (NIC 32501 - Mfg)', status: 'verified', conf: 96, mandatory: false, src: 'Udyam Certificate p.1', gap: null, portalProof: 'Udyam Portal Authenticated' },

  // Stage 2: Qualification
  { id: 'R-004', stage: 'Qualification', cat: 'Financial', desc: 'Minimum 3-Yr Average Annual Turnover', req: '≥ ₹10.00 Cr', found: '₹7.82 Cr (3-Yr Avg)', status: 'failed', conf: 94, mandatory: true, src: 'Annual Report FY24 p.14', gap: '−₹2.18 Cr (−21.8%)', ruleCitation: 'ATC Clause 4.1(a)' },
  { id: 'R-005', stage: 'Qualification', cat: 'Financial', desc: 'Positive Net Worth & Solvency', req: 'Positive Net Worth', found: '₹4.18 Cr Net Worth', status: 'verified', conf: 93, mandatory: true, src: 'Balance Sheet p.16', gap: null, ruleCitation: 'ATC Clause 4.1(c)' },
  { id: 'R-006', stage: 'Qualification', cat: 'Financial Forensics', desc: 'CA Certificate 18-Digit UDIN Check', req: 'Valid ICAI UDIN & Timestamp', found: '24089123AAAAAA1234 (Valid FY24)', status: 'verified', conf: 98, mandatory: true, src: 'CA Turnover Cert p.1', gap: null, portalProof: 'ICAI UDIN Registry' },
  { id: 'R-007', stage: 'Qualification', cat: 'Experience', desc: 'Past Similar Completed Projects', req: '≥ 3 Projects (≥ ₹3 Cr each)', found: '4 Projects Verified', status: 'verified', conf: 91, mandatory: true, src: 'Work Orders & Completion Certs', gap: null, ruleCitation: 'ATC Clause 5.2' },

  // Stage 3: Technical
  { id: 'R-008', stage: 'Technical', cat: 'OEM Authorization', desc: 'Manufacturer Authorization Form (MAF)', req: 'Bid-Specific MAF from OEM', found: 'Valid MAF citing GEM/2024/B/4182934', status: 'verified', conf: 97, mandatory: true, src: 'OEM MAF Letter p.1', gap: null, ruleCitation: 'GeM GTC Cl 12' },
  { id: 'R-009', stage: 'Technical', cat: 'Quality Standard', desc: 'ISO 9001:2015 Certification', req: 'Valid on Bid Opening Date', found: 'Exp. 14 Nov 2024 (Expiring in 2 days)', status: 'review', conf: 82, mandatory: true, src: 'ISO Certificate p.1', gap: 'Near Expiry Warning', ruleCitation: 'Technical Parameter 1.4' },
  { id: 'R-010', stage: 'Technical', cat: 'Certifications', desc: 'CE / BIS / CDSCO Medical Marking', req: 'CDSCO Medical Device License', found: 'Class-C MD-15 License Valid', status: 'verified', conf: 95, mandatory: true, src: 'CDSCO License p.2', gap: null, portalProof: 'SUGAM CDSCO Portal' },

  // Stage 4: Commercial & Statutory
  { id: 'R-011', stage: 'Commercial & Statutory', cat: 'Make in India', desc: 'PPP-MII Local Content %', req: 'Class-I Local Supplier (≥ 50%)', found: '62.4% Local Value Addition', status: 'verified', conf: 92, mandatory: true, src: 'CA Local Content Certificate', gap: null, ruleCitation: 'PPP-MII Order 2017' },
  { id: 'R-012', stage: 'Commercial & Statutory', cat: 'Security', desc: 'GFR Rule 144(xi) Land Border Sharing', req: 'Declaration & Registration', found: 'Self-Declaration Compliant (No Land Border Entity)', status: 'verified', conf: 99, mandatory: true, src: 'Land Border Undertaking p.1', gap: null, ruleCitation: 'GFR 2017 Rule 144(xi)' },
];

export default function ComplianceVerification({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [selectedRow, setSelectedRow] = useState<RequirementRow | null>(null);

  const stages = ['All', 'Eligibility', 'Qualification', 'Technical', 'Commercial & Statutory'];

  const filteredRows = selectedStage === 'All' ? rows : rows.filter((r) => r.stage === selectedStage);

  return (
    <div style={{ padding: 24 }}>
      {/* ── Header ─────────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
            T-2024-0041 · 4-Stage Multi-Engine Verification
          </div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 22, color: '#111827', letterSpacing: '-0.02em' }}>
            Medequip Technologies Pvt. Ltd.
          </div>
          <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4, display: 'flex', gap: 12, alignItems: 'center' }}>
            <span>CIN: U33110MH2012PTC228914</span>
            <span>•</span>
            <span>GSTIN: 27AABCM1234A1Z5</span>
            <span>•</span>
            <span style={{ color: '#16a34a', fontWeight: 600 }}>Deterministic Engine Verified</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => setScreen('bidder-profile')}>← Bidder Profile</Button>
          <Button variant="secondary" size="sm" onClick={() => setScreen('document-viewer')}>
            <IcoEye /> Split-Screen Viewer
          </Button>
          <Button variant="danger" size="sm" onClick={() => setScreen('final-decision')}>Final Decision</Button>
        </div>
      </div>

      {/* ── Score + Multi-Stage Progress ────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, marginBottom: 20 }}>
        {/* Score block */}
        <div style={{ background: '#0b1526', borderRadius: 14, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 18 }}>
          <ScoreRing score={52} size={68} />
          <div>
            <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Composite Score</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 26, color: '#ef4444', letterSpacing: '-0.04em', lineHeight: 1.2 }}>52/100</div>
            <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 6, padding: '2px 8px', fontSize: 10, fontWeight: 700, color: '#fca5a5' }}>
              ✕ NOT ELIGIBLE (GATEKEEPER FAIL)
            </div>
          </div>
        </div>

        {/* 4-Stage Breakdown Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div style={{ background: '#f0fdf4', borderRadius: 12, padding: '14px 16px', border: '1px solid #bbf7d0' }}>
            <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 700, textTransform: 'uppercase' }}>Stage 1: Eligibility</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20, color: '#15803d', marginTop: 4 }}>PASSED 🟢</div>
            <div style={{ fontSize: 11, color: '#166534', marginTop: 2 }}>GST, PAN, Non-Blacklisted</div>
          </div>

          <div style={{ background: '#fef2f2', borderRadius: 12, padding: '14px 16px', border: '1px solid #fecaca' }}>
            <div style={{ fontSize: 11, color: '#dc2626', fontWeight: 700, textTransform: 'uppercase' }}>Stage 2: Qualification</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20, color: '#b91c1c', marginTop: 4 }}>FAILED 🔴</div>
            <div style={{ fontSize: 11, color: '#991b1b', marginTop: 2 }}>Turnover Shortfall (−21.8%)</div>
          </div>

          <div style={{ background: '#fffbeb', borderRadius: 12, padding: '14px 16px', border: '1px solid #fde68a' }}>
            <div style={{ fontSize: 11, color: '#d97706', fontWeight: 700, textTransform: 'uppercase' }}>Stage 3: Technical</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20, color: '#b45309', marginTop: 4 }}>REVIEW 🟡</div>
            <div style={{ fontSize: 11, color: '#92400e', marginTop: 2 }}>ISO 9001 Expiring Soon</div>
          </div>

          <div style={{ background: '#f0fdf4', borderRadius: 12, padding: '14px 16px', border: '1px solid #bbf7d0' }}>
            <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 700, textTransform: 'uppercase' }}>Stage 4: Commercial</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 20, color: '#15803d', marginTop: 4 }}>PASSED 🟢</div>
            <div style={{ fontSize: 11, color: '#166534', marginTop: 2 }}>MII Class-I (62.4%), GFR 144</div>
          </div>
        </div>
      </div>

      {/* ── Critical failure callout ────────────────────────────────────────────── */}
      <div style={{
        background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 14,
        padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ color: '#fff', fontSize: 18, fontWeight: 800 }}>✕</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 14, color: '#b91c1c', marginBottom: 3 }}>
            Critical Failure — Mandatory Criterion R-004 (Stage 2 Qualification)
          </div>
          <div style={{ fontSize: 13, color: '#991b1b', lineHeight: 1.5 }}>
            <strong>Minimum Annual Turnover</strong>: Mandatory threshold <strong>≥ ₹10.00 Cr</strong> — Extracted <strong>₹7.82 Cr</strong> from Audited P&L FY2023-24, Page 14.
            Shortfall of <strong>₹2.18 Cr (21.8%)</strong>. Automatic disqualification under GeM GTC & ATC Clause 4.1(a).
          </div>
        </div>
        <Button variant="danger" size="sm" onClick={() => setScreen('document-viewer')} style={{ flexShrink: 0 }}>
          <IcoEye /> View Exact Bounding Box
        </Button>
      </div>

      {/* ── Stage Filter Tabs ─────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {stages.map((stage) => (
          <button
            key={stage}
            onClick={() => setSelectedStage(stage)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              border: selectedStage === stage ? '1px solid #1d4ed8' : '1px solid #e5e7eb',
              background: selectedStage === stage ? '#1d4ed8' : '#ffffff',
              color: selectedStage === stage ? '#ffffff' : '#4b5563',
              transition: 'all 0.15s ease',
            }}
          >
            {stage}
          </button>
        ))}
      </div>

      {/* ── Requirement rows ────────────────────────────────────────────────────── */}
      <Card padding={false}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 14, color: '#111827' }}>
            Evaluation Criteria Results ({filteredRows.length} items)
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>Click any row to inspect verification details & evidence citations</div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb', color: '#6b7280', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '12px 16px' }}>Rule ID</th>
                <th style={{ padding: '12px 16px' }}>Stage & Category</th>
                <th style={{ padding: '12px 16px' }}>Requirement Description</th>
                <th style={{ padding: '12px 16px' }}>Tender Clause</th>
                <th style={{ padding: '12px 16px' }}>Bidder Submission</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px' }}>AI Conf.</th>
                <th style={{ padding: '12px 16px' }}>Evidence Source</th>
                <th style={{ padding: '12px 16px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelectedRow(row)}
                  style={{
                    borderBottom: '1px solid #f3f4f6',
                    cursor: 'pointer',
                    background: row.status === 'failed' ? '#fffaf9' : row.status === 'review' ? '#fffdf7' : '#ffffff',
                    transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#f9fafb'; }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = row.status === 'failed' ? '#fffaf9' : row.status === 'review' ? '#fffdf7' : '#ffffff';
                  }}
                >
                  <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontWeight: 600, color: '#374151' }}>{row.id}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#111827' }}>{row.stage}</div>
                    <div style={{ fontSize: 11, color: '#6b7280' }}>{row.cat}</div>
                  </td>
                  <td style={{ padding: '12px 16px', fontWeight: 500, color: '#1f2937' }}>
                    {row.desc}
                    {row.mandatory && <span style={{ marginLeft: 6, color: '#ef4444', fontSize: 10, fontWeight: 700 }}>*MANDATORY</span>}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#4b5563', fontFamily: 'monospace', fontSize: 12 }}>{row.req}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 600, color: row.status === 'failed' ? '#dc2626' : row.status === 'review' ? '#d97706' : '#16a34a' }}>
                      {row.found}
                    </div>
                    {row.gap && <div style={{ fontSize: 11, color: '#ef4444', fontWeight: 600 }}>{row.gap}</div>}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <StatusBadge status={row.status} />
                  </td>
                  <td style={{ padding: '12px 16px', width: 90 }}>
                    <ConfBar value={row.conf} />
                  </td>
                  <td style={{ padding: '12px 16px', color: '#4b5563', fontSize: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <IcoDoc />
                      <span>{row.src}</span>
                    </div>
                    {row.portalProof && <div style={{ fontSize: 10, color: '#2563eb', fontWeight: 600, marginTop: 2 }}>✓ {row.portalProof}</div>}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setScreen('document-viewer'); }}>
                      <IcoEye />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ── Slide-Out Inspection Drawer ────────────────────────────────────────── */}
      {selectedRow && (
        <Drawer open={!!selectedRow} onClose={() => setSelectedRow(null)} title={`Requirement ${selectedRow.id} Verification Rationale`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>Category & Stage</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginTop: 2 }}>{selectedRow.stage} — {selectedRow.cat}</div>
            </div>

            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>Description</div>
              <div style={{ fontSize: 13, color: '#374151', marginTop: 2 }}>{selectedRow.desc}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: '#f3f4f6', padding: 12, borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280' }}>Mandated Requirement</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginTop: 2 }}>{selectedRow.req}</div>
              </div>
              <div style={{ background: selectedRow.status === 'failed' ? '#fef2f2' : '#f0fdf4', padding: 12, borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: selectedRow.status === 'failed' ? '#991b1b' : '#166534' }}>Extracted Submission</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: selectedRow.status === 'failed' ? '#b91c1c' : '#15803d', marginTop: 2 }}>{selectedRow.found}</div>
              </div>
            </div>

            {selectedRow.ruleCitation && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>Tender Rule Citation</div>
                <div style={{ fontSize: 12, color: '#1d4ed8', fontWeight: 600, marginTop: 2 }}>{selectedRow.ruleCitation}</div>
              </div>
            )}

            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>Grounding & Evidence</div>
              <div style={{ fontSize: 13, color: '#4b5563', marginTop: 2 }}>Source document: <strong>{selectedRow.src}</strong></div>
              {selectedRow.portalProof && (
                <div style={{ marginTop: 4, padding: 8, background: '#eff6ff', borderRadius: 6, fontSize: 12, color: '#1e40af', fontWeight: 500 }}>
                  🔒 <strong>Statutory Proof:</strong> {selectedRow.portalProof}
                </div>
              )}
            </div>

            <div style={{ paddingTop: 12, borderTop: '1px solid #e5e7eb', display: 'flex', gap: 8 }}>
              <Button variant="primary" size="sm" onClick={() => setScreen('document-viewer')} style={{ flex: 1 }}>
                Open in Split-Screen Viewer
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelectedRow(null)}>
                Close
              </Button>
            </div>
          </div>
        </Drawer>
      )}
    </div>
  );
}

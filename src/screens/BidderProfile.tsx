import React, { useState } from 'react';
import { Card, Button, StatusBadge, ScoreRing, Tabs, Tag, IcoDoc, IcoDl, IcoEye } from '../components/ui';
import { BIDDERS, REQUIREMENTS, DOCUMENTS } from '../data';
import type { Screen } from '../data';

const bidder = BIDDERS[0];

const verificationResults = [
  { req: 'Minimum Annual Turnover ≥ ₹10 Cr', found: '₹7.82 Cr', status: 'failed' as const, source: 'Annual Report FY2023-24, p.14' },
  { req: 'Positive Net Worth', found: '₹4.18 Cr (Positive)', status: 'verified' as const, source: 'Balance Sheet, p.3' },
  { req: 'Years in Business ≥ 5', found: '15 years (est. 2009)', status: 'verified' as const, source: 'Incorporation Certificate' },
  { req: 'ISO 9001:2015 Certification', found: 'Exp. 14 Nov 2024', status: 'review' as const, source: 'ISO Certificate, p.1' },
  { req: 'Similar Work Experience ≥ 3 Projects', found: '4 projects', status: 'verified' as const, source: 'Work Order — AIIMS Delhi' },
  { req: 'GST Registration Active (Mod-36 Check)', found: '27AABCM1234A1Z5 (Valid)', status: 'verified' as const, source: 'GSTN Sandbox' },
  { req: 'Non-Blacklisting Undertaking', found: 'No CVC/CPWD record', status: 'verified' as const, source: 'MCA + Self Decl.' },
  { req: 'CA UDIN Authenticity', found: '24089123AAAAAA1234 (Verified)', status: 'verified' as const, source: 'ICAI Registry' },
];

export default function BidderProfile({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [tab, setTab] = useState('Overview');

  return (
    <div className="p-6 max-w-[1100px]">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
            <button onClick={() => setScreen('tender-details')} className="hover:text-[#1d4ed8]">Tender Details</button>
            <span>›</span>
            <span className="text-[#0f172a] font-medium">Bidder Profile</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#eff6ff] flex items-center justify-center text-base font-bold text-[#1d4ed8]">MT</div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#0f172a]">{bidder.name}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-mono text-xs text-[#94a3b8]">CIN: {bidder.cin}</span>
                <StatusBadge status={bidder.status} />
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<IcoDl />}>Export Profile</Button>
          <Button variant="primary" size="sm" onClick={() => setScreen('compliance-verification')}>View 4-Stage Compliance →</Button>
        </div>
      </div>

      {/* Score + quick stats */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        <Card style={{ display: 'flex', alignItems: 'center', gap: 16, gridColumn: 'span 2' }}>
          <ScoreRing score={bidder.complianceScore} size={72} />
          <div>
            <p className="text-xs text-[#64748b]">Compliance Score</p>
            <p className="font-display text-2xl font-bold text-[#dc2626] mt-0.5">{bidder.complianceScore}/100</p>
            <p className="text-xs text-[#94a3b8] mt-0.5">Gatekeeper Disqualified</p>
            <div className="mt-1.5 text-[10px] font-semibold text-[#dc2626] bg-[#fef2f2] border border-[#fecaca] px-2 py-0.5 rounded inline-block">DISQUALIFIED</div>
          </div>
        </Card>
        {[
          { label: 'Turnover (FY24)', value: '₹7.82 Cr', sub: 'Required ≥ ₹10 Cr', color: 'text-[#dc2626]' },
          { label: 'Net Worth', value: '₹4.18 Cr', sub: 'Positive & Solvent', color: 'text-[#16a34a]' },
          { label: 'Years in Business', value: `${bidder.yearsInBusiness} yrs`, sub: 'Est. 2009', color: 'text-[#0f172a]' },
          { label: 'Requirements Met', value: `${bidder.requirementsMet}/${bidder.requirementsTotal}`, sub: '1 mandatory failure', color: 'text-[#d97706]' },
        ].map((s) => (
          <Card key={s.label}>
            <p className="text-xs text-[#94a3b8]">{s.label}</p>
            <p className={`font-display text-lg font-bold mt-0.5 ${s.color}`}>{s.value}</p>
            <p className="text-xs text-[#94a3b8] mt-0.5">{s.sub}</p>
          </Card>
        ))}
      </div>

      {/* Critical alert */}
      <div className="mb-5 p-3.5 bg-[#fef2f2] border border-[#fecaca] rounded-xl flex items-start gap-3">
        <div className="w-5 h-5 rounded-full bg-[#dc2626] flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-white text-[10px] font-bold">!</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-[#dc2626]">Critical Compliance Failure</p>
          <p className="text-xs text-[#7f1d1d] mt-0.5">
            <strong>R-004: Minimum Annual Turnover</strong> — Required ₹10.0 Cr, Found ₹7.82 Cr in Annual Report FY2023-24 (Page 14).
            Shortfall of ₹2.18 Cr (21.8%). Mandatory criterion — bidder is automatically disqualified per GeM GTC.
          </p>
          <button className="text-xs text-[#dc2626] underline mt-1.5 font-medium" onClick={() => setScreen('document-viewer')}>
            View exact highlighted PDF page →
          </button>
        </div>
      </div>

      <Tabs tabs={['Overview', 'Verification Results', 'Financial Triangulation & Forensics', 'Documents', 'Risk Analysis']} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'Overview' && (
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">Company Information</h3>
              <div className="space-y-2.5">
                {[
                  { label: 'CIN', value: bidder.cin, mono: true },
                  { label: 'GSTIN', value: bidder.gstin, mono: true },
                  { label: 'PAN', value: bidder.gstin.slice(2, 12), mono: true },
                  { label: 'Udyam Registration', value: 'UDYAM-MH-01-0082914 (Micro-Mfg)', mono: true },
                  { label: 'Employees', value: bidder.employees.toString() },
                  { label: 'Location', value: `${bidder.city}, ${bidder.state}` },
                  { label: 'Incorporation Year', value: '2009' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center text-xs py-1 border-b border-[#f8fafc]">
                    <span className="text-[#64748b]">{item.label}</span>
                    <span className={`font-medium text-[#0f172a] ${item.mono ? 'font-mono' : ''}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">Statutory Declarations</h3>
              <div className="space-y-3">
                {[
                  { label: 'Make in India (PPP-MII)', val: 'Class-I Local Supplier (62.4%)', status: 'verified' as const },
                  { label: 'GFR 144(xi) Land Border Sharing', val: 'Compliant (0% Restricted Holding)', status: 'verified' as const },
                  { label: 'MSME EMD Exemption Claim', val: 'Eligible (Manufacturing NIC 32501)', status: 'verified' as const },
                  { label: 'Debarment / Blacklist Screening', val: 'Clean (No CVC/GeM debarment)', status: 'verified' as const },
                ].map((s) => (
                  <div key={s.label} className="p-2.5 bg-[#f8fafc] rounded-lg flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#0f172a]">{s.label}</p>
                      <p className="text-[11px] text-[#64748b]">{s.val}</p>
                    </div>
                    <StatusBadge status={s.status} size="xs" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'Verification Results' && (
          <Card padding={false}>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[#64748b]">
                <tr>
                  <th className="px-4 py-3">Requirement</th>
                  <th className="px-4 py-3">Found in Bid</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Source Document</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {verificationResults.map((r, i) => (
                  <tr key={i} className="hover:bg-[#f8fafc]">
                    <td className="px-4 py-3 font-medium text-[#0f172a]">{r.req}</td>
                    <td className="px-4 py-3">{r.found}</td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} size="xs" /></td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{r.source}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="xs" onClick={() => setScreen('document-viewer')}>
                        <IcoEye /> Evidence
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {tab === 'Financial Triangulation & Forensics' && (
          <div className="space-y-4">
            {/* Turnover Cross-Verification Waterfall */}
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-semibold text-[#0f172a]">
                  3-Way Turnover Triangulation (FY 2023-24)
                </h3>
                <span className="text-[11px] font-semibold text-[#16a34a] bg-[#f0fdf4] border border-[#bbf7d0] px-2 py-0.5 rounded">
                  ✓ Reconciled (0.8% Variance &lt; 10% Limit)
                </span>
              </div>
              <p className="text-xs text-[#64748b] mb-4">
                Cross-checking declared revenue across independent statutory instruments to detect revenue inflation or circular billing fraud.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl">
                  <p className="text-[11px] text-[#64748b] font-medium">1. CA Certified Turnover</p>
                  <p className="font-display text-base font-bold text-[#0f172a] mt-1">₹7,82,34,950</p>
                  <p className="text-[10px] text-[#2563eb] mt-1 font-mono">UDIN: 24089123AAAAAA1234</p>
                </div>
                <div className="p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl">
                  <p className="text-[11px] text-[#64748b] font-medium">2. Annual GSTR-3B Filings</p>
                  <p className="font-display text-base font-bold text-[#0f172a] mt-1">₹7,76,12,400</p>
                  <p className="text-[10px] text-[#16a34a] mt-1">GSTN Sandbox Authenticated</p>
                </div>
                <div className="p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl">
                  <p className="text-[11px] text-[#64748b] font-medium">3. Audited P&L Account</p>
                  <p className="font-display text-base font-bold text-[#0f172a] mt-1">₹7,82,34,950</p>
                  <p className="text-[10px] text-[#64748b] mt-1">Page 14, Annual Report</p>
                </div>
              </div>

              <div className="p-3 bg-[#eff6ff] rounded-lg text-xs text-[#1e40af] flex items-center justify-between">
                <span>Maximum cross-source deviation: <strong>0.8%</strong> (Well within 10.0% statutory tolerance)</span>
                <span className="font-semibold text-[#16a34a]">No Turnover Inflation Detected</span>
              </div>
            </Card>

            {/* Cartelization & Forensics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-2">Digital Forensics & Signatures</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-[#f1f5f9]">
                    <span className="text-[#64748b]">DSC Token Signer</span>
                    <span className="font-medium text-[#0f172a]">Rajesh Sharma (Director)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#f1f5f9]">
                    <span className="text-[#64748b]">DSC Serial No.</span>
                    <span className="font-mono text-[#0f172a]">5E82910A4F</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#f1f5f9]">
                    <span className="text-[#64748b]">PDF Author / Software</span>
                    <span className="text-[#0f172a]">Adobe Acrobat Pro DC 24.1</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#64748b]">Submission IP Origin</span>
                    <span className="font-mono text-[#0f172a]">115.242.18.94 (Mumbai)</span>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-2">Collusion & Cartel Radar</h3>
                <div className="space-y-2.5">
                  <div className="p-2 bg-[#f0fdf4] rounded border border-[#bbf7d0] text-xs text-[#166534]">
                    ✓ <strong>Shared Director Check:</strong> No DIN overlap found with other 6 participating bidders.
                  </div>
                  <div className="p-2 bg-[#f0fdf4] rounded border border-[#bbf7d0] text-xs text-[#166534]">
                    ✓ <strong>IP & DSC Check:</strong> Unique IP and unique cryptographic token. No cartel flag.
                  </div>
                  <div className="p-2 bg-[#f0fdf4] rounded border border-[#bbf7d0] text-xs text-[#166534]">
                    ✓ <strong>Bank Account IFSC:</strong> Unique branch code (HDFC0000128).
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {tab === 'Documents' && (
          <div className="space-y-2">
            {DOCUMENTS.map((d) => (
              <Card key={d.id} padding={false}>
                <div className="px-4 py-3 flex items-center gap-4 cursor-pointer hover:bg-[#f8fafc] rounded-xl" onClick={() => setScreen('document-viewer')}>
                  <div className="w-9 h-9 rounded-lg bg-[#f1f5f9] flex items-center justify-center text-[#64748b] flex-shrink-0"><IcoDoc /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0f172a] truncate">{d.name}</p>
                    <p className="text-xs text-[#94a3b8] mt-0.5">{d.type} · {d.size} · {d.pages} pages · {d.fieldsExtracted} fields extracted</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-[#94a3b8]">Confidence</p>
                      <p className="text-xs font-mono font-semibold">{d.confidence}%</p>
                    </div>
                    <StatusBadge status={d.status} size="xs" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'Risk Analysis' && (
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">Risk Breakdown</h3>
              <div className="space-y-3">
                {[
                  { factor: 'Financial Turnover Capacity', risk: 'High', desc: 'Turnover 21.8% below mandatory threshold', level: 85 },
                  { factor: 'Document Completeness', risk: 'Low', desc: 'All 7 mandatory envelopes submitted', level: 10 },
                  { factor: 'Quality Certification Expiry', risk: 'Medium', desc: 'ISO 9001 cert expiring in 2 days', level: 50 },
                  { factor: 'Past Work Performance', risk: 'Low', desc: '4 similar hospital projects verified', level: 15 },
                ].map((f) => (
                  <div key={f.factor}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-[#374151]">{f.factor}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${f.risk === 'High' ? 'bg-[#fef2f2] text-[#dc2626]' : f.risk === 'Medium' ? 'bg-[#fffbeb] text-[#d97706]' : 'bg-[#f0fdf4] text-[#16a34a]'}`}>{f.risk}</span>
                    </div>
                    <div className="h-1.5 bg-[#f1f5f9] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${f.level}%`, backgroundColor: f.level > 60 ? '#dc2626' : f.level > 30 ? '#d97706' : '#16a34a' }} />
                    </div>
                    <p className="text-[10px] text-[#94a3b8] mt-0.5">{f.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">Deterministic Engine Recommendation</h3>
              <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-lg mb-4">
                <p className="text-xs font-bold text-[#dc2626] uppercase tracking-wide mb-1">Disqualify Bidder</p>
                <p className="text-xs text-[#7f1d1d] leading-relaxed">
                  Bidder fails mandatory Stage-2 Financial Eligibility (R-004). Annual turnover of ₹7.82 Cr is below the required ₹10.00 Cr threshold. Mandatory criterion — disqualification is non-discretionary under GeM GTC.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="danger" size="sm" className="flex-1" onClick={() => setScreen('final-decision')}>Confirm Disqualification</Button>
                <Button variant="secondary" size="sm" onClick={() => setScreen('manual-review')}>Officer Override</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

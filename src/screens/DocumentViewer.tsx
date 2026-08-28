import React, { useState } from 'react';
import { Card, Button, StatusBadge, ConfBar, IcoDoc, IcoDl, IcoEye } from '../components/ui';
import type { Screen } from '../data';

interface BoundingBoxField {
  id: string;
  label: string;
  value: string;
  confidence: number;
  page: number;
  status: 'verified' | 'failed' | 'review' | 'unverified';
  exactQuote: string;
  tenderClauseRef: string;
  highlightCoordinates?: { top: string; left: string; width: string; height: string };
}

const extractedFields: BoundingBoxField[] = [
  {
    id: 'F-01',
    label: 'Revenue from Operations (FY24)',
    value: '₹7,82,34,950',
    confidence: 96,
    page: 14,
    status: 'failed',
    exactQuote: 'Revenue from operations for the year ended March 31, 2024 stood at Rs. 7,82,34,950',
    tenderClauseRef: 'ATC Clause 4.1 (Mandatory Turnover ≥ ₹10.00 Cr)',
    highlightCoordinates: { top: '38%', left: '10%', width: '80%', height: '5%' },
  },
  {
    id: 'F-02',
    label: 'Total Revenue (FY24)',
    value: '₹8,00,76,950',
    confidence: 98,
    page: 14,
    status: 'failed',
    exactQuote: 'Total Revenue including other income: Rs. 8,00,76,950',
    tenderClauseRef: 'ATC Clause 4.1',
    highlightCoordinates: { top: '48%', left: '10%', width: '80%', height: '5%' },
  },
  {
    id: 'F-03',
    label: 'Net Profit After Tax',
    value: '₹68,42,000',
    confidence: 94,
    page: 14,
    status: 'verified',
    exactQuote: 'Net profit after tax for FY24 was Rs. 68,42,000 against Rs. 82,18,000 in FY23',
    tenderClauseRef: 'ATC Financial Solvency Check',
    highlightCoordinates: { top: '65%', left: '10%', width: '80%', height: '5%' },
  },
  {
    id: 'F-04',
    label: 'Positive Net Worth',
    value: '₹4,18,92,300',
    confidence: 93,
    page: 16,
    status: 'verified',
    exactQuote: 'Shareholders funds and net worth calculated at Rs. 4,18,92,300',
    tenderClauseRef: 'ATC Clause 4.1(c)',
    highlightCoordinates: { top: '50%', left: '10%', width: '80%', height: '6%' },
  },
];

const pdfPages = [14, 15, 16];

export default function DocumentViewer({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [activePage, setActivePage] = useState(14);
  const [selectedField, setSelectedField] = useState<BoundingBoxField>(extractedFields[0]);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  return (
    <div className="flex h-full flex-col" style={{ height: 'calc(100vh - 56px)' }}>
      {/* ── Top Command Bar ─────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#e2e8f0] bg-white flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setScreen('compliance-verification')}
            className="text-xs font-semibold text-[#64748b] hover:text-[#1d4ed8] flex items-center gap-1"
          >
            ← Back to Verification Matrix
          </button>
          <div className="h-4 w-px bg-[#e2e8f0]" />
          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <IcoDoc />
            <span className="font-semibold text-[#0f172a]">Medequip_Annual_Report_FY2023-24.pdf</span>
            <span className="text-[11px] bg-[#f1f5f9] px-2 py-0.5 rounded text-[#475569]">48 Pages</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Zoom controls */}
          <div className="flex items-center border border-[#e2e8f0] rounded-lg overflow-hidden bg-[#f8fafc]">
            <button
              onClick={() => setZoomLevel((z) => Math.max(80, z - 10))}
              className="px-2 py-1 text-xs text-[#64748b] hover:bg-[#e2e8f0]"
            >
              −
            </button>
            <span className="px-2 text-xs font-mono text-[#334155]">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
              className="px-2 py-1 text-xs text-[#64748b] hover:bg-[#e2e8f0]"
            >
              +
            </button>
          </div>

          {/* Page selector */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-[#64748b] mr-1">Page:</span>
            <div className="flex border border-[#e2e8f0] rounded-lg overflow-hidden">
              {pdfPages.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setActivePage(p);
                    const match = extractedFields.find((f) => f.page === p);
                    if (match) setSelectedField(match);
                  }}
                  className={`w-9 h-7 text-xs font-semibold transition-colors ${
                    activePage === p ? 'bg-[#1d4ed8] text-white' : 'text-[#64748b] bg-white hover:bg-[#f8fafc]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <Button variant="secondary" size="xs" icon={<IcoDl />}>Download PDF</Button>
        </div>
      </div>

      {/* ── Side-by-Side Split Workspace ────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Drawer: Grounding Citations & Extracted Fields */}
        <div className="w-[380px] border-r border-[#e2e8f0] bg-white flex flex-col overflow-y-auto">
          <div className="p-3.5 border-b border-[#f1f5f9] bg-[#f8fafc]">
            <p className="text-xs font-bold text-[#0f172a] uppercase tracking-wider">
              AI Grounding & Bounding Boxes
            </p>
            <p className="text-[11px] text-[#64748b] mt-0.5">
              Click any extracted entity to highlight its exact coordinate in the PDF.
            </p>
          </div>

          <div className="p-3 space-y-2.5 flex-1">
            {extractedFields.map((field) => (
              <div
                key={field.id}
                onClick={() => {
                  setSelectedField(field);
                  setActivePage(field.page);
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  selectedField.id === field.id
                    ? 'border-[#1d4ed8] bg-[#eff6ff] shadow-sm'
                    : 'border-[#e2e8f0] bg-white hover:border-[#cbd5e1]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#64748b] uppercase">Page {field.page}</span>
                  <StatusBadge status={field.status} size="xs" />
                </div>
                <p className="text-xs font-semibold text-[#0f172a]">{field.label}</p>
                <p className={`font-mono text-sm font-bold mt-1 ${field.status === 'failed' ? 'text-[#dc2626]' : 'text-[#16a34a]'}`}>
                  {field.value}
                </p>

                <div className="mt-2 pt-2 border-t border-[#e2e8f0]/60">
                  <p className="text-[10px] text-[#475569] font-medium">Mapped Tender Rule:</p>
                  <p className="text-[11px] text-[#1d4ed8] font-semibold">{field.tenderClauseRef}</p>
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-[#64748b]">
                  <span>OCR Grounding:</span>
                  <span className="font-mono font-semibold">{field.confidence}% match</span>
                </div>
              </div>
            ))}
          </div>

          {/* Active Citation Callout Box */}
          {selectedField && (
            <div className="p-3 bg-[#f8fafc] border-t border-[#e2e8f0]">
              <p className="text-[11px] font-bold text-[#334155] uppercase mb-1">Verified Exact Quote:</p>
              <div className="p-2.5 bg-white border border-[#cbd5e1] rounded-lg text-xs text-[#1e293b] font-mono leading-relaxed">
                "{selectedField.exactQuote}"
              </div>
            </div>
          )}
        </div>

        {/* Right Canvas: Highlighted Document Simulation */}
        <div className="flex-1 bg-[#475569] overflow-y-auto p-6 flex justify-center items-start">
          <div
            className="bg-white shadow-2xl rounded-lg relative transition-transform duration-200"
            style={{
              width: `${595 * (zoomLevel / 100)}px`,
              minHeight: '842px',
              padding: '36px',
            }}
          >
            {/* Header of Simulated PDF */}
            <div className="flex items-start justify-between pb-3 mb-5 border-b-2 border-[#0f172a]">
              <div>
                <p className="text-[11px] font-extrabold text-[#0f172a] tracking-wider uppercase">
                  MEDEQUIP TECHNOLOGIES PVT. LTD.
                </p>
                <p className="text-[8px] text-[#64748b] mt-0.5">CIN: U33110MH2009PTC193412 · Mumbai, Maharashtra</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-[#0f172a]">ANNUAL AUDIT REPORT 2023-24</p>
                <p className="text-[8px] text-[#64748b]">Financial Year: April 2023 – March 2024</p>
              </div>
            </div>

            {/* Page 14 Content: Financial Highlights */}
            {activePage === 14 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-[#0f172a] uppercase">5. Key Operational Financial Summary</p>
                  <span className="text-[9px] text-[#94a3b8]">Page 14 of 48</span>
                </div>
                <p className="text-[9px] text-[#475569] leading-relaxed mb-4">
                  The audited statement below illustrates the standalone financial performance of the entity for the financial year concluded on March 31, 2024, prepared in conformity with Section 133 of the Companies Act, 2013:
                </p>

                {/* Table with Bounding Box Highlights */}
                <div className="relative border border-[#cbd5e1] rounded overflow-hidden mb-4">
                  <table className="w-full text-[9px] border-collapse">
                    <thead>
                      <tr className="bg-[#f1f5f9] text-[#334155] border-b border-[#cbd5e1]">
                        <th className="px-2.5 py-2 text-left font-bold">Particulars / Line Item</th>
                        <th className="px-2.5 py-2 text-right font-bold">FY 2023-24 (₹)</th>
                        <th className="px-2.5 py-2 text-right font-bold">FY 2022-23 (₹)</th>
                        <th className="px-2.5 py-2 text-right font-bold">FY 2021-22 (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      {/* Row 1: Revenue from operations */}
                      <tr className="relative bg-[#fffbeb]">
                        <td className="px-2.5 py-2 font-bold text-[#0f172a]">
                          I. Revenue from Operations
                        </td>
                        <td className="px-2.5 py-2 text-right font-mono font-bold text-[#dc2626]">
                          7,82,34,950
                        </td>
                        <td className="px-2.5 py-2 text-right font-mono text-[#475569]">8,12,18,200</td>
                        <td className="px-2.5 py-2 text-right font-mono text-[#475569]">7,24,66,400</td>
                      </tr>

                      <tr>
                        <td className="px-2.5 py-2 text-[#475569]">II. Other Operating Income</td>
                        <td className="px-2.5 py-2 text-right font-mono">18,42,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">14,18,500</td>
                        <td className="px-2.5 py-2 text-right font-mono">11,32,000</td>
                      </tr>

                      {/* Row 3: Total Revenue */}
                      <tr className="bg-[#f8fafc] font-semibold">
                        <td className="px-2.5 py-2 text-[#0f172a]">III. Total Revenue (I + II)</td>
                        <td className="px-2.5 py-2 text-right font-mono font-bold text-[#0f172a]">8,00,76,950</td>
                        <td className="px-2.5 py-2 text-right font-mono">8,26,36,700</td>
                        <td className="px-2.5 py-2 text-right font-mono">7,35,98,400</td>
                      </tr>

                      <tr>
                        <td className="px-2.5 py-2 text-[#475569]">IV. Cost of Raw Materials & Consumables</td>
                        <td className="px-2.5 py-2 text-right font-mono">4,21,18,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">4,38,42,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">3,91,22,000</td>
                      </tr>

                      <tr>
                        <td className="px-2.5 py-2 text-[#475569]">V. Employee Benefit Expenses</td>
                        <td className="px-2.5 py-2 text-right font-mono">1,82,00,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">1,74,00,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">1,56,00,000</td>
                      </tr>

                      <tr className="bg-[#f0fdf4]">
                        <td className="px-2.5 py-2 font-bold text-[#166534]">VI. Net Profit After Tax (PAT)</td>
                        <td className="px-2.5 py-2 text-right font-mono font-bold text-[#16a34a]">68,42,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">82,18,000</td>
                        <td className="px-2.5 py-2 text-right font-mono">71,44,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Simulated Statutory Auditor Stamp */}
                <div className="mt-8 p-3 border-2 border-dashed border-[#94a3b8] rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold text-[#334155]">AUDITED AS PER BOOKS OF ACCOUNTS</p>
                    <p className="text-[8px] text-[#64748b]">M/s Sharma & Associates, Chartered Accountants</p>
                    <p className="text-[8px] font-mono text-[#2563eb] mt-0.5">ICAI UDIN: 24089123AAAAAA1234</p>
                  </div>
                  <div className="w-16 h-16 rounded-full border-2 border-[#2563eb] flex items-center justify-center text-[7px] text-[#2563eb] font-bold text-center uppercase rotate-[-12deg]">
                    ICAI UDIN<br />VERIFIED<br />FY24
                  </div>
                </div>
              </div>
            )}

            {/* Page 16 Content: Balance Sheet */}
            {activePage === 16 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-[#0f172a] uppercase">7. Balance Sheet & Net Worth Statement</p>
                  <span className="text-[9px] text-[#94a3b8]">Page 16 of 48</span>
                </div>
                <div className="p-3 bg-[#f0fdf4] border border-[#bbf7d0] rounded-lg mb-4">
                  <p className="text-[10px] font-bold text-[#166534]">Net Worth Calculation:</p>
                  <p className="text-[9px] text-[#14532d] mt-0.5">
                    Paid-up Capital (₹2.00 Cr) + Free Reserves (₹2.18 Cr) = <strong>₹4,18,92,300 (Positive Net Worth)</strong>
                  </p>
                </div>
              </div>
            )}

            {activePage === 15 && (
              <div className="text-center py-20 text-[#94a3b8]">
                <p className="text-xs font-medium">Page 15: Notes to Financial Statements & Depreciation Schedules</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

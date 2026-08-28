import React, { useState } from 'react';
import { Card, Button, StatusBadge, ScoreRing, Tabs, Tag, IcoDoc, IcoDl, IcoEye } from '../components/ui';
import { BIDDERS, REQUIREMENTS, DOCUMENTS } from '../data';
import type { Screen } from '../data';

export default function TenderDetails({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [tab, setTab] = useState('Bidders');

  const personaColor: Record<string, string> = {
    Compliant: 'bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0]',
    'Gatekeeper Failure': 'bg-[#fef2f2] text-[#dc2626] border-[#fecaca]',
    'Manual Review': 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
    'Trader MSME Trap': 'bg-[#fef2f2] text-[#b91c1c] border-[#fca5a5]',
    'Cartel / Collusion': 'bg-[#fdf2f8] text-[#be185d] border-[#fbcfe8]',
  };

  return (
    <div className="p-6 max-w-[1200px]">
      {/* ── Header ─────────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
            <button onClick={() => setScreen('tenders')} className="hover:text-[#1d4ed8]">
              Tenders
            </button>
            <span>›</span>
            <span className="text-[#0f172a] font-medium">T-2024-0041</span>
          </div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">
            Supply of Advanced Medical Equipment – ICU Ventilators
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono text-xs text-[#64748b] bg-[#f1f5f9] px-2.5 py-0.5 rounded">
              GEM/2024/B/4182934
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#fffbeb] text-[#d97706] border border-[#fde68a]">
              Technical Evaluation Stage
            </span>
            <span className="text-xs text-[#64748b]">Ministry of Health & Family Welfare</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<IcoDl />}>
            Export Evaluation Report
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setScreen('compliance-verification')}
          >
            Run 4-Stage Verification
          </Button>
        </div>
      </div>

      {/* ── Meta strip ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[
          { label: 'Estimated Tender Value', value: '₹18.50 Cr' },
          { label: 'Submission Deadline', value: '15 Dec 2024' },
          { label: 'Evaluation Criteria', value: '8 (6 Mandatory)' },
          { label: 'Bidders Participating', value: `${BIDDERS.length} Envelopes` },
          { label: 'Corrigendum Status', value: 'v1.1 Active' },
        ].map((m) => (
          <Card key={m.label}>
            <p className="text-xs text-[#94a3b8]">{m.label}</p>
            <p className="text-sm font-semibold text-[#0f172a] mt-0.5">{m.value}</p>
          </Card>
        ))}
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────────────── */}
      <Tabs
        tabs={['Bidders', 'Requirements', 'Documents', 'Corrigendum History']}
        active={tab}
        onChange={setTab}
      />

      <div className="mt-5">
        {tab === 'Bidders' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#64748b]">
                {BIDDERS.length} bidder envelopes uploaded — 4 evaluated through AI engine
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setScreen('compliance-verification')}
              >
                Open Comparative Matrix
              </Button>
            </div>

            {BIDDERS.map((b) => (
              <Card key={b.id} padding={false}>
                <div
                  className="p-4 flex items-center gap-5 cursor-pointer hover:bg-[#f8fafc] rounded-xl transition-colors"
                  onClick={() => setScreen('bidder-profile')}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#eff6ff] flex items-center justify-center text-sm font-bold text-[#1d4ed8] flex-shrink-0">
                    {b.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-[#0f172a]">{b.name}</p>
                      {b.personaType && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            personaColor[b.personaType] || 'bg-[#f1f5f9] text-[#64748b]'
                          }`}
                        >
                          {b.personaType}
                        </span>
                      )}
                      {b.msme && <Tag color="teal">MSME</Tag>}
                      {b.startupIndia && <Tag color="purple">Startup India</Tag>}
                    </div>
                    <p className="text-xs text-[#64748b] mt-0.5 font-mono">{b.cin}</p>
                    <p className="text-xs text-[#94a3b8] mt-0.5">
                      {b.city}, {b.state} · GSTIN: <span className="font-mono">{b.gstin}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-xs text-[#94a3b8] mb-1">Compliance Score</p>
                      <ScoreRing score={b.complianceScore} size={48} />
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-[#94a3b8] mb-1">Criteria Met</p>
                      <p className="text-sm font-bold text-[#0f172a]">
                        {b.requirementsMet}/{b.requirementsTotal}
                      </p>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-[#94a3b8] mb-1">Declared Turnover</p>
                      <p className="text-sm font-bold text-[#0f172a]">{b.turnover}</p>
                    </div>

                    <StatusBadge status={b.status} />

                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setScreen('document-viewer'); }}>
                      <IcoEye />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'Requirements' && (
          <Card padding={false}>
            <div className="p-3 bg-[#f8fafc] border-b border-[#e2e8f0]">
              <p className="text-xs font-bold text-[#475569] uppercase">Mandated Tender Criteria</p>
            </div>
            <div className="divide-y divide-[#f1f5f9]">
              {REQUIREMENTS.map((r) => (
                <div key={r.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-[#94a3b8]">{r.id}</span>
                      <span className="text-xs font-bold text-[#1d4ed8]">{r.stage}</span>
                      {r.mandatory && <span className="text-[10px] font-bold text-[#dc2626] bg-[#fef2f2] px-1.5 py-0.5 rounded">MANDATORY</span>}
                    </div>
                    <p className="text-sm font-medium text-[#0f172a] mt-1">{r.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-[#0f172a]">{r.value} {r.unit}</p>
                    <p className="text-[11px] text-[#64748b]">{r.aiConfidence}% extraction confidence</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === 'Documents' && (
          <div className="space-y-2">
            {DOCUMENTS.map((d) => (
              <Card key={d.id} padding={false}>
                <div
                  className="px-4 py-3 flex items-center gap-4 cursor-pointer hover:bg-[#f8fafc] rounded-xl"
                  onClick={() => setScreen('document-viewer')}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#f1f5f9] flex items-center justify-center text-[#64748b] flex-shrink-0">
                    <IcoDoc />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0f172a] truncate">{d.name}</p>
                    <p className="text-xs text-[#94a3b8] mt-0.5">
                      {d.type} · {d.size} · {d.pages} pages · {d.fieldsExtracted} fields extracted
                    </p>
                  </div>
                  <StatusBadge status={d.status} size="xs" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'Corrigendum History' && (
          <Card>
            <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">
              Tender Corrigendum Version Log
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-[#1d4ed8]">Corrigendum No. 1 (v1.1)</span>
                  <span className="text-[10px] text-[#64748b]">04 Nov 2024, 11:30</span>
                </div>
                <p className="text-xs text-[#334155]">
                  Extended bid submission deadline to 15 Dec 2024. Relaxed ISO standard to allow ISO 13485 or ISO 9001 equivalent.
                </p>
                <span className="text-[10px] text-[#16a34a] font-semibold mt-1 inline-block">✓ System re-evaluated affected clauses automatically</span>
              </div>
              <div className="p-3 bg-white border border-[#f1f5f9] rounded-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-[#0f172a]">Original Tender NIT (v1.0)</span>
                  <span className="text-[10px] text-[#64748b]">01 Nov 2024, 10:00</span>
                </div>
                <p className="text-xs text-[#64748b]">Initial tender publication on GeM portal with 8 clauses.</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

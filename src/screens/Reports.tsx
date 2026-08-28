import React, { useState } from 'react';
import { Card, Button, Tabs, IcoDoc, IcoDl, IcoEye } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { Screen } from '../data';

const reports = [
  {
    id: 'RPT-001',
    title: 'Compliance Evaluation Report',
    tender: 'T-2024-0041',
    type: 'Compliance',
    generated: '12 Nov 2024, 16:45',
    pages: 18,
    format: 'PDF',
  },
  {
    id: 'RPT-002',
    title: 'Bidder Comparison Matrix',
    tender: 'T-2024-0041',
    type: 'Evaluation',
    generated: '12 Nov 2024, 16:45',
    pages: 8,
    format: 'PDF + Excel',
  },
  {
    id: 'RPT-003',
    title: 'Risk Assessment Summary',
    tender: 'T-2024-0041',
    type: 'Risk',
    generated: '12 Nov 2024, 16:46',
    pages: 12,
    format: 'PDF',
  },
  {
    id: 'RPT-004',
    title: 'Audit Trail Export',
    tender: 'T-2024-0041',
    type: 'Audit',
    generated: '12 Nov 2024, 17:00',
    pages: 4,
    format: 'PDF + CSV',
  },
];

const bidderComparison = [
  { name: 'Healthtech Sol.', score: 91 },
  { name: 'SurgiCare', score: 88 },
  { name: 'Apex Medical', score: 74 },
  { name: 'Medequip Tech', score: 52 },
];

const typeColors: Record<string, string> = {
  Compliance: 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]',
  Evaluation: 'bg-[#f5f3ff] text-[#7c3aed] border-[#ddd6fe]',
  Risk: 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
  Audit: 'bg-[#f1f5f9] text-[#64748b] border-[#e2e8f0]',
};

export default function Reports({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [tab, setTab] = useState('Generated Reports');

  return (
    <div className="p-6 max-w-[1100px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Reports</h1>
          <p className="text-sm text-[#64748b] mt-0.5">Compliance, evaluation and audit reports for all tenders</p>
        </div>
        <Button variant="primary" size="sm">+ Generate Report</Button>
      </div>

      <Tabs tabs={['Generated Reports', 'Analytics', 'Scheduled']} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'Generated Reports' && (
          <div className="space-y-3">
            {reports.map((r) => (
              <Card key={r.id} padding={false}>
                <div className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] flex items-center justify-center text-[#64748b] flex-shrink-0">
                    <IcoDoc />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-semibold text-[#0f172a]">{r.title}</p>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${typeColors[r.type]}`}>{r.type}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#94a3b8]">
                      <span className="font-mono">{r.tender}</span>
                      <span>·</span>
                      <span>{r.pages} pages</span>
                      <span>·</span>
                      <span>{r.format}</span>
                      <span>·</span>
                      <span>{r.generated}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" icon={<IcoEye />}>Preview</Button>
                    <Button variant="secondary" size="sm" icon={<IcoDl />}>Download</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'Analytics' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-5">
              <Card padding={false}>
                <div className="p-4 border-b border-[#f1f5f9]">
                  <h3 className="font-display text-sm font-semibold text-[#0f172a]">Bidder Compliance Scores — T-2024-0041</h3>
                </div>
                <div className="p-4">
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={bidderComparison} margin={{ top: 4, right: 10, bottom: 0, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                      <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                        {bidderComparison.map((entry) => (
                          <Cell key={entry.name} fill={entry.score >= 80 ? '#16a34a' : entry.score >= 65 ? '#d97706' : '#dc2626'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card>
                <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-4">Qualification Summary</h3>
                <div className="space-y-3">
                  {[
                    { bidder: 'Healthtech Solutions India', score: 91, status: 'Qualified', color: 'text-[#16a34a]' },
                    { bidder: 'SurgiCare Instruments', score: 88, status: 'Qualified', color: 'text-[#16a34a]' },
                    { bidder: 'Apex Medical Devices', score: 74, status: 'Under Review', color: 'text-[#d97706]' },
                    { bidder: 'Medequip Technologies', score: 52, status: 'Disqualified', color: 'text-[#dc2626]' },
                  ].map((b) => (
                    <div key={b.bidder} className="flex items-center justify-between py-1.5 border-b border-[#f9fafb]">
                      <div>
                        <p className="text-xs font-medium text-[#374151]">{b.bidder}</p>
                        <p className={`text-xs font-semibold ${b.color}`}>{b.status}</p>
                      </div>
                      <span className={`font-mono font-bold text-sm ${b.color}`}>{b.score}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {tab === 'Scheduled' && (
          <div className="text-center py-16 text-[#94a3b8] text-sm">
            <IcoDoc />
            <p className="mt-3 font-medium text-[#374151]">No scheduled reports</p>
            <p className="text-xs mt-1">Configure automatic report generation for tenders</p>
            <Button variant="secondary" size="sm" className="mt-4">Configure Schedule</Button>
          </div>
        )}
      </div>
    </div>
  );
}

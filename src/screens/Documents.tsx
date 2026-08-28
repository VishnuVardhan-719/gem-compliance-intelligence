import React, { useState } from 'react';
import { Card, Button, StatusBadge, ConfBar, IcoUpload, IcoDoc, IcoEye, IcoDl } from '../components/ui';
import { DOCUMENTS } from '../data';
import type { Screen } from '../data';

export default function Documents({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [dragging, setDragging] = useState(false);

  const stats = [
    { label: 'Total Documents', value: DOCUMENTS.length.toString() },
    { label: 'Verified', value: DOCUMENTS.filter(d => d.status === 'verified').length.toString(), color: 'text-[#16a34a]' },
    { label: 'Failed', value: DOCUMENTS.filter(d => d.status === 'failed').length.toString(), color: 'text-[#dc2626]' },
    { label: 'Review', value: DOCUMENTS.filter(d => d.status === 'review').length.toString(), color: 'text-[#d97706]' },
  ];

  return (
    <div className="p-6 max-w-[1000px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Documents</h1>
          <p className="text-sm text-[#64748b] mt-0.5">Medequip Technologies — T-2024-0041</p>
        </div>
        <Button variant="primary" icon={<IcoUpload />}>Upload Document</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-xs text-[#64748b]">{s.label}</p>
            <p className={`font-display text-2xl font-bold mt-0.5 ${s.color || 'text-[#0f172a]'}`}>{s.value}</p>
          </Card>
        ))}
      </div>

      {/* Upload zone */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 mb-5 flex flex-col items-center transition-colors cursor-pointer ${dragging ? 'border-[#1d4ed8] bg-[#eff6ff]' : 'border-[#e2e8f0] hover:border-[#1d4ed8] hover:bg-[#f8fafc]'}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); }}
      >
        <div className="w-12 h-12 rounded-xl bg-[#eff6ff] flex items-center justify-center mb-2 text-[#1d4ed8]"><IcoUpload /></div>
        <p className="text-sm font-semibold text-[#0f172a]">Drop documents here</p>
        <p className="text-xs text-[#94a3b8] mt-0.5">PDF, max 50MB — AI will extract fields automatically</p>
      </div>

      {/* Documents list */}
      <Card padding={false}>
        <div className="px-4 py-3 border-b border-[#f1f5f9] bg-[#f8fafc] flex items-center justify-between">
          <p className="text-xs font-semibold text-[#64748b] uppercase tracking-wide">Submitted Documents</p>
          <p className="text-xs text-[#94a3b8]">{DOCUMENTS.length} files</p>
        </div>
        <div className="divide-y divide-[#f9fafb]">
          {DOCUMENTS.map((doc) => (
            <div key={doc.id} className="px-4 py-4 hover:bg-[#f8fafc] transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${doc.status === 'failed' ? 'bg-[#fef2f2]' : doc.status === 'verified' ? 'bg-[#f0fdf4]' : doc.status === 'review' ? 'bg-[#fffbeb]' : 'bg-[#f1f5f9]'}`}>
                  <IcoDoc />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-medium text-[#0f172a] truncate">{doc.name}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#94a3b8]">
                    <span>{doc.type}</span>
                    <span>·</span>
                    <span>{doc.size}</span>
                    <span>·</span>
                    <span>{doc.pages} pages</span>
                    <span>·</span>
                    <span>{doc.fieldsExtracted} fields extracted</span>
                    <span>·</span>
                    <span>{doc.uploadedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="w-28">
                    <p className="text-[10px] text-[#94a3b8] mb-1">AI Confidence</p>
                    <ConfBar value={doc.confidence} />
                  </div>
                  <StatusBadge status={doc.status} size="xs" />
                  <div className="flex gap-1">
                    <Button variant="ghost" size="xs" icon={<IcoEye />} onClick={() => setScreen('document-viewer')} />
                    <Button variant="ghost" size="xs" icon={<IcoDl />} />
                  </div>
                </div>
              </div>

              {doc.status === 'failed' && (
                <div className="mt-2.5 ml-14 p-2 bg-[#fef2f2] border border-[#fecaca] rounded-lg">
                  <p className="text-xs text-[#dc2626] font-medium">
                    Verification Failed: Extracted turnover (₹7.8 Cr) does not meet minimum requirement (₹10 Cr). Difference: ₹2.2 Cr.
                  </p>
                  <button className="text-xs text-[#dc2626] underline mt-1" onClick={() => setScreen('document-viewer')}>View evidence →</button>
                </div>
              )}
              {doc.status === 'review' && (
                <div className="mt-2.5 ml-14 p-2 bg-[#fffbeb] border border-[#fde68a] rounded-lg">
                  <p className="text-xs text-[#d97706] font-medium">
                    Review Required: ISO certificate expiry date is 14 November 2024 — within the evaluation period. Manual verification needed.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

import React, { useState } from 'react';
import { Card, Button, StatusBadge, ConfBar, Alert, IcoEdit, IcoCheck, IcoInfo, Tag } from '../components/ui';
import { REQUIREMENTS } from '../data';
import type { Screen, Requirement } from '../data';

export default function RequirementExtraction({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [reqs, setReqs] = useState(REQUIREMENTS);
  const [editId, setEditId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [approved, setApproved] = useState(false);

  function startEdit(r: Requirement) {
    setEditId(r.id);
    setEditValue(r.value);
  }

  function saveEdit(id: string) {
    setReqs((rs) => rs.map((r) => r.id === id ? { ...r, value: editValue } : r));
    setEditId(null);
  }

  const groups = Array.from(new Set(reqs.map((r) => r.category)));
  const avgConf = Math.round(reqs.reduce((s, r) => s + r.aiConfidence, 0) / reqs.length);

  return (
    <div className="p-6 max-w-[960px]">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#64748b] mb-1">
            <button onClick={() => setScreen('create-tender')} className="hover:text-[#1d4ed8]">Create Tender</button>
            <span>›</span>
            <span className="text-[#0f172a] font-medium">Requirement Extraction</span>
          </div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">AI Extracted Requirements</h1>
          <p className="text-sm text-[#64748b] mt-0.5">T-2024-0041 — Supply of Advanced Medical Equipment</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setScreen('create-tender')}>← Back</Button>
          <Button
            variant="primary"
            icon={approved ? <IcoCheck /> : undefined}
            onClick={() => { setApproved(true); setTimeout(() => setScreen('tender-details'), 800); }}
            className={approved ? 'bg-[#16a34a] border-[#16a34a]' : ''}
          >
            {approved ? 'Approved — Proceeding…' : 'Approve & Save Requirements'}
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <Card><p className="text-xs text-[#64748b]">Requirements Extracted</p><p className="font-display text-2xl font-bold text-[#0f172a] mt-0.5">{reqs.length}</p></Card>
        <Card><p className="text-xs text-[#64748b]">Mandatory</p><p className="font-display text-2xl font-bold text-[#dc2626] mt-0.5">{reqs.filter(r => r.mandatory).length}</p></Card>
        <Card><p className="text-xs text-[#64748b]">Avg. AI Confidence</p><p className="font-display text-2xl font-bold text-[#1d4ed8] mt-0.5">{avgConf}%</p></Card>
        <Card><p className="text-xs text-[#64748b]">Needs Review</p><p className="font-display text-2xl font-bold text-[#d97706] mt-0.5">{reqs.filter(r => r.aiConfidence < 85).length}</p></Card>
      </div>

      <Alert type="warning" title="Officer Review Required">2 requirements have AI confidence below 85%. Please verify these manually before approving.</Alert>

      <div className="mt-5 space-y-4">
        {groups.map((group) => (
          <Card key={group} padding={false}>
            <div className="px-5 py-3 border-b border-[#f1f5f9] bg-[#f8fafc] flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#64748b]">{group}</h3>
              <span className="text-xs text-[#94a3b8]">{reqs.filter(r => r.category === group).length} requirements</span>
            </div>
            <div className="divide-y divide-[#f9fafb]">
              {reqs.filter((r) => r.category === group).map((req) => (
                <div key={req.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] text-[#94a3b8]">{req.id}</span>
                        {req.mandatory && <Tag color="orange">Mandatory</Tag>}
                        {req.aiConfidence < 85 && <Tag color="purple">Low Confidence</Tag>}
                      </div>
                      <p className="text-sm font-medium text-[#0f172a] mb-2">{req.description}</p>
                      <div className="flex items-center gap-3">
                        {editId === req.id ? (
                          <div className="flex items-center gap-2">
                            <input
                              className="h-7 text-sm border border-[#1d4ed8] rounded px-2 focus:outline-none w-32 font-mono font-semibold text-[#1d4ed8]"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              autoFocus
                            />
                            {req.unit && <span className="text-xs text-[#64748b]">{req.unit}</span>}
                            <Button variant="primary" size="xs" onClick={() => saveEdit(req.id)}>Save</Button>
                            <Button variant="ghost" size="xs" onClick={() => setEditId(null)}>Cancel</Button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#1d4ed8] font-mono">{req.value}</span>
                            {req.unit && <span className="text-xs text-[#64748b]">{req.unit}</span>}
                            <button onClick={() => startEdit(req)} className="text-[#94a3b8] hover:text-[#374151] transition-colors">
                              <IcoEdit />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 flex-shrink-0 w-32">
                      <div className="text-xs text-[#64748b] mb-0.5 text-right">AI Confidence</div>
                      <ConfBar value={req.aiConfidence} />
                    </div>
                  </div>

                  {req.aiConfidence < 85 && (
                    <div className="mt-3 p-2.5 bg-[#fffbeb] border border-[#fde68a] rounded-lg flex items-start gap-2">
                      <IcoInfo />
                      <p className="text-xs text-[#92400e]">
                        Low confidence extraction. Source text ambiguous — please verify against page 12 of the tender document before approving.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-5 flex justify-between">
        <Button variant="ghost" size="sm">+ Add Requirement Manually</Button>
        <div className="flex gap-2">
          <Button variant="secondary">Save Draft</Button>
          <Button variant="primary" onClick={() => { setApproved(true); setTimeout(() => setScreen('tender-details'), 800); }}>
            Approve & Activate Tender →
          </Button>
        </div>
      </div>
    </div>
  );
}

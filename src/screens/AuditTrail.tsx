import React, { useState } from 'react';
import { Card, Button, Input, Select, IcoSearch, IcoDl } from '../components/ui';
import { AUDIT_TRAIL } from '../data';
import type { Screen } from '../data';

const roleColors: Record<string, string> = {
  System: 'bg-[#f1f5f9] text-[#64748b]',
  'Senior Procurement Officer': 'bg-[#eff6ff] text-[#1d4ed8]',
  'Procurement Officer': 'bg-[#f5f3ff] text-[#7c3aed]',
};

const actionColors: Record<string, string> = {
  'Manual Review Decision': 'bg-[#fef2f2] text-[#dc2626]',
  'Compliance Verification Completed': 'bg-[#f0fdf4] text-[#16a34a]',
  'Document Processing': 'bg-[#eff6ff] text-[#1d4ed8]',
  'Document Upload': 'bg-[#f1f5f9] text-[#64748b]',
  'Requirement Extraction Approved': 'bg-[#f5f3ff] text-[#7c3aed]',
  'Tender Created': 'bg-[#fff7ed] text-[#c2410c]',
};

// Realistic mock SHA-256 hash chaining
const hashes = [
  { block: '#108', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', prev: '7d5a99f603f231d539017162660927bdc67cba8e0fe0e9d6d6003f749ebd1110' },
  { block: '#107', hash: '7d5a99f603f231d539017162660927bdc67cba8e0fe0e9d6d6003f749ebd1110', prev: '9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7' },
  { block: '#106', hash: '9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7', prev: '01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b' },
  { block: '#105', hash: '01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b', prev: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae' },
  { block: '#104', hash: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae', prev: 'fc92a6c8e317c91c33f2187b5a83a31c5040f7b0be774e1d51a66d03046f8812' },
];

export default function AuditTrail({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [search, setSearch] = useState('');
  const [verifiedAll, setVerifiedAll] = useState(true);

  const entries = AUDIT_TRAIL.filter(
    (e) =>
      !search ||
      e.action.toLowerCase().includes(search.toLowerCase()) ||
      e.actor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-[1100px]">
      {/* ── Top Header ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#0f172a]">Immutable Audit Trail</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            SHA-256 Cryptographically Hash-Chained Activity Log — Tender T-2024-0041
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<IcoDl />}>
            Export Signed JSON Log
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setVerifiedAll(true)}
            className="bg-[#16a34a] border-[#16a34a]"
          >
            ✓ Verify Hash Integrity
          </Button>
        </div>
      </div>

      {/* ── Cryptographic Integrity Banner ──────────────────────────────────── */}
      <div className="mb-5 p-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#16a34a] flex items-center justify-center text-white font-bold text-lg">
            🔒
          </div>
          <div>
            <p className="text-xs font-bold text-[#14532d] uppercase tracking-wider">
              Cryptographic Hash-Chain Status: Valid & Untampered
            </p>
            <p className="text-[11px] text-[#166534] mt-0.5">
              All 108 decision events, AI extraction payloads, and officer justifications are anchored in sequential SHA-256 blocks.
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono text-[#15803d] font-bold bg-white px-2.5 py-1 rounded border border-[#86efac]">
            ROOT HASH: e3b0c442...7852b855
          </span>
        </div>
      </div>

      {/* ── Search & Filter Controls ────────────────────────────────────────── */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1">
          <Input
            placeholder="Search actions, officers, entity IDs, or SHA-256 hashes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftEl={<IcoSearch />}
          />
        </div>
        <Select>
          <option>All Actors (System & Officers)</option>
          <option>System (Deterministic Engine)</option>
          <option>Procurement Officers</option>
        </Select>
        <Select>
          <option>All Actions</option>
          <option>Disqualification & Overrides</option>
          <option>Verification Pipeline Runs</option>
        </Select>
      </div>

      {/* ── Sequential Timeline ────────────────────────────────────────────── */}
      <Card padding={false}>
        <div className="px-4 py-3 border-b border-[#e2e8f0] bg-[#f8fafc] flex items-center justify-between">
          <p className="text-xs font-bold text-[#475569] uppercase tracking-wide">
            {entries.length} Sequenced Audit Blocks
          </p>
          <span className="text-xs text-[#16a34a] font-semibold">● Live Sync Active</span>
        </div>

        <div className="relative px-4 py-4">
          <div className="absolute left-8 top-4 bottom-4 w-px bg-[#e2e8f0]" />
          <div className="space-y-4">
            {entries.map((entry, i) => {
              const hashObj = hashes[i] || { block: `#${100 - i}`, hash: '01ba4719c80b6fe911b091a7c05124b6', prev: '2c26b46b68ffc68ff99b45' };
              return (
                <div key={entry.id} className="flex gap-4 relative">
                  <div className="w-8 flex items-start justify-center flex-shrink-0 pt-1 relative z-10">
                    <div className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#1d4ed8] flex-shrink-0" />
                  </div>
                  <div className="flex-1 bg-white border border-[#e2e8f0] rounded-xl p-4 hover:border-[#cbd5e1] transition-all shadow-xs">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold bg-[#f1f5f9] text-[#475569] px-2 py-0.5 rounded">
                          {hashObj.block}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            actionColors[entry.action] || 'bg-[#f1f5f9] text-[#64748b]'
                          }`}
                        >
                          {entry.action}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#94a3b8] flex-shrink-0">{entry.timestamp}</span>
                    </div>

                    <p className="text-xs text-[#334155] leading-relaxed mb-3">{entry.details}</p>

                    {/* Hash block footer */}
                    <div className="p-2 bg-[#f8fafc] rounded border border-[#f1f5f9] text-[10px] font-mono text-[#64748b] mb-3 space-y-0.5">
                      <div className="flex justify-between">
                        <span>Block Hash: <strong className="text-[#0f172a]">{hashObj.hash}</strong></span>
                        <span className="text-[#16a34a] font-semibold">✓ Verified</span>
                      </div>
                      <div className="text-[#94a3b8]">Prev Hash: {hashObj.prev}</div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap text-xs text-[#64748b]">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-[#eff6ff] flex items-center justify-center text-[9px] font-bold text-[#1d4ed8]">
                          {entry.actor.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                        </div>
                        <span className="font-medium text-[#0f172a]">{entry.actor}</span>
                      </div>
                      <span>•</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${roleColors[entry.role] || 'bg-[#f1f5f9] text-[#64748b]'}`}>
                        {entry.role}
                      </span>
                      <span>•</span>
                      <span>Entity: <span className="font-mono font-medium text-[#0f172a]">{entry.entityId}</span></span>
                      <span>•</span>
                      <span>IP: <span className="font-mono">{entry.ip}</span></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}

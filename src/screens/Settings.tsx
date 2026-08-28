import React, { useState } from 'react';
import { Card, Button, Input, Select, Tabs, Tag, StatusBadge } from '../components/ui';
import type { Screen } from '../data';

const users = [
  { name: 'Rajesh Kumar', email: 'rajesh.kumar@meity.gov.in', role: 'Sr. Procurement Officer', status: 'verified' as const, last: '12 Nov 2024' },
  { name: 'Priya Sharma', email: 'priya.sharma@meity.gov.in', role: 'Procurement Officer', status: 'verified' as const, last: '12 Nov 2024' },
  { name: 'Vikram Nair', email: 'vikram.nair@nic.in', role: 'Reviewer', status: 'verified' as const, last: '11 Nov 2024' },
  { name: 'Ananya Singh', email: 'ananya.singh@meity.gov.in', role: 'Auditor', status: 'unverified' as const, last: 'Never' },
];

const sources = [
  { name: 'MCA21 Company Registry', type: 'Government', status: 'verified' as const, lastSync: '12 Nov 2024, 08:00' },
  { name: 'GSTN Portal', type: 'Government', status: 'verified' as const, lastSync: '12 Nov 2024, 08:00' },
  { name: 'GeM Debarred Vendors', type: 'GeM Platform', status: 'verified' as const, lastSync: '12 Nov 2024, 06:00' },
  { name: 'CPWD Blacklist', type: 'Government', status: 'verified' as const, lastSync: '11 Nov 2024, 22:00' },
  { name: 'NIC SSO Directory', type: 'NIC', status: 'review' as const, lastSync: '10 Nov 2024, 12:00' },
  { name: 'Income Tax Returns (TRACES)', type: 'IT Dept.', status: 'failed' as const, lastSync: 'Failed — access restricted' },
];

export default function Settings({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [tab, setTab] = useState('Users & Roles');

  return (
    <div className="p-6 max-w-[1000px]">
      <div className="mb-6">
        <h1 className="font-display text-xl font-bold text-[#0f172a]">Settings</h1>
        <p className="text-sm text-[#64748b] mt-0.5">Platform configuration, users, roles and verification sources</p>
      </div>

      <Tabs tabs={['Users & Roles', 'Verification Sources', 'AI Configuration', 'Notifications']} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'Users & Roles' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#64748b]">{users.length} users</p>
              <Button variant="primary" size="sm">+ Invite User</Button>
            </div>
            <Card padding={false}>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0]">
                    {['User', 'Role', 'Status', 'Last Active', ''].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-[#64748b] uppercase tracking-wide px-4 py-2.5 bg-[#f8fafc]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.email} className="border-b border-[#f9fafb] hover:bg-[#f8fafc]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#eff6ff] flex items-center justify-center text-xs font-bold text-[#1d4ed8]">
                            {u.name.split(' ').map(w => w[0]).slice(0,2).join('')}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#0f172a]">{u.name}</p>
                            <p className="text-[10px] text-[#94a3b8]">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#374151]">{u.role}</td>
                      <td className="px-4 py-3"><StatusBadge status={u.status} size="xs" /></td>
                      <td className="px-4 py-3 text-xs text-[#64748b]">{u.last}</td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="xs">Edit</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            {/* Role definitions */}
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-3">Role Permissions</h3>
              <div className="space-y-2">
                {[
                  { role: 'Sr. Procurement Officer', perms: ['Create Tenders', 'Final Decisions', 'Override AI', 'View Audit', 'Export Reports'] },
                  { role: 'Procurement Officer', perms: ['Create Tenders', 'Review Queue', 'Manual Review', 'View Compliance'] },
                  { role: 'Reviewer', perms: ['Review Queue', 'Manual Review', 'View Compliance', 'View Documents'] },
                  { role: 'Auditor', perms: ['View Audit Trail', 'Export Reports', 'View All'] },
                ].map((r) => (
                  <div key={r.role} className="flex items-start gap-3 py-2 border-b border-[#f9fafb]">
                    <p className="text-xs font-semibold text-[#374151] w-48 flex-shrink-0">{r.role}</p>
                    <div className="flex flex-wrap gap-1">
                      {r.perms.map((p) => (
                        <span key={p} className="text-[10px] bg-[#f1f5f9] text-[#374151] px-1.5 py-0.5 rounded border border-[#e2e8f0]">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'Verification Sources' && (
          <div className="space-y-4">
            <p className="text-sm text-[#64748b]">Connected authoritative data sources for cross-verification</p>
            <Card padding={false}>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0]">
                    {['Source', 'Type', 'Status', 'Last Sync', ''].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-[#64748b] uppercase tracking-wide px-4 py-2.5 bg-[#f8fafc]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sources.map((s) => (
                    <tr key={s.name} className="border-b border-[#f9fafb] hover:bg-[#f8fafc]">
                      <td className="px-4 py-3 text-sm font-medium text-[#0f172a]">{s.name}</td>
                      <td className="px-4 py-3 text-xs text-[#64748b]">{s.type}</td>
                      <td className="px-4 py-3"><StatusBadge status={s.status} size="xs" /></td>
                      <td className="px-4 py-3 text-xs text-[#64748b]">{s.lastSync}</td>
                      <td className="px-4 py-3">
                        <Button variant="ghost" size="xs">Configure</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {tab === 'AI Configuration' && (
          <div className="space-y-4">
            <Card>
              <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-4">Extraction Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-[#f9fafb]">
                  <div>
                    <p className="text-sm font-medium text-[#374151]">Minimum Confidence Threshold</p>
                    <p className="text-xs text-[#94a3b8]">Below this threshold, fields are flagged for manual review</p>
                  </div>
                  <input type="range" min="60" max="99" defaultValue="85" className="w-32" />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#f9fafb]">
                  <div>
                    <p className="text-sm font-medium text-[#374151]">Auto-verify at High Confidence</p>
                    <p className="text-xs text-[#94a3b8]">Automatically mark as verified when confidence ≥ 95%</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-[#e2e8f0] peer-checked:bg-[#1d4ed8] rounded-full transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
                  </label>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-[#374151]">AI Model Version</p>
                    <p className="text-xs text-[#94a3b8]">Document extraction model</p>
                  </div>
                  <Select>
                    <option>BidVerify AI v2.4 (current)</option>
                    <option>BidVerify AI v2.3</option>
                  </Select>
                </div>
              </div>
            </Card>
          </div>
        )}

        {tab === 'Notifications' && (
          <Card>
            <h3 className="font-display text-sm font-semibold text-[#0f172a] mb-4">Notification Preferences</h3>
            <div className="space-y-3">
              {[
                'New tender requires requirement review',
                'Bidder document processing complete',
                'Manual review assigned to me',
                'Final decision recorded',
                'Audit trail export ready',
              ].map((n) => (
                <div key={n} className="flex items-center justify-between py-2 border-b border-[#f9fafb]">
                  <p className="text-sm text-[#374151]">{n}</p>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-[#e2e8f0] peer-checked:bg-[#1d4ed8] rounded-full transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
                  </label>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

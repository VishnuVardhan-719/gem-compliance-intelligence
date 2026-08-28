import React, { useState } from 'react';
import { Card, Button, Input, Select, Alert, IcoUpload, IcoCheck } from '../components/ui';
import type { Screen } from '../data';

type Step = 'details' | 'upload' | 'processing' | 'done';

export default function CreateTender({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [step, setStep] = useState<Step>('details');
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState('');

  function simulateUpload(name: string) {
    setFileName(name);
    setStep('processing');
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18 + 5;
      if (p >= 100) { p = 100; clearInterval(iv); setStep('done'); }
      setProgress(Math.min(p, 100));
    }, 300);
  }

  const steps = ['Tender Details', 'Upload Document', 'AI Processing'];
  const stepIdx = step === 'details' ? 0 : step === 'upload' ? 1 : 2;

  return (
    <div className="p-6 max-w-[860px]">
      <div className="mb-6">
        <h1 className="font-display text-xl font-bold text-[#0f172a]">Create New Tender</h1>
        <p className="text-sm text-[#64748b] mt-0.5">Register a tender and extract requirements using AI</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0 mb-8">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i < stepIdx ? 'bg-[#1d4ed8] text-white' : i === stepIdx ? 'bg-[#1d4ed8] text-white' : 'bg-[#e2e8f0] text-[#94a3b8]'}`}>
                {i < stepIdx ? <IcoCheck /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${i === stepIdx ? 'text-[#0f172a]' : 'text-[#94a3b8]'}`}>{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px mx-3 ${i < stepIdx ? 'bg-[#1d4ed8]' : 'bg-[#e2e8f0]'}`} />}
          </React.Fragment>
        ))}
      </div>

      {step === 'details' && (
        <div className="space-y-5">
          <Card>
            <h2 className="font-display text-sm font-semibold text-[#0f172a] mb-4">Tender Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Input label="Tender Title" placeholder="e.g. Supply of Advanced Medical Equipment – ICU Ventilators" defaultValue="Supply of Advanced Medical Equipment – ICU Ventilators" />
              </div>
              <Input label="GeM Bid Number" placeholder="GEM/2024/B/XXXXXXX" defaultValue="GEM/2024/B/4182934" />
              <Input label="Tender Reference ID" placeholder="T-2024-XXXX" defaultValue="T-2024-0041" />
              <Select label="Procuring Department">
                <option>Ministry of Health & Family Welfare</option>
                <option>Ministry of Electronics & IT</option>
                <option>Ministry of Home Affairs</option>
              </Select>
              <Select label="Category">
                <option>Medical Equipment</option>
                <option>IT Hardware</option>
                <option>Construction</option>
              </Select>
              <Input label="Estimated Value (₹ Crore)" placeholder="0.00" defaultValue="18.5" type="number" />
              <Input label="Submission Deadline" type="date" defaultValue="2024-12-15" />
              <div className="col-span-2">
                <label className="text-xs font-medium text-[#374151] block mb-1">Description</label>
                <textarea className="w-full rounded-md border border-[#e2e8f0] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]/20 focus:border-[#1d4ed8] resize-none" rows={3} placeholder="Provide a brief description of the procurement…" defaultValue="Procurement of high-specification ICU ventilators for Central Government hospitals under PMJAY scheme." />
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-sm font-semibold text-[#0f172a] mb-4">Verification Configuration</h2>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Verification Mode">
                <option>Automated + Manual Review</option>
                <option>Fully Automated</option>
                <option>Manual Only</option>
              </Select>
              <Select label="Risk Threshold">
                <option>Standard (Score ≥ 70)</option>
                <option>Strict (Score ≥ 80)</option>
                <option>Relaxed (Score ≥ 60)</option>
              </Select>
            </div>
            <div className="mt-3 space-y-2">
              {['Enable MSME/Startup preference verification', 'Cross-reference with MCA company registry', 'GST GSTIN validation via NIC database'].map((opt) => (
                <label key={opt} className="flex items-center gap-2 text-xs text-[#374151]">
                  <input type="checkbox" className="rounded" defaultChecked />
                  {opt}
                </label>
              ))}
            </div>
          </Card>

          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setScreen('tenders')}>Cancel</Button>
            <Button variant="primary" onClick={() => setStep('upload')}>Continue to Upload →</Button>
          </div>
        </div>
      )}

      {step === 'upload' && (
        <div className="space-y-5">
          <Card>
            <h2 className="font-display text-sm font-semibold text-[#0f172a] mb-1">Upload Tender Document</h2>
            <p className="text-xs text-[#64748b] mb-5">Upload the GeM bid document PDF. AI will extract eligibility criteria and technical requirements.</p>
            <div
              className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center transition-colors cursor-pointer ${dragging ? 'border-[#1d4ed8] bg-[#eff6ff]' : 'border-[#e2e8f0] hover:border-[#1d4ed8] hover:bg-[#f8fafc]'}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) simulateUpload(f.name); }}
              onClick={() => simulateUpload('GEM_Bid_Document_T2024_0041.pdf')}
            >
              <div className="w-14 h-14 rounded-2xl bg-[#eff6ff] flex items-center justify-center mb-3 text-[#1d4ed8]">
                <IcoUpload />
              </div>
              <p className="text-sm font-semibold text-[#0f172a] mb-1">Drop PDF here or click to browse</p>
              <p className="text-xs text-[#94a3b8]">Supports PDF up to 50MB — GeM bid documents, RFP, tender notices</p>
            </div>
          </Card>

          <Alert type="info" title="AI Extraction">The system will automatically identify financial thresholds, technical qualifications, compliance requirements and document mandates from the uploaded PDF.</Alert>

          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep('details')}>← Back</Button>
            <Button variant="primary" onClick={() => simulateUpload('GEM_Bid_Document_T2024_0041.pdf')}>Upload & Process</Button>
          </div>
        </div>
      )}

      {(step === 'processing' || step === 'done') && (
        <Card>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#0f172a]">AI Processing</h2>
              <p className="text-xs text-[#64748b] mt-0.5">{fileName || 'GEM_Bid_Document_T2024_0041.pdf'}</p>
            </div>
            {step === 'done' && <span className="text-xs font-semibold text-[#16a34a] bg-[#f0fdf4] border border-[#bbf7d0] px-2 py-0.5 rounded">Complete</span>}
          </div>

          <div className="mb-5">
            <div className="flex items-center justify-between text-xs text-[#64748b] mb-1.5">
              <span>Processing progress</span>
              <span className="font-mono">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-[#f1f5f9] rounded-full overflow-hidden">
              <div className="h-full bg-[#1d4ed8] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              { label: 'Document parsed', detail: '48 pages, 12,400 words', done: true },
              { label: 'Sections identified', detail: 'Eligibility, Technical, Compliance, Financial', done: progress > 25 },
              { label: 'Requirements extracted', detail: progress > 50 ? '8 requirements found' : 'Extracting…', done: progress > 50 },
              { label: 'Confidence scoring', detail: progress > 75 ? 'Average: 93%' : 'Pending', done: progress > 75 },
              { label: 'Ready for review', detail: step === 'done' ? 'Awaiting officer approval' : 'Pending', done: step === 'done' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-[#f0fdf4]' : 'bg-[#f1f5f9]'}`}>
                  {item.done
                    ? <IcoCheck />
                    : <span className="w-2 h-2 rounded-full bg-[#e2e8f0]" />}
                </div>
                <div>
                  <span className={`text-xs font-medium ${item.done ? 'text-[#0f172a]' : 'text-[#94a3b8]'}`}>{item.label}</span>
                  <span className="text-xs text-[#94a3b8] ml-2">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>

          {step === 'done' && (
            <div className="mt-6 pt-4 border-t border-[#f1f5f9] flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setScreen('tenders')}>Save as Draft</Button>
              <Button variant="primary" onClick={() => setScreen('requirement-extraction')}>Review Extracted Requirements →</Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

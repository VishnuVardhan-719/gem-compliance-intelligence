# AI Bid Compliance Platform — Implementation Plan

**Problem statement:** SIH26100 — *AI-Powered Integrated Bid Compliance Verification Platform for GeM Procurement*
**Owner:** Ministry of Petroleum & Natural Gas → Chennai Petroleum Corporation Limited (CPCL)
**Category / Theme:** Software / Smart Automation

This document is the build plan. The detailed logic (data model, validators, scoring, rule catalog, portal contracts, audit model) lives in [`COMPLIANCE_SPEC.md`](./COMPLIANCE_SPEC.md).

---

## 1. What the platform must do (the mandate)

Automate verification of a GeM bidder's **statutory + eligibility compliance** by cross-checking multiple government sources, then present the officer a **compliance score + risk level + recommendation + evidence**. The final qualify/disqualify decision stays with the human officer; the AI is decision support.

Mandated checks (from the official PS):

| # | Check | Source |
|---|---|---|
| 1 | Udyam / MSME status | Udyam Registration |
| 2 | GST registration **and return-filing** status | GSTN |
| 3 | PAN + Income Tax compliance | ITD / Protean |
| 4 | Company status / directors | MCA21 |
| 5 | Make in India / **local content** (Class-I / II) | PPP-MII / DPIIT |
| 6 | EPFO / ESIC compliance | EPFO, ESIC |
| 7 | Startup India recognition | DPIIT |
| 8 | NSIC + **OEM Authorization (MAF)** | NSIC / OEM |
| 9 | Document authenticity | DigiLocker |
| 10 | Blacklisting / debarment | GeM debarred, CPWD, CVC |
| 11 | BIS product certification | BIS |
| 12 | Tender-specific ATC (turnover, EMD, experience, certs) | Bid document |

**Required capabilities:** multi-portal integration · AI document extraction/validation · automated compliance engine · risk & compliance scoring · AI recommendation (gap/discrepancy detection) · audit trail & dashboard.
**Target impact:** 60–80% reduction in verification effort; faster award; fewer errors; full auditability.

---

## 2. Where we are now (prototype audit)

- Figma-Make export: React 19 + Vite 8 + Tailwind v4 + Recharts. 18 screens routed by an in-memory `setScreen` state machine (`src/App.tsx`). Good custom UI kit (`src/components/ui.tsx`) and shell (`src/components/layout.tsx`).
- **100% mock data.** All values come from `src/data.ts` or hardcoded arrays inside screens.
- **No compliance logic exists.** "AI Engine v2.4", confidence percentages, and the `52/100` score are string literals. There is no scoring function, rule engine, validator, or extractor anywhere in the codebase.
- Only **2 of the 12** mandated checks are even mocked (MCA21 + GSTN, in `SourceVerification.tsx`, which is not routed in `App.tsx`). The other 10 do not exist.
- Auth is a boolean toggle; file upload is a fake `setInterval` progress bar (`CreateTender.tsx`).

Conclusion: the UI is reusable; the product's core (the verification engine) must be built from zero.

---

## 3. Guiding principles (validated by 5 reference projects)

Reference projects studied: TenderIQ, tenderSortV2, ATEMS, foedus, ProcureX. The serious ones converge on the same doctrine:

1. **Preparation engine, not evaluator.** Every automated verdict is a *recommendation*; the officer decides. (Matches the PS.)
2. **Deterministic decisions; the LLM never decides.** LLMs are used only to turn unstructured documents into structured data and to draft explanations. All PASS/FAIL logic is explicit, inspectable code — legally defensible and reproducible.
3. **Everything is cited.** Each extracted value and verdict links to a source document, page, and quote.
4. **Uncertainty is surfaced, not faked.** Low-confidence cases route to human review; the system never invents certainty.
5. **Statutory-verification-first is our differentiator.** None of the 5 references perform the multi-portal statutory verification the PS actually requires. That layer — validators + cross-source consistency + portal adapters — is where we win.

---

## 4. Target architecture

```mermaid
flowchart LR
  subgraph FE[Frontend - existing React app]
    UI[Screens + UI kit]
    ENG[Compliance Engine - pure TypeScript]
    UI --> ENG
  end
  subgraph BE[Backend - FastAPI, Phase 2]
    ING[Ingestion + PDF extraction]
    EXT[Field extraction: regex + LLM fallback]
    ADP[Portal adapters - mock now, real later]
    DB[(Storage: SQLite/Postgres)]
    AUD[Audit hash-chain]
  end
  subgraph EXTAI[Optional external LLM]
    LLM[Groq / Gemini - extraction + narrative only]
  end
  UI -->|upload docs| ING
  ING --> EXT
  EXT --> ADP
  EXT -->|extracted facts + citations| ENG
  ADP -->|portal results| ENG
  EXT -.optional.-> LLM
  ENG -->|verdicts, score, evidence| UI
  BE --> DB
  BE --> AUD
```

**Component responsibilities**

- **Compliance Engine (TypeScript, pure/testable):** identifier validators, cross-source consistency checks, the deterministic rule engine, confidence model, scoring, verdict. This is the authoritative brain and has **no UI or network dependencies**, so it is unit-testable and portable.
- **Frontend (existing):** feeds facts to the engine and renders verdicts/evidence. Fake arrays are replaced by engine output.
- **Backend (Phase 2):** does what Python is best at — PDF text/table extraction (PyMuPDF/pdfplumber), OCR fallback, optional LLM extraction, mock portal adapters, persistence, and the audit chain. It returns **extracted facts**, not decisions.
- **LLM (optional):** provider-agnostic; used only for unstructured→structured extraction and for drafting the officer-facing recommendation. The system runs without it via a regex/heuristic fallback.

**Key architectural decision — one engine, in TypeScript.** For MVP the engine runs client-side so the demo is real with zero backend. The backend supplies facts; the engine computes verdicts. Trade-off: client-side decision authority. Mitigation: the engine is a standalone module that can later run server-side (Node service) or be re-implemented in Python against this spec if server-authoritative audit is required.

---

## 5. Technology decisions

| Area | Decision | Rationale | Alternatives considered |
|---|---|---|---|
| Frontend | Keep React 19 + Vite 8 + Tailwind v4 + Recharts | Already built, matches tenderSortV2 exactly | Rewrite (rejected — wasteful) |
| Engine | Pure TypeScript module in `src/engine/` | Testable, explainable, no infra, kills "AI slop" immediately | Python-only engine (needs backend before anything is real) |
| Backend (Phase 2) | Python FastAPI | 4/5 references use it; best PDF/AI ecosystem | Node/Express (weaker PDF/OCR libs) |
| PDF extraction | PyMuPDF (fitz) + pdfplumber | Windows-friendly, no Poppler; text + tables | Tesseract/Poppler (fragile on Windows) |
| OCR fallback | Gemini Vision (optional) | Handles scanned PDFs; used by TenderIQ/foedus | Tesseract (lower quality) |
| LLM | Provider-agnostic (Groq LLaMA / Gemini), **optional** | Free tiers; extraction only; regex fallback keeps it offline-capable | Hard dependency on one vendor (rejected) |
| Portals | Adapter interface; **mock adapters seeded with dummy data** | PS allows dummy datasets; real APIs mostly unavailable | Live scraping (unreliable, out of scope) |
| Storage | localStorage (P1) → SQLite/Postgres (P2) | Zero-setup demo first, real persistence later | Postgres from day 1 (slower to first demo) |
| Audit | SHA-256 hash-chain, append-only | Tamper-evident, legally credible | Blockchain (unnecessary; weaker admissibility) |
| State mgmt | React Context or Zustand for assessment data | Share engine output across screens | Prop drilling (rejected at this scale) |

---

## 6. Phased delivery

Effort key: **S** ≈ small, **M** ≈ medium, **L** ≈ large. Every phase ends demo-able.

### Phase 0 — Foundations (S)
- Add `src/engine/` skeleton + `src/engine/__tests__/`.
- Extend types in `src/data.ts` (see spec §3): identifiers, extracted fields, portal checks, rule results, assessment.
- Add a test runner (Vitest) and CI-friendly script.
- **Deliverable:** typed contracts + green empty test suite.

### Phase 1 — Real compliance engine, no backend (L) — *primary "de-slop" milestone*
- Identifier **validators** (PAN, GSTIN + checksum, Udyam, CIN, IFSC, TAN, DPIIT) with unit tests.
- **Cross-source consistency** checks (PAN-in-GSTIN match, turnover reconciliation, name/state match).
- **Rule engine** (evaluators by criterion type) + **confidence model** + **weighted scoring** + **verdict** logic.
- Seed a realistic **dummy dataset** (tenders, bidders, documents, portal responses) replacing hardcoded arrays.
- Wire `RequirementExtraction`, `ComplianceVerification`, `SourceVerification`, `BidderProfile`, `Dashboard` to **computed** engine output with evidence.
- Add a lightweight **client-side audit log** (hash-chained in localStorage) feeding `AuditTrail`.
- **Deliverable:** the `52/100` and every verdict are now *computed and explainable*; officer can edit criteria and see the score recompute live.

### Phase 2 — Real ingestion backend (L)
- FastAPI service: `POST /upload-tender` (extract criteria), `POST /upload-bidder`, `POST /evaluate`, `GET /assessment/{id}`, portal-mock endpoints.
- PDF extraction (PyMuPDF/pdfplumber) + optional LLM extraction with strict JSON schema + regex fallback.
- **Mock portal adapters** behind the shared interface, seeded from dummy data; `USE_MOCK_PORTALS` flag.
- Persistence (SQLite→Postgres) + real auth (officer/reviewer roles) + server-side audit chain (INSERT-only).
- Replace fake upload in `CreateTender` with real file processing; wire `Documents`/`DocumentViewer` to extracted fields + citations.
- **Deliverable:** upload a real GeM PDF → real extracted criteria → upload bidder docs → real evaluation.

### Phase 3 — Judge-winning hardening (M)
- **Grounding / hallucination firewall** (foedus): every LLM-cited quote fuzzy-matched to source text; unverifiable → flagged + confidence downgraded.
- **Eval harness with planted traps**: golden fixtures containing non-existent requirements + injected inconsistencies; assert engine catches them; report criteria-recall, status-accuracy, grounding-rate, hallucination-count (must be 0).
- Input **guardrails** (ProcureX): not-a-tender / image-only-PDF / size checks.
- **PDF + CSV report export**; optional **collusion signals** (shared address / near-identical pricing / common signatories).
- **Deliverable:** measurable accuracy + tamper-evidence + exports for the demo and the report.

---

## 7. Screen-by-screen changes

| Screen | Change |
|---|---|
| `Dashboard` | Charts driven by computed assessments (real counts, risk distribution, category scores) |
| `Tenders` / `TenderDetails` | Read from seeded dataset/store; per-tender bidder list with computed verdicts |
| `CreateTender` | P1: keep flow but move to store; P2: real upload → backend extraction |
| `RequirementExtraction` | Editable criteria feed the engine; the **officer approval gate** becomes meaningful (nothing scores until approved) |
| `Documents` / `DocumentViewer` | P2: show real extracted fields with page/line citations; click a verdict → jump to evidence |
| `ComplianceVerification` | Rows produced by the rule engine; score/risk/verdict computed; expandable reasons are generated strings, not literals |
| `SourceVerification` | Becomes the **cross-source consistency** view (our differentiator); route it in `App.tsx` (currently unrouted) |
| `BidderProfile` | Identifiers validated live; portal-check statuses shown |
| `ReviewQueue` / `ManualReview` / `FinalDecision` | Fed by rules in `review` status; officer actions logged to audit chain |
| `AuditTrail` | Backed by the hash-chained log with a "verify integrity" action |
| `Reports` | P3: real export (PDF/CSV) |
| `Settings` | Config: statutory thresholds, weights, confidence cutoffs, mock/real portal toggle |
| `Login` | P2: real auth + roles |

---

## 8. Sequencing & dependencies

- Phase 0 → 1 are frontend-only and unblock the entire demo. **Do these first.**
- Phase 2 depends on Phase 0 types and the Phase 1 engine (backend returns facts the engine already understands).
- Phase 3 depends on Phase 2 (LLM extraction) for the grounding firewall, but the eval harness for the *deterministic* engine can start right after Phase 1.

---

## 9. Risks & mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Real government APIs unavailable/rate-limited | Can't do live verification | Adapter pattern + mock data (PS explicitly allows dummy datasets); wire DigiLocker/GST real calls only if keys are granted |
| Statutory thresholds change (MSME/MII/MSE) | Wrong verdicts | Keep all thresholds in config (spec §15); never hardcode; cite the order/date |
| LLM hallucination on extraction | False criteria/values | Grounding firewall + officer approval gate + deterministic decisions + eval traps |
| Scanned/garbage PDFs | Extraction fails | OCR fallback + input guardrails + route to review |
| Scope creep (18 screens) | Nothing finished | Phase 1 makes the hero flow real; peripheral screens stay demo-mock until time allows |
| Client-side decision authority | Audit weakness | Documented; Phase 2/3 can move engine server-side if needed |

---

## 10. Non-goals (for the hackathon build)

- Full production security hardening, HA, and multi-tenant deployment.
- Live, authenticated integration with every government portal (mock unless keys are provided).
- Post-award lifecycle (contracts/PO/invoice) — ATEMS-style breadth is out of scope for SIH26100.
- Mobile apps.

---

## 11. Open questions / assumptions

1. **LLM access:** Is a Groq or Gemini API key available? (Plan assumes optional; engine works without it.)
2. **Dataset:** Will CPCL-provided datasets arrive, or do we generate dummy tender/bidder data? (Plan assumes we generate realistic dummy data now.)
3. **Statutory thresholds:** Which MSME/MII/MSE values are current for the submission window? (Plan keeps them as verifiable config.)
4. **Timeline & team size:** Drives how far past Phase 1 we go.
5. **Deployment target for the demo:** Local, Vercel + Render (like the references), or offline laptop?

*Assumptions are safe defaults; none block Phase 0/1.*

---

## 12. Demo script (hero flow)

1. Officer logs in → **Create Tender** → upload a GeM bid PDF.
2. **AI extracts criteria** → officer reviews and edits one → **approves** (the gate).
3. Upload bidder documents for 3–4 bidders.
4. **Compliance Verification**: each bidder gets a computed score, risk, and PASS/FAIL/REVIEW per criterion — each row cites its evidence page.
5. **Source Verification**: show a caught discrepancy (e.g., GST-return turnover ≠ balance-sheet turnover; PAN-in-GSTIN mismatch).
6. One bidder auto-flagged **disqualified** on a mandatory failure — with the exact reason and evidence.
7. Officer overrides a `review` item → action appears in the **Audit Trail**; click **Verify Integrity** to prove the log is tamper-evident.
8. Export the **evaluation report** (PDF/CSV).

---

## 13. Success criteria (judge alignment)

| PS "Key Capability" | How we satisfy it |
|---|---|
| Multi-portal integration | Adapter layer covering the 12 sources (mock, real-swappable) |
| AI document verification | PDF extraction + LLM-assisted field extraction with citations |
| Automated compliance engine | Deterministic rule engine over tender-specific + statutory checks |
| Risk & compliance scoring | Weighted score + risk classification (spec §9) |
| AI recommendation engine | Gap/discrepancy detection + generated narrative (grounded) |
| Audit trail & dashboard | Hash-chained log + verify action + analytics dashboard |
| 60–80% effort reduction | Batch evaluation + review-only-what's-uncertain workflow |

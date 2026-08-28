# Master AI Procurement Intelligence & Compliance Engine Specification
**SIH Problem Statement: Next-Gen AI Bid Compliance, Verification & Decision-Support Platform**

---

## Executive Overview
This document serves as the canonical, authoritative blueprint for the AI Bid Compliance & Procurement Intelligence Platform. It synthesizes statutory procurement rules (GFR 2017, GeM GTC/STC/ATC, CPPP, CVC Guidelines, Manual for Procurement of Goods/Works/Consultancy 2024), real-world bidder manipulation tactics, multi-stage evaluation pipelines, and deterministic verification algorithms.

> **Foundational Axiom:** The Large Language Model (LLM) is strictly an **extraction, semantic matching, and explainability engine**. It must **NEVER** autonomously make legal PASS/FAIL determinations. All final compliance verdicts, math reconciliations, and risk scores are computed deterministically by verified TypeScript/Python rule engines to ensure reproducibility, legal defensibility, and audit compliance.

---

## 1. End-to-End GeM Bidding & Verification Lifecycle

```mermaid
flowchart TD
    subgraph Phase1["Phase 1: Pre-requisites & Product Catalog"]
        A1[Upload Universal Product Catalog] --> A2[Prepare Multi-PDF Bundles <= 2MB]
        A2 --> A3[Ensure OCR Legibility & Native Text Layers]
    end

    subgraph Phase2["Phase 2: Bid Discovery & Corrigendum Tracking"]
        B1[Search Customized Bid No] --> B2[Detect Corrigenda & Version Snapshots]
        B2 --> B3[Lock Evaluation Criteria Baseline]
    end

    subgraph Phase3["Phase 3: Product Matching & Envelope Submission"]
        C1[Map Product Specs & Make/Model] --> C2[Set Qty & Encrypt Final Bid Price]
        C2 --> C3[Upload Technical & Financial Envelopes]
        C3 --> C4[OTP Verification & Digital Signature DSC Submission]
    end

    subgraph Phase4["Phase 4: Multi-Stage AI Verification Pipeline"]
        D1[Stage 1: Eligibility Screening] --> D2[Stage 2: Qualification & Technical Matching]
        D2 --> D3[Stage 3: Financial Health & Triangulation]
        D3 --> D4[Stage 4: Forensics, Cartel & Statutory Checks]
    end

    subgraph Phase5["Phase 5: Human-in-the-Loop Review & Committee Decision"]
        E1[Side-by-Side Bounding Box Evidence Viewer] --> E2[Officer Clarification / Override Log]
        E2 --> E3[SHA-256 Immutable Audit Trail & PDF Compliance Memo Export]
    end

    Phase1 --> Phase2 --> Phase3 --> Phase4 --> Phase5
```

---

## 2. The 8 Core Document Classification & Evaluation Rules

```
                             DOCUMENT CLASSIFICATION
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        ▼                              ▼                              ▼
🔴 MANDATORY                   🟡 CONDITIONAL                 🟢 SUPPORTING
(Strict Gatekeepers:           (Requires Specific Claims:     (Contextual / Profiles:
PAN, GST, EMD, Turnover)       Udyam/MSE, Startup, OEM MAF)   Brochures, Client Testimonials)
        │                              │                              │
        ▼                              ▼                              ▼
Missing = DISQUALIFIED          Missing when Claimed = FAIL    Missing = NO PENALTY / INFO
```

### Rule 1 — Mandatory Documents 🔴
- **Trigger:** Tender explicitly states *"mandatory", "shall", "must", "required", "essential", "non-submission will lead to rejection"*.
- **Impact of Absence:** Automatic disqualification / high rejection risk.
- **Catalog:**
  1. Permanent Account Number (PAN) Card.
  2. Goods & Services Tax (GST) Registration Certificate.
  3. Earnest Money Deposit (EMD) / Bid Security / Bank Guarantee (or statutory exemption certificate).
  4. Audited Balance Sheets & P&L Accounts (last 3 Financial Years).
  5. Chartered Accountant Turnover Certificate with valid 18-digit UDIN.
  6. Power of Attorney (PoA) / Board Resolution for Authorized Signatory.
  7. Mandatory Technical Compliance Sheet / OEM Data Sheet.

### Rule 2 — Conditional Documents 🟡
- **Trigger:** Required *only if* a specific statutory preference, exemption, or business model condition is asserted by the bidder.
- **Catalog:**
  1. `Udyam Registration Certificate` $\rightarrow$ Evaluated *only* if claiming MSE purchase preference or EMD exemption.
  2. `DPIIT Recognition Certificate` $\rightarrow$ Evaluated *only* if claiming Startup turnover/experience relaxation.
  3. `Manufacturer Authorization Form (MAF)` $\rightarrow$ Evaluated *only* if the bidder is an authorized reseller/distributor (not the OEM).
  4. `Land Border Sharing Declaration (GFR 144(xi))` $\rightarrow$ Evaluated *only* if foreign components/ownership are declared.
  5. `Make in India (PPP-MII) Local Content Certificate` $\rightarrow$ Evaluated *only* if claiming Class-I/Class-II local supplier status.
  6. `Import-Export Code (IEC)` $\rightarrow$ Evaluated *only* if importing foreign equipment.
- **Impact of Absence:** Flagged/rejected *only if* the bidder attempts to claim the conditional benefit. If unclaimed, marked as `not-applicable`.

### Rule 3 — Supporting Documents 🟢
- **Trigger:** Contextual documentation that enriches the bid dossier but does not constitute an explicit eligibility hurdle.
- **Catalog:** Company overview presentation, product brochures, client recommendation letters, optional ISO certifications (when not mandated).
- **Impact of Absence:** Does not disqualify the bidder; classified as informative.

### Rule 4 — Tender-Specific Threshold Overrides ⚠️
- Tender-specific Additional Terms & Conditions (ATC) and Special Terms & Conditions (STC) strictly supersede generic portal rules.
- *Example:* If Tender A mandates *"Minimum 3 completed projects of value $\ge ₹1\text{ Cr}$ each in the last 3 FYs"*:
  - 3 eligible projects $\rightarrow$ **COMPLIANT 🟢**
  - 2 eligible projects $\rightarrow$ **NON-COMPLIANT 🔴**
  - Generalized "Experience Certificate" without individual work orders $\rightarrow$ **NON-COMPLIANT 🔴**

### Rule 5 — Temporal Validity & Expiry Engine ⏱️
- Document validity is evaluated against the **Bid Opening Date** (and relevant Corrigendum cutoff dates), not the current system time.
- Evaluation Matrix:
  - $\text{Expiry Date} \ge \text{Bid Opening Date}$ $\rightarrow$ **VALID 🟢**
  - $\text{Expiry Date} < \text{Bid Opening Date}$ $\rightarrow$ **EXPIRED 🔴**
  - $\text{Expiry Date} \le \text{Bid Opening Date} + 30\text{ days}$ $\rightarrow$ **EXPIRING SOON 🟡 (Warning for Bank Guarantees / Licenses)**

### Rule 6 — Cross-Document Consistency & Triangulation 🔍
- Reconciles extracted facts across disparate bid envelopes and statutory databases:
  - Assert $\text{GSTIN}[2..12] \equiv \text{PAN}$.
  - Assert Legal Name fuzzy similarity $\ge 0.85$ across PAN, GSTIN, MCA21, and Bank Guarantee.
  - Assert $|\text{CA Turnover} - \sum \text{GSTR-3B}| / \text{CA Turnover} \le 10\%$.

### Rule 7 — Financial Threshold Math Normalization 💵
- Automatic normalization of currency units (INR, Lakhs, Crores, Millions) into absolute INR values.
- Evaluates:
  - 3-Year Average Annual Turnover $\ge \text{Tender Threshold}$.
  - Positive Net Worth ($\text{Paid-up Capital} + \text{Free Reserves} - \text{Accumulated Losses} > 0$).
  - Bank Solvency Certificate amount $\ge \text{Mandated Percentage of Bid Value}$.

### Rule 8 — Semantic Experience 5-Tuple Verification 📊
- Evaluates past projects as a structured 5-tuple:
  $$\text{Experience Tuple} = (\text{Count}, \text{Scope Similarity Score}, \text{Completion Date}, \text{Client Authenticity}, \text{Individual Contract Value})$$
- A software development certificate cannot satisfy an IT networking hardware requirement regardless of contract value.

---

## 3. The Comprehensive Catalog of 35 Procurement Loopholes, Traps & Edge Cases

```
┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│                         35 PUBLIC PROCUREMENT LOOPHOLES & DEFENSES                             │
├──────────────────────────────────────┬─────────────────────────────────────────────────────────┤
│ 1. Corrigendum Invalidation          │ 19. Ambiguous Clauses ("Preferably")                   │
│ 2. Missing Doc ≠ Instant Rejection   │ 20. Unverifiable Criteria Identification                │
│ 3. Stage Separation (Elig vs Qual)   │ 21. Multi-Version Bid Invalidation                     │
│ 4. Conditional Pre-Applicability     │ 22. Submission Deadline Enforcement                    │
│ 5. Multi-Point Temporal Verification │ 23. Clarification Workflow Lifecycle                   │
│ 6. Historical State Immutability     │ 24. Multi-Authority Blacklist Fragmentation            │
│ 7. Entity Name Resolution Graph      │ 25. Trader MSME vs Manufacturer EMD Trap               │
│ 8. Multi-Party Graph (Bidder-OEM-JV) │ 26. CA UDIN Verification & Tampering                   │
│ 9. Bid-Specific MAF Validation       │ 27. Cross-Document Turnover Triangulation              │
│ 10. Semantic Experience Grounding    │ 28. Cartelization & Shared Digital Fingerprints        │
│ 11. 1-to-Many Document Mapping       │ 29. GFR 144(xi) Land Border Country Compliance         │
│ 12. Many-to-1 Evidence Sets          │ 30. Bank Guarantee (BG) Claim Period Trap              │
│ 13. Conflicting Evidence Emitting    │ 31. Cherry-Picked Testing Laboratory Reports           │
│ 14. Document Authenticity vs Elig    │ 32. Negative Net Worth Masking                         │
│ 15. The "Unverified" Binary Trap     │ 33. Subcontracting Value Disguise                      │
│ 16. Confidence Score ≠ Legal Verdict │ 34. Abnormally Low Bidding (ALB) / Front-Loading       │
│ 17. Zero-Hallucination Grounding     │ 35. Make in India (MII) Freight Manipulation           │
│ 18. Multi-State Output Schema        │                                                         │
└──────────────────────────────────────┴─────────────────────────────────────────────────────────┘
```

### Detailed Loophole Breakdown:

#### Group A: Statutory & Procedural Traps
1. **Corrigendum Invalidation**: When a buyer issues a tender corrigendum modifying specifications, the system must version the tender schema, flag affected clauses, and trigger targeted re-evaluation without discarding untouched evaluations.
2. **Missing Document ≠ Instant Fatal Rejection**: Differentiate between curable non-material deviations (eligible for clarification under GFR 173(v)) and fatal non-compliance (missing EMD, failure to meet turnover).
3. **Stage Separation (Eligibility vs Qualification vs Technical vs Commercial)**:
   - *Eligibility*: Legal entitlement to bid (Active GST, non-blacklisted, PAN).
   - *Qualification*: Financial capacity and technical capability (Turnover, Net Worth, past experience).
   - *Technical Evaluation*: Adherence to BOQ parameter specifications, testing certificates.
   - *Commercial Evaluation*: Price schedule, L1 ranking, MSE/MII purchase preference.
4. **Conditional Pre-Applicability**: An applicability check (`applicable`, `conditional`, `not-applicable`) must execute before running any compliance rule.
5. **Multi-Point Temporal Verification**: Track validity across 4 distinct timestamps: Document Issuance, Bid Submission, Bid Opening, and Current System Time.
6. **Historical State Immutability**: If a GST registration was `Active` on Bid Opening Date but `Suspended` weeks later, record both states with timestamps.
7. **Entity Resolution Graph**: Resolve identity using a unified graph (`PAN` + `GSTIN` + `CIN` + `Udyam` + Authorized Signatories) rather than string comparison.
8. **Multi-Party Relationship Graph**:
   - Explicitly model relationships: $\text{Bidder} \longleftrightarrow \text{OEM} \longleftrightarrow \text{JV Partner} \longleftrightarrow \text{Subcontractor}$.
   - Ensure an OEM's BIS license satisfies product compliance, while Bidder financial turnover is evaluated on the actual legal bidding entity.
9. **Bid-Specific MAF Validation**: Ensure Manufacturer Authorization Form explicitly references the exact **Bid/Tender ID**, product line, authorized region, and validity window.
10. **Multi-Authority Blacklist Fragmentation**: Cross-check debarment lists across GeM, CPPP, CPWD, Railways, Defence, State PWDs, and the CVC portal.

#### Group B: Financial & Math Loopholes
11. **CA UDIN Verification & Tampering**: Validate 18-digit ICAI UDIN checksum (`^[0-9]{2}[0-9]{6}[A-Z0-9]{10}$`), verifying year of issue matches certificate date ($\pm 15$ days) and CA membership is active.
12. **Cross-Document Turnover Triangulation**: Calculate $|\text{CA Turnover} - \sum \text{GSTR-3B}| / \text{CA Turnover}$. If discrepancy $> 10\%$, emit a **Critical Financial Anomaly Flag**.
13. **Bank Guarantee (BG) Validity & Claim Period Trap**: A valid BG requires both a **Validity Period** ($\ge \text{Bid Validity}$) AND a **Claim Period** (mandatory minimum 60–90 days beyond expiry).
14. **Negative Net Worth Masking**: Compute $\text{Net Worth} = \text{Paid-up Capital} + \text{Free Reserves} - \text{Accumulated Losses}$. Enforce $\text{Net Worth} > 0$ and verify absence of IBC/NCLT insolvency filings.
15. **Subcontracting Value Disguise**: When a bidder was a 15% subcontractor in a ₹100 Cr project, isolate the "Subcontractor Scope Realization" value rather than the ₹100 Cr total contract value.
16. **Abnormally Low Bidding (ALB) & Front-Loading**: Detect bid prices $> 25\%$ below estimated cost or unbalanced item rates (charging high prices on early milestones and low on late ones).

#### Group C: Technical, MSME & Forensics Loopholes
17. **Trader MSME vs Manufacturer EMD Trap**: Udyam registrations with Wholesale/Retail Trade (`NIC 45`, `46`, `47`) are **ineligible** for MSME EMD exemption on goods tenders.
18. **Make in India (PPP-MII) Freight & Markup Manipulation**: Disallow claiming Class-I local content ($>50\%$) by adding domestic transport, import duties, and margins; enforce local value addition formula:
    $$\text{Local Content \%} = \frac{\text{Total Cost of Item Excl. Taxes} - \text{Imported Value (inc. duties)}}{\text{Total Cost of Item Excl. Taxes}} \times 100$$
19. **Cartelization & Shared Digital Fingerprints**: Analyze cross-bidder metadata for identical IP addresses, MAC addresses, digital signatures (DSCs), or matching PDF creation timestamps ($\Delta t \le 2\text{ min}$).
20. **GFR Rule 144(xi) Land Border Sharing Compliance**: Flag bidders having beneficial ownership in countries sharing a land border with India who lack Competent Authority registration.
21. **Cherry-Picked Test Reports**: Verify test certificates are issued by NABL/BIS-accredited laboratories and test parameters match the full environmental/electrical range mandated in the tender.

#### Group D: AI, Evidence & Decision Traps
22. **1-to-Many Document Mapping**: A single Audited Financial Statement simultaneously feeds Turnover, Net Worth, Legal Identity, and Solvency checks.
23. **Many-to-1 Evidence Sets**: Verification of Past Experience requires bundling Work Order + Completion Certificate + Client Realization Bank Proof.
24. **Conflicting Multi-Source Evidence**: When CA turnover conflicts with GSTR-9, emit `CONFLICTING_EVIDENCE` and route to human review rather than picking a number.
25. **Document Authenticity ≠ Requirement Compliance**: A 100% genuine ISO certificate for "Furniture Manufacturing" fails a requirement for "Cloud Software Services".
26. **The "Unverified" Binary Trap**: Implement a 6-state status model:
    $$\text{Status} \in \{\text{VERIFIED 🟢}, \text{WARNING 🟡}, \text{NON-COMPLIANT 🔴}, \text{UNVERIFIED ⚪}, \text{NEEDS-REVIEW 🟣}, \text{NOT-APPLICABLE 🔘}\}$$
27. **Confidence Score ≠ Legal Compliance**: Separate OCR Confidence, Vector Grounding Score, and Legal Rule Compliance.
28. **Zero-Hallucination Grounding**: Every extracted fact must contain `docId`, `page`, `line`, and exact `quote`.
29. **Ambiguous Clauses**: Flag soft language like *"Preferably 5 years experience"* as `INFORMATIONAL / PREFERENTIAL` rather than mandatory disqualifiers.
30. **Unverifiable Criteria Identification**: Highlight subjective tender clauses that cannot be objectively audited (e.g., "Must have good market reputation").
31. **Multi-Version Bid Invalidation**: Track bid revisions, ensuring only the latest valid submission prior to deadline is evaluated.
32. **Submission Deadline Enforcement**: Hard reject any document timestamps submitted after the bid cutoff timestamp.
33. **Clarification Workflow Lifecycle**: Maintain a separate immutable thread for officer clarification requests and bidder responses.
34. **DigiLocker & QR Code Verification**: Authenticate embedded digital signatures and QR verification links on government certificates.
35. **SHA-256 Audit Trail**: Hash-chain all AI extractions, rule evaluations, and officer overrides for committee scrutiny.

---

## 4. Multi-Stage Evaluation Engine & Data Schemas

```ts
// ==========================================
// PURE TYPESCRIPT RULE ENGINE DATA SCHEMAS
// ==========================================

export type RuleStatus =
  | 'VERIFIED'
  | 'WARNING'
  | 'NON_COMPLIANT'
  | 'UNVERIFIED'
  | 'NEEDS_REVIEW'
  | 'NOT_APPLICABLE';

export type StageType =
  | 'ELIGIBILITY'
  | 'QUALIFICATION'
  | 'TECHNICAL'
  | 'COMMERCIAL';

export interface EvidenceRef {
  docId: string;
  docType: string;
  pageNumber: number;
  lineRange?: [number, number];
  exactQuote: string;
  boundingRegion?: { x: number; y: number; width: number; height: number };
  extractionConfidence: number; // 0.0 to 1.0
}

export interface RuleResult {
  ruleId: string;
  stage: StageType;
  mandatory: boolean;
  status: RuleStatus;
  requiredValue: string | number;
  extractedValue?: string | number;
  deltaPct?: number;
  reason: string;
  evidence: EvidenceRef[];
  portalCheckRef?: { portal: string; status: string; checkedAt: string };
  penalties: { code: string; deduction: number; note: string }[];
}

export interface StageResult {
  stage: StageType;
  passed: boolean;
  disqualifiers: string[];
  warnings: string[];
  ruleResults: RuleResult[];
}

export interface UnifiedComplianceVerdict {
  bidderId: string;
  tenderId: string;
  tenderVersion: number;
  stages: {
    eligibility: StageResult;
    qualification: StageResult;
    technical: StageResult;
    commercial: StageResult;
  };
  overallVerdict:
    | 'COMPLIANT'
    | 'COMPLIANT_WITH_WARNINGS'
    | 'NON_COMPLIANT'
    | 'UNDER_REVIEW';
  compositeScore: number; // 0 to 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  triangulationAnomalies: {
    field: string;
    sources: { name: string; value: number }[];
    deltaPct: number;
    severity: 'HIGH' | 'CRITICAL';
  }[];
  officerOverrides: {
    ruleId: string;
    previousStatus: RuleStatus;
    newStatus: RuleStatus;
    justification: string;
    officerId: string;
    timestamp: string;
  }[];
  auditHash: string; // SHA-256 hash of entire evaluation state
  generatedAt: string;
}
```

---

## 5. Implementation Roadmap & Architecture Modules

```
src/
├── engine/
│   ├── validators/
│   │   ├── gstin.ts           # Base-36 Luhn check, state extraction, PAN embedding
│   │   ├── pan.ts             # Entity classification (P, C, F, H, etc.)
│   │   ├── udin.ts            # ICAI 18-digit checksum, year check, date delta
│   │   ├── cin.ts             # MCA21 21-digit structure & status parser
│   │   ├── msme.ts            # Udyam format & NIC 45/46/47 trader check
│   │   ├── bankGuarantee.ts   # Validity + Claim period >= 60 days check
│   │   └── gfrBorder.ts       # Land border sharing Rule 144(xi) parser
│   ├── reconciliation/
│   │   ├── triangulation.ts   # CA Turnover vs GSTR-3B vs Audited P&L
│   │   ├── entityResolver.ts  # Fuzzy name, address, and director graph matcher
│   │   └── cartelDetector.ts  # IP, MAC, DSC, and PDF metadata fingerprinting
│   ├── core/
│   │   ├── stageEngine.ts     # Eligibility -> Qualification -> Tech -> Commercial
│   │   ├── temporalEngine.ts  # Bid opening date vs Expiry multi-point validator
│   │   ├── scoringEngine.ts   # Weighted composite scoring & risk matrix
│   │   └── corrigendum.ts     # Version-aware schema tracker & re-evaluator
│   └── audit/
│       └── hashChain.ts       # SHA-256 immutable audit logging
├── screens/
│   ├── ComplianceVerification.tsx # Multi-stage evaluation & status badges
│   ├── DocumentViewer.tsx         # Side-by-side split screen with bounding boxes
│   ├── ReviewQueue.tsx            # Officer clarification & override modal
│   └── AuditTrail.tsx             # Cryptographic hash verification & memo export
```

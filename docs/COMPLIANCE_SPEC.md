# Compliance Logic Specification

The verification "brain" that the prototype is missing. This is implementation-agnostic but written for a **pure TypeScript engine** (`src/engine/`) that takes facts (extracted document fields + portal-check results) and produces **deterministic, explainable verdicts**.

Companion: [`PLAN.md`](./PLAN.md).

> **Core rule:** the LLM may *extract* and *explain*, but it must **never decide**. Every PASS/FAIL/REVIEW is computed by explicit code so it is reproducible and auditable.

---

## 1. Domain glossary

- **GeM** — Government e-Marketplace; national public procurement portal.
- **ATC** — Additional Terms & Conditions of a bid (tender-specific eligibility, e.g. turnover, EMD, experience).
- **EMD** — Earnest Money Deposit (bid security).
- **Udyam** — MSME registration (replaced Udyog Aadhaar).
- **MSE / MSME** — Micro/Small (& Medium) Enterprise; eligible for purchase preference.
- **MII / PPP-MII** — Make in India / Public Procurement (Preference to Make in India) Order 2017; classifies suppliers by **local content**.
- **Class-I / Class-II local supplier** — ≥50% / 20–50% local content.
- **OEM / MAF** — Original Equipment Manufacturer / Manufacturer's Authorization Form (a reseller's proof it may bid a manufacturer's product).
- **DPIIT** — Dept. for Promotion of Industry and Internal Trade (Startup India recognition).
- **NSIC** — National Small Industries Corporation registration.
- **DigiLocker** — Government document wallet with issued-document verification APIs.

---

## 2. Engine principles

1. Facts in, verdicts out. The engine has no network/UI dependencies.
2. Each rule returns a **status**, a **computed vs required value**, **confidence**, **penalties**, a **reason string**, and **evidence** references.
3. Mandatory failure disqualifies regardless of score.
4. Confidence below threshold → `review` (never a silent guess).
5. All thresholds/weights are **config** (see §15), never hardcoded literals.

---

## 3. Data model (TypeScript)

Extends the existing `src/data.ts`. New/added types:

```ts
// ---- Identifiers & bidder facts ----
export interface BidderIdentifiers {
  pan?: string;
  gstin?: string;
  udyam?: string;         // UDYAM-XX-00-0000000
  cin?: string;           // 21-char MCA CIN
  dpiit?: string;         // Startup India recognition
  nsic?: string;
  epfoCode?: string;
  esicCode?: string;
  ifsc?: string;          // for EMD/refund account
  tan?: string;
}

export interface FinancialYearFigure { fy: string; amountInr: number; source?: EvidenceRef; }

export interface BidderFacts {
  bidderId: string;
  legalName: string;
  identifiers: BidderIdentifiers;
  turnover: FinancialYearFigure[];      // last 3 FYs
  netWorthInr?: number;
  msmeCategory?: 'micro' | 'small' | 'medium' | 'none';
  msmeInvestmentInr?: number;
  localContentPct?: number;             // for MII classification
  employees?: number;
  ownership?: { womenOwned?: boolean; scStOwned?: boolean };
  certifications?: Certification[];     // ISO, BIS, etc.
  workExperience?: WorkOrder[];
}

export interface Certification { name: string; identifier?: string; validUntil?: string; source?: EvidenceRef; }
export interface WorkOrder { client: string; value?: number; year?: number; scope?: string; source?: EvidenceRef; }

// ---- Evidence & extraction ----
export interface EvidenceRef { docId: string; page?: number; line?: number; quote?: string; }
export type ExtractionMethod = 'regex' | 'llm' | 'portal' | 'manual';
export interface ExtractedField {
  key: string; value: string | number; raw?: string;
  method: ExtractionMethod; confidence: number;   // 0..1
  evidence?: EvidenceRef;
}

// ---- Portal verification ----
export type PortalId =
  | 'udyam' | 'gstn' | 'gst-returns' | 'pan-itd' | 'mca21'
  | 'dpiit-startup' | 'nsic' | 'epfo' | 'esic' | 'digilocker'
  | 'mii-dpiit' | 'bis' | 'gem-debarred';
export type PortalStatus =
  | 'verified' | 'not-found' | 'mismatch' | 'expired' | 'error' | 'not-applicable';
export interface PortalCheck {
  portal: PortalId; identifier?: string;
  status: PortalStatus; data?: Record<string, unknown>;
  source: string; checkedAt: string; confidence: number;   // 0..1
}

// ---- Criteria & rules ----
export type CriterionType =
  | 'financial' | 'technical' | 'statutory' | 'document' | 'local-content' | 'preference';
export type CompareOp =
  | 'gte' | 'lte' | 'eq' | 'exists' | 'valid-on' | 'matches' | 'not-in' | 'class-at-least';

export interface ComplianceCriterion {
  id: string; category: string; type: CriterionType;
  description: string;
  op: CompareOp; expected: string | number; unit?: string;
  mandatory: boolean; weight: number;                // see §9
  inputKey: string;                                  // which fact/field/portal feeds it
  portal?: PortalId; sourceClauseRef?: EvidenceRef;  // where in the tender it came from
}

export type RuleStatus = 'pass' | 'fail' | 'review' | 'not-applicable';
export interface RulePenalty { code: string; delta: number; note: string; }
export interface RuleResult {
  criterionId: string; status: RuleStatus;
  computedValue?: string | number; requiredValue: string | number;
  confidence: number;                     // 0..1
  penalties: RulePenalty[];
  reason: string;                         // deterministic, human-readable
  evidence: EvidenceRef[]; portalRefs: PortalCheck[];
}

// ---- Consistency (our differentiator) ----
export type ConsistencyStatus = 'consistent' | 'discrepancy' | 'unverifiable';
export interface ConsistencyCheck {
  id: string; field: string;
  values: { source: string; value: string | number }[];
  status: ConsistencyStatus; deltaPct?: number; note: string;
}

// ---- Assessment output ----
export type Verdict = 'eligible' | 'not-eligible' | 'needs-review';
export interface ComplianceAssessment {
  bidderId: string; tenderId: string;
  ruleResults: RuleResult[]; consistencyChecks: ConsistencyCheck[];
  score: number;                          // 0..100
  riskLevel: 'low' | 'medium' | 'high';
  verdict: Verdict;
  disqualifiers: string[];                // mandatory criterion ids that failed
  recommendation?: string;                // LLM-drafted, grounded (optional)
  computedAt: string;
}
```

---

## 4. Statutory + tender check catalog

Each row becomes one or more `ComplianceCriterion` entries. "Mandatory" is tender-configurable; defaults shown.

| Check | Inputs | Source/portal | Rule (default) | Mandatory |
|---|---|---|---|---|
| PAN validity | `pan` | format + ITD | valid format & entity class; ITD status active | yes |
| GST registration | `gstin` | GSTN | valid GSTIN (checksum) & status Active | yes |
| GST return filing | `gstin` | GST returns | GSTR-3B/1 filed within N months | tender |
| Udyam / MSME | `udyam`, investment, turnover | Udyam | valid URN; category consistent with financials | tender |
| Company status | `cin` | MCA21 | valid CIN; status Active; not struck-off | yes |
| Directors | `cin` | MCA21 | director count/DIN matches submission | no |
| Turnover (ATC) | `turnover[]` | Annual Report / GSTR-9 | 3-yr avg ≥ threshold | yes |
| Net worth (ATC) | `netWorthInr` | Balance Sheet | positive / ≥ threshold | tender |
| Work experience (ATC) | `workExperience[]` | Work orders | count ≥ min similar projects | tender |
| ISO/quality cert | `certifications` | Cert + issuer | present & `validUntil` ≥ bid date | tender |
| Make in India | `localContentPct` | self-cert + MII | class ≥ required class | tender |
| EPFO | `epfoCode`, employees | EPFO | registered if ≥ 20 employees | conditional |
| ESIC | `esicCode`, employees | ESIC | registered if ≥ 10 employees | conditional |
| Startup India | `dpiit` | DPIIT | recognition valid (if claiming benefit) | no |
| NSIC | `nsic` | NSIC | registration valid (if claiming benefit) | no |
| OEM authorization | MAF doc | OEM/manual | MAF present, bid-specific, valid | tender |
| DigiLocker authenticity | issued docs | DigiLocker | document issuer-verified | no |
| BIS certification | product cert | BIS | valid for the product category | tender |
| Blacklisting/debarment | `pan`/name/`gstin` | GeM debarred, CPWD, CVC | **not** present in any list | yes |

---

## 5. Identifier validators (deterministic, offline)

### PAN — `^[A-Z]{5}[0-9]{4}[A-Z]$`
- Char 4 = entity class: `P`=Individual, `C`=Company, `H`=HUF, `F`=Firm/LLP, `A`=AOP, `T`=Trust, `B`=BOI, `L`=Local Authority, `J`=Artificial Juridical Person, `G`=Government.
- For a company bidder, char 4 should be `C` (mismatch → discrepancy flag, not hard fail).
- Note: the PAN check-digit algorithm is **not publicly published**; validate format + entity class only.

### GSTIN — 15 chars, `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$`
- Chars 1–2 = state code; chars 3–12 = PAN; char 13 = entity/registration count; char 14 = `Z`; char 15 = checksum.
- **Checksum (base-36, verify against known-valid GSTINs):**

```ts
export function gstinCheckDigit(first14: string): string {
  const A = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // mod 36
  const mod = A.length;
  let factor = 2, sum = 0;
  for (let i = first14.length - 1; i >= 0; i--) {
    const cp = A.indexOf(first14[i]);
    let d = factor * cp;
    factor = factor === 2 ? 1 : 2;
    d = Math.floor(d / mod) + (d % mod);
    sum += d;
  }
  return A[(mod - (sum % mod)) % mod];
}
export const isValidGstin = (g: string) =>
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/.test(g) &&
  gstinCheckDigit(g.slice(0, 14)) === g[14];
```

### Udyam — `^UDYAM-[A-Z]{2}-[0-9]{2}-[0-9]{7}$`
### CIN — `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`
- Char 1 listing status (L/U); 2–6 industry code; 7–8 state; 9–12 year; 13–15 ownership (e.g. PTC/PLC); 16–21 registration no.
### IFSC — `^[A-Z]{4}0[A-Z0-9]{6}$` (5th char is `0`)
### TAN — `^[A-Z]{4}[0-9]{5}[A-Z]$`
### DPIIT — recognition number format varies; validate presence + portal check.

Each validator returns `{ valid: boolean, reason: string, parts?: {...} }`.

---

## 6. Cross-source consistency rules (differentiator)

These catch fraud/inconsistency — exactly the PS's "identify missing or inconsistent information." None of the reference projects do this.

| id | Check | Logic | On discrepancy |
|---|---|---|---|
| `pan-in-gstin` | PAN embedded in GSTIN equals standalone PAN | `gstin.slice(2,12) === pan` | high-severity flag |
| `name-match` | Legal name across PAN/GSTIN/MCA | fuzzy match ≥ 0.85 | flag + route review |
| `state-match` | GSTIN state code vs registered-office state (CIN) | codes agree | flag |
| `turnover-reconcile` | GSTR-9 turnover vs Annual-Report revenue vs Udyam-declared | pairwise \|Δ\|/max ≤ tolerance (e.g. 10%) | flag with deltaPct |
| `msme-category` | Declared MSME category vs investment+turnover limits | category consistent with §15 limits | flag |
| `directors-match` | Director count vs MCA | equal | flag |
| `cert-vs-portal` | Self-declared status vs portal status | agree | mismatch → fail the related rule |

Consistency discrepancies do not by themselves disqualify, but they **raise risk level** and can push related mandatory rules to `review`.

---

## 7. Rule engine

```ts
export function evaluateCriterion(
  c: ComplianceCriterion,
  facts: BidderFacts,
  fields: Record<string, ExtractedField>,
  portals: PortalCheck[],
): RuleResult;
```

**Matching logic by type** (adapted from TenderIQ):

| Type | PASS | FAIL | REVIEW |
|---|---|---|---|
| financial | value `op` threshold true | comparison false | confidence < cutoff, unit ambiguity, conflicting values |
| technical | count ≥ min | count < min | count implied / "similar" ambiguous |
| statutory | portal `verified` AND (validity ≥ bid date) | `not-found` / `mismatch` / `expired` | portal `error`, or expiry unreadable |
| document | present AND classifier conf ≥ cutoff | absent | present but low classifier confidence |
| local-content | class ≥ required class | below required class | localContentPct missing/ambiguous |
| preference | eligibility flag verified | claimed but unverified | ambiguous evidence |

`op` semantics: `gte, lte, eq, exists, valid-on(date), matches(regex/fuzzy), not-in(list), class-at-least`.

Non-applicable criteria (e.g. EPFO with <20 employees, or a benefit not claimed) return `not-applicable` and are excluded from scoring.

---

## 8. Confidence model

```
overall = min(ocrConfidence, extractionConfidence) * matchConfidence
matchConfidence = clamp(1 - Σ penalties, 0, 1)
```

Default penalties:

| Code | Δ | When |
|---|---|---|
| `unit-ambiguity` | −0.20 | currency/unit not certain (₹ vs lakh vs crore) |
| `date-ambiguity` | −0.15 | date format/validity unclear |
| `value-implied` | −0.25 | value inferred, not explicit in source |
| `conflicting-values` | −0.30 | multiple different values found |
| `xref-unresolved` | −0.10 | referenced clause/annexure not located |
| `grounding-unverified` | −0.30 | LLM quote not found in source text (see §13) |

Thresholds (configurable per tender category):
- `overall ≥ 0.80` → verdict committed automatically.
- `0.60 ≤ overall < 0.80` → `review` with the specific reason.
- `overall < 0.60` → `review` tagged "evidence insufficient"; never auto-decided.

---

## 9. Scoring, verdict & risk

**Score** (0–100) over applicable (non-`not-applicable`) criteria:

```
credit(status) = pass:1.0, review:0.5, fail:0.0
score = 100 * Σ(weight_i * credit_i) / Σ(weight_i)     // i over applicable criteria
```

**Verdict** (independent of the numeric score):
- Any **mandatory** criterion `fail` → `not-eligible` (disqualified); record its id in `disqualifiers`.
- Else any **mandatory** criterion in `review` → `needs-review`.
- Else → `eligible`.

**Risk level:** `high` if any discrepancy or score < 60; `medium` if 60–79; `low` if ≥ 80. (Configurable.)

**MSME / MSE preference** (applied at award stage, not eligibility): MSE within L1+15% may be allowed to match L1 for a reserved quantity; sub-targets for women / SC-ST owned MSEs. Kept as config (§15) and surfaced as advisory, since the officer awards.

**MII preference:** only Class-I gets purchase preference; for procurement value below the MII global-tender threshold, typically only Class-I/II are eligible. Advisory + eligibility flag.

---

## 10. Portal adapter contract

```ts
export interface PortalAdapter {
  portal: PortalId;
  verify(input: { identifier?: string; bidder: BidderFacts; bidDate: string }): Promise<PortalCheck>;
}
```

- **MockPortalAdapter** reads from a seeded dataset keyed by identifier and returns a realistic `PortalCheck` (including deliberate mismatches/expiries for the demo).
- **Real adapters** (DigiLocker, GST public search, Udyam) implement the same interface later; only these files change.
- Selection via `USE_MOCK_PORTALS` config. Dataset schema:

```jsonc
// data/portals/gstn.json
{ "27AABCM1234A1Z5": { "status": "Active", "legalName": "Medequip Technologies Pvt Ltd", "state": "27" } }
```

---

## 11. Evidence & citation model

Every `ExtractedField` and `RuleResult` carries `EvidenceRef { docId, page, line, quote }`. The UI (`DocumentViewer`) opens the cited page and highlights the quote. No verdict may be shown without at least one evidence ref or an explicit "no evidence found" marker.

---

## 12. Audit hash-chain

Append-only log; each event:

```
row_hash   = SHA256(canonicalJSON(fields_without_hashes))
chain_hash = SHA256(row_hash + previous_chain_hash)   // genesis prev = "0"
```

- Phase 1: chain stored in localStorage; `AuditTrail` shows a **Verify Integrity** action that recomputes the chain.
- Phase 2: moved to an INSERT-only DB table.
- Audited events: `document.ingest`, `extraction.run`, `verdict.generated`, `review.action`, `report.export` (record actor, timestamps, input/output hashes, model+prompt version for LLM runs).

---

## 13. LLM usage boundaries

Allowed:
1. **Criteria extraction** — tender text → array of `ComplianceCriterion` (strict JSON schema, temperature 0).
2. **Field extraction fallback** — messy document text → `ExtractedField`s when regex fails.
3. **Recommendation narrative** — turn the deterministic `RuleResult[]` into officer-readable prose.

Forbidden: deciding PASS/FAIL, computing the score, or asserting facts without a source.

**Grounding firewall (foedus):** every LLM-provided `quote` is fuzzy-matched (OCR-noise tolerant) against the actual source text. Unverifiable quote → strip it, add `grounding-unverified` penalty, downgrade to `review`.

---

## 14. Eval harness (accuracy proof)

Golden fixtures = a tender + several bidders with **known** expected verdicts, plus **planted traps**:
- A requirement that does not exist in the tender (must NOT appear in extracted criteria).
- An injected inconsistency (GST turnover ≠ balance-sheet turnover) that consistency checks must catch.
- An expired certificate that must produce `review`/`fail`.

Reported metrics: criteria **recall**, status **accuracy**, **grounding rate**, **hallucination count** (must be 0). Runs offline for the deterministic engine; the LLM-dependent parts run when a key is present.

---

## 15. Configuration (verify against current government orders)

> These values change by government order — treat as config and cite the source/date in `Settings`. Values below are reference defaults, **to be confirmed for the submission window**.

```jsonc
{
  "msme": {
    // Composite (investment, annual turnover). Confirm current limits.
    "micro":  { "investmentInrCr": 1,  "turnoverInrCr": 5 },
    "small":  { "investmentInrCr": 10, "turnoverInrCr": 50 },
    "medium": { "investmentInrCr": 50, "turnoverInrCr": 250 }
  },
  "mii": { "classIMinLocalPct": 50, "classIIMinLocalPct": 20, "globalTenderThresholdInrCr": 200 },
  "mse": { "overallProcurementPct": 25, "womenOwnedPct": 3, "scStOwnedPct": 4, "priceMatchBandPct": 15 },
  "epfoAppliesFromEmployees": 20,
  "esicAppliesFromEmployees": 10,
  "confidence": { "auto": 0.80, "review": 0.60 },
  "consistency": { "turnoverTolerancePct": 10, "nameMatchMin": 0.85 },
  "risk": { "lowMin": 80, "mediumMin": 60 }
}
```

---

## 16. Worked example — recomputing the prototype's "52/100"

Bidder: *Medequip Technologies Pvt. Ltd.* (from `ComplianceVerification.tsx`). Default mandatory weights:

| Criterion | Weight | Required | Extracted | Status | Credit |
|---|---|---|---|---|---|
| R-001 Turnover | 44 | ≥ ₹10.00 Cr | ₹7.82 Cr (AR p.14) | **fail** | 0 |
| R-002 Net worth | 8 | Positive | ₹4.18 Cr | pass | 8 |
| R-003 Years in business | 8 | ≥ 5 | 15 | pass | 8 |
| R-004 ISO 9001 | 8 | Valid on bid date | expires 14 Nov 2024 | review | 4 |
| R-005 Similar experience | 8 | ≥ 3 projects | 4 | pass | 8 |
| R-006 GST | 12 | Active | 27AABCM1234A1Z5 Active | pass | 12 |
| R-007 Blacklisting | 12 | Not listed | No record | pass | 12 |
| R-008 CE/BIS (optional) | — | Required | Not provided | not-applicable | excluded |

`score = (0 + 8 + 8 + 4 + 8 + 12 + 12) / 100 * 100 = ` **52/100**.

**Verdict = NOT ELIGIBLE (disqualified)** — driven by the mandatory `fail` on R-001, *independent* of the 52 score. Reason string:

> "R-001 Minimum Annual Turnover: required ≥ ₹10.00 Cr; extracted ₹7.82 Cr from Annual Report FY2023-24, p.14; shortfall ₹2.18 Cr (21.8%). Mandatory criterion — automatic disqualification per tender ATC."

Cross-source consistency additionally flags: GSTR-9 turnover ₹8.02 Cr vs Annual-Report ₹7.82 Cr (Δ 2.5%, within tolerance → informational).

The number `52` — previously a hardcoded literal — is now **derived, weighted, and fully explainable with evidence**. That is the entire difference between "AI slop" and a defensible verification system.

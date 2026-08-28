/**
 * Cross-Document Financial Triangulation Engine
 * Cross-checks CA Certified Turnover vs GSTR-3B monthly filings vs Audited Balance Sheet / P&L
 */

export interface TurnoverSource {
  sourceName: 'CA_CERTIFICATE' | 'GSTR_3B_FILINGS' | 'AUDITED_PL' | 'ITR_RETURN';
  financialYear: string;
  amountInr: number;
  docId: string;
  page: number;
  udinOrRef?: string;
}

export interface TriangulationResult {
  financialYear: string;
  sources: TurnoverSource[];
  maxDiscrepancyPct: number;
  hasAnomaly: boolean;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reconciliationStatus: 'CONSISTENT' | 'MINOR_VARIATION' | 'UNRECONCILED_MISMATCH';
  details: string;
}

export function triangulateTurnover(
  fy: string,
  sources: TurnoverSource[],
  tolerancePct: number = 10.0
): TriangulationResult {
  if (sources.length < 2) {
    return {
      financialYear: fy,
      sources,
      maxDiscrepancyPct: 0,
      hasAnomaly: false,
      severity: 'LOW',
      reconciliationStatus: 'CONSISTENT',
      details: 'Single source available; cross-verification requires at least 2 independent documents.',
    };
  }

  const amounts = sources.map((s) => s.amountInr);
  const maxAmount = Math.max(...amounts);
  const minAmount = Math.min(...amounts);

  if (maxAmount === 0) {
    return {
      financialYear: fy,
      sources,
      maxDiscrepancyPct: 0,
      hasAnomaly: true,
      severity: 'CRITICAL',
      reconciliationStatus: 'UNRECONCILED_MISMATCH',
      details: 'All declared turnover figures are zero.',
    };
  }

  const discrepancyPct = ((maxAmount - minAmount) / maxAmount) * 100;
  const hasAnomaly = discrepancyPct > tolerancePct;

  let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  let reconciliationStatus: 'CONSISTENT' | 'MINOR_VARIATION' | 'UNRECONCILED_MISMATCH' = 'CONSISTENT';

  if (discrepancyPct > 25.0) {
    severity = 'CRITICAL';
    reconciliationStatus = 'UNRECONCILED_MISMATCH';
  } else if (discrepancyPct > tolerancePct) {
    severity = 'HIGH';
    reconciliationStatus = 'UNRECONCILED_MISMATCH';
  } else if (discrepancyPct > 3.0) {
    severity = 'MEDIUM';
    reconciliationStatus = 'MINOR_VARIATION';
  }

  const caCert = sources.find((s) => s.sourceName === 'CA_CERTIFICATE')?.amountInr || 0;
  const gstr = sources.find((s) => s.sourceName === 'GSTR_3B_FILINGS')?.amountInr || 0;
  const pl = sources.find((s) => s.sourceName === 'AUDITED_PL')?.amountInr || 0;

  let details = `Turnover variance is ${discrepancyPct.toFixed(1)}% across ${sources.length} sources for FY ${fy}. `;
  if (hasAnomaly) {
    details += `CA declared ₹${(caCert / 1e7).toFixed(2)} Cr, GSTR sum ₹${(gstr / 1e7).toFixed(2)} Cr, P&L declared ₹${(pl / 1e7).toFixed(2)} Cr. Exceeds ${tolerancePct}% tolerance limit.`;
  } else {
    details += 'All independent sources reconcile within statutory tolerance.';
  }

  return {
    financialYear: fy,
    sources,
    maxDiscrepancyPct: discrepancyPct,
    hasAnomaly,
    severity,
    reconciliationStatus,
    details,
  };
}

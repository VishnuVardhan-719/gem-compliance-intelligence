/**
 * Udyam MSME Registration Validator & Trader EMD Exemption Filter
 * Under Public Procurement Policy for MSEs Order 2012 / GeM Guidelines:
 * Wholesale & Retail Traders (NIC 45, 46, 47) are NOT eligible for EMD Exemption / Purchase Preference for Goods.
 */

export type MsmeEnterpriseType = 'MICRO' | 'SMALL' | 'MEDIUM' | 'INELIGIBLE_TRADER' | 'INVALID';

export interface MsmeValidationResult {
  valid: boolean;
  udyamNumber: string;
  stateCode?: string;
  enterpriseType?: MsmeEnterpriseType;
  nicCodes?: string[];
  eligibleForEmdExemption: boolean;
  reason?: string;
}

export function validateUdyam(
  rawUdyam: string,
  declaredTurnoverInr?: number,
  nicCodes: string[] = [],
  isGoodsTender: boolean = true
): MsmeValidationResult {
  if (!rawUdyam) {
    return {
      valid: false,
      udyamNumber: '',
      eligibleForEmdExemption: false,
      reason: 'Udyam Registration Number is missing',
    };
  }

  const udyam = rawUdyam.trim().toUpperCase();
  const udyamRegex = /^UDYAM-[A-Z]{2}-[0-9]{2}-[0-9]{7}$/;

  if (!udyamRegex.test(udyam)) {
    return {
      valid: false,
      udyamNumber: udyam,
      eligibleForEmdExemption: false,
      reason: 'Invalid Udyam format (Expected: UDYAM-STATE-DISTRICT-7DIGITS e.g. UDYAM-MH-01-0012345)',
    };
  }

  // Check if primary NIC codes are Wholesale/Retail Trading (NIC 45, 46, 47)
  const hasTraderNic = nicCodes.some((code) => {
    const clean = code.trim();
    return clean.startsWith('45') || clean.startsWith('46') || clean.startsWith('47');
  });

  const hasManufacturingNic = nicCodes.some((code) => {
    const num = parseInt(code.trim().slice(0, 2), 10);
    return num >= 10 && num <= 33; // Manufacturing division in NIC 2008
  });

  // If bidder is purely a trader in a goods tender -> not eligible for manufacturer EMD waiver
  if (isGoodsTender && hasTraderNic && !hasManufacturingNic && nicCodes.length > 0) {
    return {
      valid: true,
      udyamNumber: udyam,
      stateCode: udyam.split('-')[1],
      enterpriseType: 'INELIGIBLE_TRADER',
      nicCodes,
      eligibleForEmdExemption: false,
      reason: 'Bidder registered under Trading NIC (45/46/47). Ineligible for MSME Manufacturer EMD exemption on Goods.',
    };
  }

  // Enterprise Category Thresholds (Micro <= 5 Cr, Small <= 50 Cr, Medium <= 250 Cr)
  let enterpriseType: MsmeEnterpriseType = 'MICRO';
  if (declaredTurnoverInr) {
    const turnoverCr = declaredTurnoverInr / 10000000;
    if (turnoverCr > 250) {
      return {
        valid: false,
        udyamNumber: udyam,
        enterpriseType: 'INVALID',
        eligibleForEmdExemption: false,
        reason: `Turnover (₹${turnoverCr.toFixed(1)} Cr) exceeds MSME ceiling limit of ₹250 Cr.`,
      };
    } else if (turnoverCr > 50) {
      enterpriseType = 'MEDIUM';
    } else if (turnoverCr > 5) {
      enterpriseType = 'SMALL';
    } else {
      enterpriseType = 'MICRO';
    }
  }

  return {
    valid: true,
    udyamNumber: udyam,
    stateCode: udyam.split('-')[1],
    enterpriseType,
    nicCodes,
    eligibleForEmdExemption: true,
  };
}

/**
 * Chartered Accountant Unique Document Identification Number (UDIN) Validator
 * Standardized by the Institute of Chartered Accountants of India (ICAI)
 * Format: 18 digits (YY + 6-digit CA Membership No + 10-digit Alphanumeric System Identifier)
 */

export interface UdinValidationResult {
  valid: boolean;
  udin: string;
  issuanceYear?: number;
  caMembershipNumber?: string;
  certificateRef?: string;
  isRecent?: boolean; // Issued within valid financial reporting window
  reason?: string;
}

export function validateUdin(rawUdin: string, certificateDate?: string): UdinValidationResult {
  if (!rawUdin) {
    return { valid: false, udin: '', reason: 'UDIN is missing' };
  }

  const udin = rawUdin.trim().toUpperCase();
  const udinRegex = /^[0-9]{2}[0-9]{6}[A-Z0-9]{10}$/;

  if (!udinRegex.test(udin)) {
    return {
      valid: false,
      udin,
      reason: 'Invalid 18-digit UDIN format (2-digit Year + 6-digit CA Membership + 10-digit Unique Token)',
    };
  }

  const yearPrefix = parseInt(udin.slice(0, 2), 10);
  const fullYear = 2000 + yearPrefix;
  const caMembershipNumber = udin.slice(2, 8);
  const certificateRef = udin.slice(8);

  const currentYear = new Date().getFullYear();
  if (fullYear < 2019 || fullYear > currentYear + 1) {
    return {
      valid: false,
      udin,
      issuanceYear: fullYear,
      caMembershipNumber,
      certificateRef,
      reason: `UDIN year '${fullYear}' is outside valid ICAI operational range (2019-${currentYear + 1})`,
    };
  }

  let isRecent = true;
  if (certificateDate) {
    const certYear = new Date(certificateDate).getFullYear();
    if (!isNaN(certYear) && Math.abs(certYear - fullYear) > 1) {
      isRecent = false;
      return {
        valid: false,
        udin,
        issuanceYear: fullYear,
        caMembershipNumber,
        certificateRef,
        isRecent: false,
        reason: `UDIN generated in ${fullYear} does not match Certificate Date year (${certYear})`,
      };
    }
  }

  return {
    valid: true,
    udin,
    issuanceYear: fullYear,
    caMembershipNumber,
    certificateRef,
    isRecent,
  };
}

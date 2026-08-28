/**
 * Statutory GSTIN Validator & Embedded PAN Extractor
 * Implements base-36 checksum calculation matching GSTN specification
 */

const BASE36_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface GstinValidationResult {
  valid: boolean;
  gstin: string;
  stateCode?: string;
  pan?: string;
  entityCode?: string;
  checksum?: string;
  reason?: string;
}

export function calculateGstinCheckDigit(first14: string): string {
  if (first14.length !== 14) return '';
  const mod = BASE36_ALPHABET.length;
  let factor = 2;
  let sum = 0;

  for (let i = first14.length - 1; i >= 0; i--) {
    const char = first14[i].toUpperCase();
    const codePoint = BASE36_ALPHABET.indexOf(char);
    if (codePoint === -1) return '';

    let digit = factor * codePoint;
    factor = factor === 2 ? 1 : 2;
    digit = Math.floor(digit / mod) + (digit % mod);
    sum += digit;
  }

  const remainder = sum % mod;
  const checkDigitIndex = (mod - remainder) % mod;
  return BASE36_ALPHABET[checkDigitIndex];
}

export function validateGstin(rawGstin: string): GstinValidationResult {
  if (!rawGstin) {
    return { valid: false, gstin: '', reason: 'GSTIN is empty' };
  }

  const gstin = rawGstin.trim().toUpperCase();
  const formatRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/;

  if (!formatRegex.test(gstin)) {
    return {
      valid: false,
      gstin,
      reason: 'Invalid 15-character GSTIN format (State[2] + PAN[10] + Entity[1] + Z + Checksum[1])',
    };
  }

  const first14 = gstin.slice(0, 14);
  const expectedCheckDigit = calculateGstinCheckDigit(first14);
  const actualCheckDigit = gstin[14];

  if (expectedCheckDigit !== actualCheckDigit) {
    return {
      valid: false,
      gstin,
      stateCode: gstin.slice(0, 2),
      pan: gstin.slice(2, 12),
      entityCode: gstin[12],
      checksum: actualCheckDigit,
      reason: `Checksum mismatch (Expected '${expectedCheckDigit}', got '${actualCheckDigit}')`,
    };
  }

  return {
    valid: true,
    gstin,
    stateCode: gstin.slice(0, 2),
    pan: gstin.slice(2, 12),
    entityCode: gstin[12],
    checksum: actualCheckDigit,
  };
}

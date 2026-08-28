/**
 * Permanent Account Number (PAN) Parser & Entity Class Classifier
 */

export type PanEntityClass =
  | 'P' // Individual
  | 'C' // Company
  | 'H' // Hindu Undivided Family (HUF)
  | 'F' // Partnership Firm / LLP
  | 'A' // Association of Persons (AOP)
  | 'T' // Trust
  | 'B' // Body of Individuals (BOI)
  | 'L' // Local Authority
  | 'J' // Artificial Juridical Person
  | 'G' // Government Agency
  | 'UNKNOWN';

export const PAN_ENTITY_DESCRIPTIONS: Record<PanEntityClass, string> = {
  P: 'Individual / Proprietor',
  C: 'Company / Corporate Body',
  H: 'Hindu Undivided Family (HUF)',
  F: 'Partnership Firm / LLP',
  A: 'Association of Persons (AOP)',
  T: 'Trust',
  B: 'Body of Individuals (BOI)',
  L: 'Local Authority',
  J: 'Artificial Juridical Person',
  G: 'Government Agency',
  UNKNOWN: 'Unknown Entity Type',
};

export interface PanValidationResult {
  valid: boolean;
  pan: string;
  entityClass: PanEntityClass;
  entityDescription: string;
  reason?: string;
}

export function validatePan(rawPan: string): PanValidationResult {
  if (!rawPan) {
    return { valid: false, pan: '', entityClass: 'UNKNOWN', entityDescription: 'Unknown', reason: 'PAN is empty' };
  }

  const pan = rawPan.trim().toUpperCase();
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

  if (!panRegex.test(pan)) {
    return {
      valid: false,
      pan,
      entityClass: 'UNKNOWN',
      entityDescription: 'Unknown',
      reason: 'Invalid 10-character PAN format (5 letters + 4 digits + 1 letter)',
    };
  }

  const fourthChar = pan[3] as PanEntityClass;
  const entityClass = fourthChar in PAN_ENTITY_DESCRIPTIONS ? fourthChar : 'UNKNOWN';

  return {
    valid: true,
    pan,
    entityClass,
    entityDescription: PAN_ENTITY_DESCRIPTIONS[entityClass],
  };
}

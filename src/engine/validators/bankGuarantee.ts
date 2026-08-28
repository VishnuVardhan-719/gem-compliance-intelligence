/**
 * Bank Guarantee (BG) & EMD Compliance Validator
 * GFR 2017 Rule 170 / GeM Guidelines:
 * Bid Security / BG must remain valid for a minimum of 45-60 days beyond final bid validity.
 * Must include mandatory separate Claim Expiry Period.
 */

export interface BgValidationResult {
  valid: boolean;
  bgNumber: string;
  bankName: string;
  amountInr: number;
  validityExpiryDate: string;
  claimExpiryDate: string;
  claimPeriodDays: number;
  meetsClaimPeriodRequirement: boolean;
  meetsValidityRequirement: boolean;
  reason?: string;
}

export function validateBankGuarantee(
  bgNumber: string,
  bankName: string,
  amountInr: number,
  requiredAmountInr: number,
  validityExpiryDate: string,
  claimExpiryDate: string,
  bidOpeningDate: string,
  requiredValidityDays: number = 90
): BgValidationResult {
  const openingTime = new Date(bidOpeningDate).getTime();
  const validityTime = new Date(validityExpiryDate).getTime();
  const claimTime = new Date(claimExpiryDate).getTime();

  if (isNaN(openingTime) || isNaN(validityTime) || isNaN(claimTime)) {
    return {
      valid: false,
      bgNumber,
      bankName,
      amountInr,
      validityExpiryDate,
      claimExpiryDate,
      claimPeriodDays: 0,
      meetsClaimPeriodRequirement: false,
      meetsValidityRequirement: false,
      reason: 'Invalid date formats in Bank Guarantee schedule',
    };
  }

  // Validity check: Validity must be at least requiredValidityDays from Bid Opening
  const validityDays = Math.round((validityTime - openingTime) / (1000 * 60 * 60 * 24));
  const meetsValidityRequirement = validityDays >= requiredValidityDays;

  // Claim period check: Claim expiry must extend at least 60 days beyond validity expiry
  const claimPeriodDays = Math.round((claimTime - validityTime) / (1000 * 60 * 60 * 24));
  const meetsClaimPeriodRequirement = claimPeriodDays >= 60;

  // Amount check
  const meetsAmount = amountInr >= requiredAmountInr;

  let reason = '';
  if (!meetsAmount) {
    reason = `BG Amount (₹${amountInr.toLocaleString('en-IN')}) is less than required EMD (₹${requiredAmountInr.toLocaleString('en-IN')}). `;
  }
  if (!meetsValidityRequirement) {
    reason += `BG validity (${validityDays} days) is less than required ${requiredValidityDays} days. `;
  }
  if (!meetsClaimPeriodRequirement) {
    reason += `BG Claim Period is only ${claimPeriodDays} days after expiry (Mandatory minimum: 60 days).`;
  }

  const valid = meetsAmount && meetsValidityRequirement && meetsClaimPeriodRequirement;

  return {
    valid,
    bgNumber,
    bankName,
    amountInr,
    validityExpiryDate,
    claimExpiryDate,
    claimPeriodDays,
    meetsClaimPeriodRequirement,
    meetsValidityRequirement,
    reason: valid ? undefined : reason.trim(),
  };
}

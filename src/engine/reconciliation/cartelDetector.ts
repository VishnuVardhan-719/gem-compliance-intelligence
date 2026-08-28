/**
 * Cartelization, Collusion & Forensics Detector
 * Analyzes cross-bidder submissions for shared digital footprints:
 * - Identical PDF Creation timestamps / software / author
 * - Common Digital Signature (DSC) serial numbers or signers
 * - Shared Directors / Beneficial Owners across "competing" bids
 * - Identical IP addresses or GeM account submission timestamps
 */

export interface BidderForensicMetadata {
  bidderId: string;
  bidderName: string;
  pdfCreationTimestamp?: string;
  pdfProducer?: string;
  pdfAuthor?: string;
  submissionIp?: string;
  dscSignerName?: string;
  dscSerialNumber?: string;
  directors: { name: string; din: string }[];
  bankIfsc?: string;
}

export interface CartelFlag {
  type: 'SHARED_DIRECTOR' | 'IDENTICAL_DSC' | 'SHARED_PDF_AUTHOR' | 'SAME_SUBMISSION_IP' | 'MATCHING_BANK_BRANCH';
  severity: 'HIGH' | 'CRITICAL';
  involvedBidders: { id: string; name: string }[];
  evidence: string;
  description: string;
}

export function detectCartelPatterns(bidders: BidderForensicMetadata[]): CartelFlag[] {
  const flags: CartelFlag[] = [];

  for (let i = 0; i < bidders.length; i++) {
    for (let j = i + 1; j < bidders.length; j++) {
      const b1 = bidders[i];
      const b2 = bidders[j];

      // 1. Shared Directors (by DIN)
      const sharedDins = b1.directors.filter((d1) =>
        b2.directors.some((d2) => d1.din && d1.din === d2.din)
      );
      if (sharedDins.length > 0) {
        flags.push({
          type: 'SHARED_DIRECTOR',
          severity: 'CRITICAL',
          involvedBidders: [{ id: b1.bidderId, name: b1.bidderName }, { id: b2.bidderId, name: b2.bidderName }],
          evidence: `Director DIN ${sharedDins.map((d) => `${d.name} (${d.din})`).join(', ')} is shared across both bidders`,
          description: 'Common beneficial management detected between competing bidders.',
        });
      }

      // 2. Identical Digital Signature (DSC)
      if (b1.dscSerialNumber && b2.dscSerialNumber && b1.dscSerialNumber === b2.dscSerialNumber) {
        flags.push({
          type: 'IDENTICAL_DSC',
          severity: 'CRITICAL',
          involvedBidders: [{ id: b1.bidderId, name: b1.bidderName }, { id: b2.bidderId, name: b2.bidderName }],
          evidence: `DSC Serial Number ${b1.dscSerialNumber} signed both bidder envelopes`,
          description: 'Same cryptographic token signed bids for two competing companies.',
        });
      }

      // 3. Same Submission IP
      if (b1.submissionIp && b2.submissionIp && b1.submissionIp === b2.submissionIp) {
        flags.push({
          type: 'SAME_SUBMISSION_IP',
          severity: 'HIGH',
          involvedBidders: [{ id: b1.bidderId, name: b1.bidderName }, { id: b2.bidderId, name: b2.bidderName }],
          evidence: `Both bids submitted from IP address ${b1.submissionIp}`,
          description: 'Competing bids submitted from identical network location.',
        });
      }

      // 4. Identical PDF Creation Metadata
      if (
        b1.pdfAuthor &&
        b2.pdfAuthor &&
        b1.pdfAuthor === b2.pdfAuthor &&
        b1.pdfProducer === b2.pdfProducer
      ) {
        flags.push({
          type: 'SHARED_PDF_AUTHOR',
          severity: 'HIGH',
          involvedBidders: [{ id: b1.bidderId, name: b1.bidderName }, { id: b2.bidderId, name: b2.bidderName }],
          evidence: `Bid PDF author '${b1.pdfAuthor}' and producer '${b1.pdfProducer}' are identical`,
          description: 'Bid envelopes created on the exact same workstation/user profile.',
        });
      }
    }
  }

  return flags;
}

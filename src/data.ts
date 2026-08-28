export type Screen =
  | 'login'
  | 'dashboard'
  | 'tenders'
  | 'create-tender'
  | 'requirement-extraction'
  | 'tender-details'
  | 'bidder-profile'
  | 'documents'
  | 'document-viewer'
  | 'compliance-verification'
  | 'review-queue'
  | 'manual-review'
  | 'final-decision'
  | 'audit-trail'
  | 'reports'
  | 'settings';

export type Status = 'verified' | 'failed' | 'review' | 'unverified';
export type TenderStatus = 'active' | 'closed' | 'draft' | 'evaluation';

export interface Tender {
  id: string;
  title: string;
  gemId: string;
  department: string;
  value: string;
  deadline: string;
  status: TenderStatus;
  bidders: number;
  category: string;
  createdAt: string;
}

export interface Requirement {
  id: string;
  stage?: 'Eligibility' | 'Qualification' | 'Technical' | 'Commercial & Statutory';
  category: string;
  description: string;
  value: string;
  unit: string;
  mandatory: boolean;
  aiConfidence: number;
  status: Status;
}

export interface Bidder {
  id: string;
  name: string;
  cin: string;
  gstin: string;
  msme: boolean;
  startupIndia: boolean;
  complianceScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  status: Status;
  turnover: string;
  netWorth: string;
  employees: number;
  yearsInBusiness: number;
  city: string;
  state: string;
  documentsSubmitted: number;
  requirementsMet: number;
  requirementsTotal: number;
  personaType?: 'Compliant' | 'Gatekeeper Failure' | 'Manual Review' | 'Trader MSME Trap' | 'Cartel / Collusion';
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  status: Status;
  pages: number;
  fieldsExtracted: number;
  confidence: number;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  role: string;
  entity: string;
  entityId: string;
  details: string;
  ip: string;
}

export const TENDERS: Tender[] = [
  {
    id: 'T-2024-0041',
    title: 'Supply of Advanced Medical Equipment – ICU Ventilators',
    gemId: 'GEM/2024/B/4182934',
    department: 'Ministry of Health & Family Welfare',
    value: '₹18.5 Cr',
    deadline: '2024-12-15',
    status: 'evaluation',
    bidders: 5,
    category: 'Medical Equipment',
    createdAt: '2024-11-01',
  },
  {
    id: 'T-2024-0038',
    title: 'IT Infrastructure Modernisation – Data Centre Servers',
    gemId: 'GEM/2024/B/4091827',
    department: 'Ministry of Electronics & IT',
    value: '₹42.2 Cr',
    deadline: '2024-12-20',
    status: 'active',
    bidders: 12,
    category: 'IT Hardware',
    createdAt: '2024-10-28',
  },
  {
    id: 'T-2024-0035',
    title: 'Civil Construction – District Hospital Building Phase II',
    gemId: 'GEM/2024/B/3987412',
    department: 'PWD Maharashtra',
    value: '₹67.0 Cr',
    deadline: '2024-11-30',
    status: 'closed',
    bidders: 5,
    category: 'Construction',
    createdAt: '2024-10-10',
  },
  {
    id: 'T-2024-0031',
    title: 'Supply of Uniforms – Central Armed Police Forces',
    gemId: 'GEM/2024/B/3841203',
    department: 'Ministry of Home Affairs',
    value: '₹8.9 Cr',
    deadline: '2024-12-05',
    status: 'evaluation',
    bidders: 9,
    category: 'Textiles',
    createdAt: '2024-10-05',
  },
];

export const REQUIREMENTS: Requirement[] = [
  {
    id: 'R-001',
    stage: 'Eligibility',
    category: 'Statutory Identity',
    description: 'GST Registration & Mod-36 Checksum',
    value: 'Active & Valid',
    unit: '',
    mandatory: true,
    aiConfidence: 99,
    status: 'verified',
  },
  {
    id: 'R-002',
    stage: 'Eligibility',
    category: 'Debarment',
    description: 'Central Public Procurement Blacklist',
    value: 'Not Listed',
    unit: '',
    mandatory: true,
    aiConfidence: 99,
    status: 'verified',
  },
  {
    id: 'R-003',
    stage: 'Qualification',
    category: 'Financial Eligibility',
    description: 'Minimum 3-Yr Average Annual Turnover',
    value: '10.0',
    unit: 'Crore INR',
    mandatory: true,
    aiConfidence: 94,
    status: 'failed',
  },
  {
    id: 'R-004',
    stage: 'Qualification',
    category: 'Financial Eligibility',
    description: 'Positive Net Worth & Solvency',
    value: 'Positive',
    unit: '',
    mandatory: true,
    aiConfidence: 95,
    status: 'verified',
  },
  {
    id: 'R-005',
    stage: 'Qualification',
    category: 'Technical Experience',
    description: 'Past Similar Completed Projects',
    value: '3',
    unit: 'Projects',
    mandatory: true,
    aiConfidence: 91,
    status: 'verified',
  },
  {
    id: 'R-006',
    stage: 'Technical',
    category: 'OEM Authorization',
    description: 'Manufacturer Authorization Form (MAF)',
    value: 'Bid-Specific MAF',
    unit: '',
    mandatory: true,
    aiConfidence: 97,
    status: 'verified',
  },
  {
    id: 'R-007',
    stage: 'Technical',
    category: 'Quality Standard',
    description: 'ISO 9001:2015 Certification',
    value: 'Valid Cert',
    unit: '',
    mandatory: true,
    aiConfidence: 82,
    status: 'review',
  },
  {
    id: 'R-008',
    stage: 'Commercial & Statutory',
    category: 'Make in India',
    description: 'PPP-MII Class-I Local Content %',
    value: '50',
    unit: '%',
    mandatory: true,
    aiConfidence: 92,
    status: 'verified',
  },
];

export const BIDDERS: Bidder[] = [
  {
    id: 'B-001',
    name: 'MedTech Dynamics Pvt Ltd',
    cin: 'U33110DL2010PTC201849',
    gstin: '07AABCM8899A1Z2',
    msme: true,
    startupIndia: false,
    complianceScore: 98,
    riskLevel: 'low',
    status: 'verified',
    turnover: '₹49.8 Cr',
    netWorth: '₹28.4 Cr',
    employees: 240,
    yearsInBusiness: 14,
    city: 'New Delhi',
    state: 'Delhi',
    documentsSubmitted: 8,
    requirementsMet: 8,
    requirementsTotal: 8,
    personaType: 'Compliant',
  },
  {
    id: 'B-002',
    name: 'Medequip Technologies Pvt. Ltd.',
    cin: 'U33110MH2009PTC193412',
    gstin: '27AABCM1234A1Z5',
    msme: false,
    startupIndia: false,
    complianceScore: 52,
    riskLevel: 'high',
    status: 'failed',
    turnover: '₹7.82 Cr',
    netWorth: '₹4.18 Cr',
    employees: 89,
    yearsInBusiness: 15,
    city: 'Mumbai',
    state: 'Maharashtra',
    documentsSubmitted: 7,
    requirementsMet: 5,
    requirementsTotal: 8,
    personaType: 'Gatekeeper Failure',
  },
  {
    id: 'B-003',
    name: 'Apex Medical Devices Pvt. Ltd.',
    cin: 'U33110DL2012PTC241567',
    gstin: '07AABCA9012C1Z3',
    msme: true,
    startupIndia: false,
    complianceScore: 74,
    riskLevel: 'medium',
    status: 'review',
    turnover: '₹11.6 Cr',
    netWorth: '₹6.8 Cr',
    employees: 145,
    yearsInBusiness: 12,
    city: 'New Delhi',
    state: 'Delhi',
    documentsSubmitted: 8,
    requirementsMet: 6,
    requirementsTotal: 8,
    personaType: 'Manual Review',
  },
  {
    id: 'B-004',
    name: 'Biomedix India Trading Co.',
    cin: 'U51909GJ2015PTC082914',
    gstin: '24AABCB4411D1Z1',
    msme: true,
    startupIndia: false,
    complianceScore: 48,
    riskLevel: 'high',
    status: 'failed',
    turnover: '₹14.2 Cr',
    netWorth: '₹3.1 Cr',
    employees: 32,
    yearsInBusiness: 9,
    city: 'Surat',
    state: 'Gujarat',
    documentsSubmitted: 6,
    requirementsMet: 4,
    requirementsTotal: 8,
    personaType: 'Trader MSME Trap',
  },
  {
    id: 'B-005',
    name: 'HealthCore Innovations Ltd.',
    cin: 'U33110MH2018PLC312890',
    gstin: '27AABCH9912E1Z8',
    msme: false,
    startupIndia: true,
    complianceScore: 42,
    riskLevel: 'high',
    status: 'failed',
    turnover: '₹8.4 Cr',
    netWorth: '₹2.9 Cr',
    employees: 55,
    yearsInBusiness: 6,
    city: 'Mumbai',
    state: 'Maharashtra',
    documentsSubmitted: 7,
    requirementsMet: 3,
    requirementsTotal: 8,
    personaType: 'Cartel / Collusion',
  },
];

export const DOCUMENTS: Document[] = [
  {
    id: 'DOC-001',
    name: 'Annual_Report_FY2023-24.pdf',
    type: 'Annual Report',
    size: '4.2 MB',
    uploadedAt: '2024-11-10 09:34',
    status: 'failed',
    pages: 48,
    fieldsExtracted: 12,
    confidence: 94,
  },
  {
    id: 'DOC-002',
    name: 'GST_Registration_Certificate.pdf',
    type: 'GST Certificate',
    size: '0.8 MB',
    uploadedAt: '2024-11-10 09:35',
    status: 'verified',
    pages: 2,
    fieldsExtracted: 6,
    confidence: 99,
  },
  {
    id: 'DOC-003',
    name: 'ISO_9001_2015_Certificate.pdf',
    type: 'ISO Certificate',
    size: '1.1 MB',
    uploadedAt: '2024-11-10 09:36',
    status: 'review',
    pages: 3,
    fieldsExtracted: 8,
    confidence: 79,
  },
  {
    id: 'DOC-004',
    name: 'Work_Order_AIIMS_Delhi_2022.pdf',
    type: 'Work Order',
    size: '2.3 MB',
    uploadedAt: '2024-11-10 09:38',
    status: 'verified',
    pages: 12,
    fieldsExtracted: 9,
    confidence: 97,
  },
  {
    id: 'DOC-005',
    name: 'Company_Incorporation_Certificate.pdf',
    type: 'Incorporation Certificate',
    size: '0.6 MB',
    uploadedAt: '2024-11-10 09:39',
    status: 'verified',
    pages: 4,
    fieldsExtracted: 5,
    confidence: 99,
  },
  {
    id: 'DOC-006',
    name: 'Balance_Sheet_FY2023-24.pdf',
    type: 'Balance Sheet',
    size: '1.8 MB',
    uploadedAt: '2024-11-10 09:40',
    status: 'failed',
    pages: 18,
    fieldsExtracted: 14,
    confidence: 92,
  },
  {
    id: 'DOC-007',
    name: 'Blacklisting_Self_Declaration.pdf',
    type: 'Self Declaration',
    size: '0.3 MB',
    uploadedAt: '2024-11-10 09:41',
    status: 'verified',
    pages: 1,
    fieldsExtracted: 3,
    confidence: 99,
  },
];

export const AUDIT_TRAIL: AuditEntry[] = [
  {
    id: 'AE-001',
    timestamp: '2024-11-12 16:42:07',
    action: 'Manual Review Decision',
    actor: 'Rajesh Kumar',
    role: 'Senior Procurement Officer',
    entity: 'Bid',
    entityId: 'B-002/T-2024-0041',
    details: 'Marked as DISQUALIFIED. Reason: Annual turnover ₹7.82Cr below mandatory requirement of ₹10Cr.',
    ip: '10.0.4.12',
  },
  {
    id: 'AE-002',
    timestamp: '2024-11-12 15:18:33',
    action: 'Compliance Verification Completed',
    actor: 'Deterministic Rule Engine v2.4',
    role: 'System',
    entity: 'Bidder',
    entityId: 'B-002',
    details: '4-Stage verification completed. Score: 52/100. Stage 2 Qualification failed (Turnover shortfall -21.8%).',
    ip: 'system',
  },
  {
    id: 'AE-003',
    timestamp: '2024-11-12 14:55:21',
    action: 'Document Processing',
    actor: 'OCR & Entity Extractor',
    role: 'System',
    entity: 'Document',
    entityId: 'DOC-001',
    details: 'Annual Report FY2023-24 processed. Extracted 12 fields. Bounding box coordinates generated.',
    ip: 'system',
  },
  {
    id: 'AE-004',
    timestamp: '2024-11-12 14:22:09',
    action: 'Document Upload',
    actor: 'Vendor Portal',
    role: 'System',
    entity: 'Document',
    entityId: 'DOC-001',
    details: 'Annual_Report_FY2023-24.pdf uploaded by Medequip Technologies via GeM Portal.',
    ip: '103.21.58.9',
  },
  {
    id: 'AE-005',
    timestamp: '2024-11-12 11:08:44',
    action: 'Requirement Extraction Approved',
    actor: 'Priya Sharma',
    role: 'Procurement Officer',
    entity: 'Tender',
    entityId: 'T-2024-0041',
    details: '8 requirements extracted and approved. Baseline thresholds locked.',
    ip: '10.0.4.8',
  },
  {
    id: 'AE-006',
    timestamp: '2024-11-12 10:34:12',
    action: 'Tender Created',
    actor: 'Priya Sharma',
    role: 'Procurement Officer',
    entity: 'Tender',
    entityId: 'T-2024-0041',
    details: 'Tender NIT document uploaded. Layout-aware AI requirement extraction initiated.',
    ip: '10.0.4.8',
  },
];

export const complianceChartData = [
  { month: 'Jun', verified: 82, failed: 11, review: 7 },
  { month: 'Jul', verified: 78, failed: 14, review: 8 },
  { month: 'Aug', verified: 86, failed: 9, review: 5 },
  { month: 'Sep', verified: 80, failed: 13, review: 7 },
  { month: 'Oct', verified: 84, failed: 10, review: 6 },
  { month: 'Nov', verified: 79, failed: 12, review: 9 },
];

export const riskDistribution = [
  { name: 'Low Risk', value: 58, color: '#16a34a' },
  { name: 'Medium Risk', value: 28, color: '#d97706' },
  { name: 'High Risk', value: 14, color: '#dc2626' },
];

export const categoryData = [
  { category: 'Financial', score: 64 },
  { category: 'Technical', score: 81 },
  { category: 'Legal', score: 93 },
  { category: 'Quality', score: 72 },
  { category: 'Experience', score: 88 },
];

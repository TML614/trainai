export type FundingProfile = {
  isAvailable: boolean;
  programName: string;
  estimatedRange: string;
  confidence: 'High' | 'Medium' | 'Low';
  recommendedPath: 'reimbursement-first' | 'hybrid' | 'paid-plan';
  maxPerEmployee: number;
  maxPerCompany: number;
  eligibilityRules: string[];
  complianceSteps: string[];
  deadlines: string;
  employerResponsibilities: string[];
};

export function getFundingProfile(state: string): FundingProfile {
  const normalizedState = state.trim().toLowerCase();
  
  // High confidence, full reimbursement states
  const tier1 = ['ohio', 'massachusetts', 'texas', 'california', 'new york', 'florida', 'illinois'];
  // Medium confidence, partial or hybrid states
  const tier2 = ['pennsylvania', 'michigan', 'georgia', 'north carolina', 'new jersey', 'virginia', 'washington', 'colorado'];
  
  if (tier1.includes(normalizedState)) {
    return {
      isAvailable: true,
      programName: `${state.charAt(0).toUpperCase() + state.slice(1)} Workforce Tech Training Grant`,
      estimatedRange: '80% - 100%',
      confidence: 'High',
      recommendedPath: 'reimbursement-first',
      maxPerEmployee: 2000,
      maxPerCompany: 30000,
      eligibilityRules: ['W-2 Employees only', 'Must complete training within 6 months', 'Company must be registered in state'],
      complianceSteps: ['Submit Initial Application', 'Enroll Employees in Approved Provider', 'Complete Training Modules', 'Upload Certificates of Completion', 'Submit Reimbursement Request'],
      deadlines: 'Rolling admissions, funds replenish July 1st',
      employerResponsibilities: ['Pay upfront', 'Submit payroll documentation', 'Ensure employee completion'],
    };
  } else if (tier2.includes(normalizedState)) {
    return {
      isAvailable: true,
      programName: `${state.charAt(0).toUpperCase() + state.slice(1)} Employer Upskilling Program`,
      estimatedRange: '50% - 75%',
      confidence: 'Medium',
      recommendedPath: 'hybrid',
      maxPerEmployee: 1000,
      maxPerCompany: 15000,
      eligibilityRules: ['Full-time employees only', 'Minimum 1 year employment', 'Tech-focused roles preferred'],
      complianceSteps: ['Pre-approval Request', 'Training Execution', 'Submit Invoice & Proof of Payment'],
      deadlines: 'Quarterly application windows',
      employerResponsibilities: ['50% cost match', 'Provide time for training during work hours'],
    };
  } else {
    return {
      isAvailable: false,
      programName: 'No Active State Program',
      estimatedRange: '$0',
      confidence: 'Low',
      recommendedPath: 'paid-plan',
      maxPerEmployee: 0,
      maxPerCompany: 0,
      eligibilityRules: [],
      complianceSteps: [],
      deadlines: 'N/A',
      employerResponsibilities: ['Full payment required'],
    };
  }
}

export const PRICING_TIERS = [
  {
    id: 'tier1',
    name: 'AI Access',
    description: 'Portal access, curated learning paths, and light support.',
    price: 250,
    priceType: 'per_employee',
    duration: 'Ongoing',
    features: [
      'Portal access',
      'Upload company materials',
      'Curated learning paths',
      'Replay library',
      'Group Q&A / Office hours'
    ],
    delivery: 'AI-Avatar / On-Demand',
    bestFor: 'Getting Started'
  },
  {
    id: 'tier2',
    name: 'AI Workflow Training',
    description: 'Live training, workflow implementation, and KPI tracking.',
    price: 1200,
    priceType: 'per_employee',
    duration: '4 Weeks + Ongoing',
    features: [
      'Everything in AI Access',
      'Live training sessions (Zoom, Google Meet, FaceTime)',
      'Workflow implementation guidance',
      'Templates and systems',
      'KPI tracking setup',
      '30-day follow-up support'
    ],
    delivery: 'Virtual Live + On-Demand',
    popular: true,
    bestFor: 'Best ROI'
  },
  {
    id: 'tier3',
    name: 'AI Transformation',
    description: 'Full workflow mapping, department rollout, and leadership training.',
    price: 7500,
    priceType: 'company_level',
    duration: '8 Weeks + Ongoing',
    features: [
      'Everything in Workflow Training',
      'Full workflow mapping',
      'Department rollout',
      'Leadership training',
      'Long-term adoption tracking',
      'Live streaming (OBS/Riverside to YouTube/FB)'
    ],
    delivery: 'In-Person Workshops or Hybrid',
    bestFor: 'Full Transformation'
  }
];

export function calculateTotalPrice(tier: any, companyData: any): number {
  if (tier.priceType === 'company_level') {
    return tier.price;
  }
  
  // Estimate employee count based on range
  let count = 5; // default for 1-10
  if (companyData.employeeCount === '11-50') count = 20;
  if (companyData.employeeCount === '51-200') count = 75;
  if (companyData.employeeCount === '201+') count = 250;
  
  return tier.price * count;
}

export function recommendTier(companyData: any) {
  const size = companyData.employeeCount || '1-10';
  const budget = companyData.budget || '<$500'; 
  const painPoints = companyData.painPoints || [];
  const goals = companyData.goals || [];
  const deliveryType = companyData.deliveryType || [];
  const tools = companyData.tools || [];

  // If they want In-Person or Live Streaming, push to Tier 3
  if (deliveryType.includes('In-Person Workshops') || deliveryType.includes('Live Streaming (OBS/Riverside to IG/FB/YouTube)')) {
    return {
      tier: PRICING_TIERS[2],
      reason: "This is the best fit because your preferred delivery methods (In-Person or Live Streaming) require our comprehensive transformation package.",
      expectedOutcomes: ["Full department-by-department rollout", "Custom workflow mapping", "Leadership alignment and training"],
      roi: "Transform operations to save 15+ hours per employee per week and drive measurable revenue growth."
    };
  }

  // Small teams + low budget -> Tier 1
  if (size === '1-10' && budget === '<$500') {
    return {
      tier: PRICING_TIERS[0],
      reason: "This is the best fit for your business because it provides essential AI literacy and portal access without a large upfront commitment.",
      expectedOutcomes: ["Increased AI literacy", "Access to curated learning paths", "Self-paced skill development"],
      roi: "Save 2-3 hours per employee per week with basic AI tools."
    };
  }

  // Larger teams / multiple workflows -> Tier 3
  if (size === '51-200' || size === '201+' || budget === '$2500+') {
    return {
      tier: PRICING_TIERS[2],
      reason: "This is the best fit for your business because scaling teams require structured department rollouts, leadership training, and long-term adoption tracking to ensure ROI.",
      expectedOutcomes: ["Full department-by-department rollout", "Custom workflow mapping", "Leadership alignment and training"],
      roi: "Transform operations to save 15+ hours per employee per week and drive measurable revenue growth."
    };
  }

  // Clear pain points + moderate budget -> Tier 2 (default)
  return {
    tier: PRICING_TIERS[1],
    reason: "This is the best fit for your business because it provides live implementation guidance and KPI tracking to solve your specific pain points and maximize ROI.",
    expectedOutcomes: ["Live workflow implementation", "Custom templates and systems", "KPI tracking setup"],
    roi: "Save 5-10 hours per employee per week and see a return on investment within 30 days."
  };
}

export const demoCompanies = [
  {
    id: 'restaurant-group',
    name: 'Prime Table Concepts',
    state: 'NY',
    industry: 'Hospitality / Restaurant',
    employeeCount: '25-50',
    painPoints: ['Scheduling inefficiencies', 'Inventory waste', 'Inconsistent customer experience', 'Employee turnover'],
    goals: ['AI scheduling assistant', 'Inventory forecasting assistant', 'Review response automation', 'Hiring / screening assistant'],
    techMaturity: 'Low',
    budget: '$1000-$2500',
    preferredFormat: 'In-Person Workshop',
    recommendedTier: 'Tier 2',
    demoSummary: "For a multi-location restaurant group like Prime Table Concepts, tight margins are eaten up by scheduling inefficiencies and inventory waste. By implementing targeted AI workflows, we can automate your shift coordination and build predictive inventory models. This doesn't replace your managers—it gives them hours back each week to focus on the floor, the food, and the guest experience.",
    demoWorkflows: [
      {
        title: 'AI Scheduling Assistant',
        tools: 'ChatGPT, 7shifts',
        desc: 'Managers spend hours every week juggling shift requests and call-outs. We will implement an AI assistant that analyzes historical foot traffic, weather patterns, and staff availability to instantly generate optimized schedules, reducing labor costs and manager burnout.',
        visual: 'Historical Data + Staff Availability → AI Optimization → Published Schedule'
      },
      {
        title: 'Inventory Forecasting Assistant',
        tools: 'Claude, Excel/Sheets',
        desc: 'Food waste is a direct hit to your bottom line. We will train your kitchen managers to use AI to analyze past sales data against upcoming reservations and local events, generating highly accurate prep lists and ordering guides that minimize spoilage.',
        visual: 'Sales Data + Reservations → AI Forecasting → Optimized Prep List'
      },
      {
        title: 'Review Response Automation',
        tools: 'Zapier, OpenAI',
        desc: 'Inconsistent customer experience often shows up in online reviews, but managers rarely have time to respond thoughtfully. We will set up an automated system that drafts personalized, brand-aligned responses to Yelp and Google reviews for manager approval, protecting your online reputation.',
        visual: 'New Review → AI Drafts Response → Manager Approves → Posted Online'
      },
      {
        title: 'Hiring & Screening Assistant',
        tools: 'Make, ChatGPT',
        desc: 'High employee turnover means you are always hiring. We will build an automated screening bot that engages applicants via SMS, asks pre-qualifying questions, and automatically schedules interviews with your GMs for the best candidates, dramatically speeding up your time-to-hire.',
        visual: 'Applicant Applies → AI SMS Screening → Qualified Candidate → Interview Scheduled'
      }
    ],
    demoData: {
      adoption: 78,
      hoursSaved: 120,
      revenueImpact: 55000,
      activeWorkflows: 4
    }
  },
  {
    id: 'bank-credit-union',
    name: 'First Regional Credit Union',
    state: 'TX',
    industry: 'Finance / Banking',
    employeeCount: '100+',
    painPoints: ['Onboarding inefficiency', 'Compliance training overload', 'Manual reporting', 'Internal communication gaps'],
    goals: ['AI onboarding assistant', 'Compliance training automation', 'Internal knowledge chatbot', 'Reporting automation'],
    techMaturity: 'Medium',
    budget: '$2500+',
    preferredFormat: 'Virtual Live Training',
    recommendedTier: 'Tier 3',
    demoSummary: "For a regional institution like First Regional Credit Union, compliance and onboarding are massive operational bottlenecks. Your HR and Operations teams are buried in manual reporting and answering the same internal policy questions. We will implement secure, internal AI workflows that automate compliance tracking and provide instant knowledge access, allowing your team to focus on member experience rather than administrative overload.",
    demoWorkflows: [
      {
        title: 'AI Onboarding Assistant',
        tools: 'Claude, Zapier',
        desc: 'Onboarding new tellers and loan officers is currently a slow, manual process. We will build an interactive AI onboarding assistant that guides new hires through their first 30 days, answers policy questions instantly, and tracks their progress, cutting HR administrative time in half.',
        visual: 'New Hire Starts → AI Assistant Guides → Progress Tracked → HR Dashboard'
      },
      {
        title: 'Compliance Training Automation',
        tools: 'Make, LMS',
        desc: 'Compliance training overload leads to disengaged employees. We will implement an AI system that breaks down dense regulatory updates into bite-sized, interactive micro-learning modules delivered via Teams or Slack, ensuring higher retention and automated completion tracking.',
        visual: 'Regulatory Update → AI Micro-Learning → Delivered via Chat → Completion Logged'
      },
      {
        title: 'Internal Knowledge Chatbot',
        tools: 'Custom GPT, SharePoint',
        desc: 'Internal communication gaps cause delays in member service. We will deploy a secure, internal chatbot trained exclusively on your SOPs and product guidelines. When a teller has a complex question, they get an instant, accurate answer without waiting for a manager.',
        visual: 'Employee Question → Secure AI Search → Instant Accurate Answer → Faster Member Service'
      },
      {
        title: 'Reporting Automation',
        tools: 'ChatGPT Advanced Data Analysis',
        desc: 'Operations teams spend days compiling end-of-month reports. We will train your analysts to use AI to instantly merge data from multiple core systems, identify trends, and generate executive-ready summaries in minutes instead of days.',
        visual: 'Core System Data → AI Merging & Analysis → Trend Identification → Executive Summary'
      }
    ],
    demoData: {
      adoption: 85,
      hoursSaved: 450,
      revenueImpact: 180000,
      activeWorkflows: 4
    }
  },
  {
    id: 'hotel-group',
    name: 'Lumina Hospitality Group',
    state: 'FL',
    industry: 'Hospitality / Hotel',
    employeeCount: '51-200',
    painPoints: ['Inconsistent staff training', 'Guest experience variation', 'Scheduling gaps', 'Turnover'],
    goals: ['Onboarding automation', 'SOP training assistant', 'Guest service AI assistant', 'Shift coordination support'],
    techMaturity: 'Low',
    budget: '$1000-$2500',
    preferredFormat: 'Hybrid (Live + On-Demand)',
    recommendedTier: 'Tier 2',
    demoSummary: "For a multi-location brand like Lumina Hospitality, inconsistent staff training directly impacts guest experience and online reviews. High turnover means you are constantly retraining front desk and housekeeping staff. We will implement AI-driven SOP assistants and onboarding automation that standardize training across all properties, ensuring every guest receives a five-star experience regardless of who is on shift.",
    demoWorkflows: [
      {
        title: 'Onboarding Automation',
        tools: 'Make, ChatGPT',
        desc: 'High turnover makes onboarding a constant drain on general managers. We will build an automated SMS and email sequence that handles pre-arrival paperwork, property orientation, and basic role expectations before the new hire even steps on property.',
        visual: 'Offer Accepted → AI Onboarding Sequence → Paperwork Completed → Ready for Day 1'
      },
      {
        title: 'SOP Training Assistant',
        tools: 'Custom GPT',
        desc: 'Inconsistent staff training leads to service failures. We will create a mobile-friendly AI assistant trained on your brand standards. If a housekeeper forgets the exact setup for a VIP suite, they can ask the AI and get an instant, visual checklist.',
        visual: 'Staff Question → AI SOP Search → Instant Checklist → Standardized Service'
      },
      {
        title: 'Guest Service AI Assistant',
        tools: 'Claude, Zapier',
        desc: 'Guest experience variation hurts your TripAdvisor rankings. We will implement an AI system that monitors pre-arrival surveys and instantly flags VIPs or special requests to the front desk, while drafting personalized welcome amenities notes.',
        visual: 'Pre-Arrival Survey → AI Analysis → VIP Flagged → Personalized Welcome Drafted'
      },
      {
        title: 'Shift Coordination Support',
        tools: 'ChatGPT, Scheduling App',
        desc: 'Scheduling gaps cause chaos at the front desk. We will train your managers to use AI to quickly analyze occupancy forecasts against staff availability, automatically suggesting the optimal mix of experienced and new staff for peak check-in times.',
        visual: 'Occupancy Forecast → AI Staffing Analysis → Optimal Shift Mix → Smooth Check-in'
      }
    ],
    demoData: {
      adoption: 82,
      hoursSaved: 280,
      revenueImpact: 110000,
      activeWorkflows: 4
    }
  },
  {
    id: 'law-firm',
    name: 'Sterling & Vance Legal',
    state: 'NY',
    industry: 'Legal Services',
    employeeCount: '11-50',
    painPoints: ['Too much time spent on document review', 'Inefficient client intake', 'High paralegal turnover'],
    goals: ['Automate contract summarization', 'Streamline client onboarding', 'Improve billable hours tracking'],
    techMaturity: 'Medium',
    budget: '$500-$1000',
    preferredFormat: 'Virtual Live Training',
    recommendedTier: 'Tier 2',
    demoSummary: "For a mid-sized firm like Sterling & Vance, paralegal burnout from manual document review is a massive liability. By implementing targeted AI workflows, we can automate the initial pass of contract summarization and streamline your client intake process. This doesn't replace your legal team—it empowers them to focus on high-value, billable strategy rather than administrative overhead.",
    demoWorkflows: [
      {
        title: 'Automated Contract Summarization',
        tools: 'Claude, Zapier',
        desc: 'Paralegals currently spend hours reading boilerplate contracts. We will implement a secure, private AI workflow that instantly extracts key clauses, liabilities, and dates into a standardized brief. This reduces review time by 70% and minimizes human error during high-volume periods.',
        visual: 'PDF Contract → Claude Analysis → Extracted Clauses → Legal Brief'
      },
      {
        title: 'Intelligent Client Intake',
        tools: 'ChatGPT, Clio',
        desc: 'Your current intake process is manual and delays case starts. We will build an AI-driven intake form that automatically categorizes the case type, drafts the initial client agreement, and syncs directly to Clio, saving your team 45 minutes per new client.',
        visual: 'Client Form → AI Categorization → Draft Agreement → Clio Sync'
      }
    ],
    demoData: {
      adoption: 82,
      hoursSaved: 145,
      revenueImpact: 42500,
      activeWorkflows: 4
    }
  },
  {
    id: 'hvac',
    name: 'Apex Climate Control',
    state: 'TX',
    industry: 'Home Services / HVAC',
    employeeCount: '51-200',
    painPoints: ['Dispatch routing is manual', 'Technicians spend too much time on paperwork', 'Missed follow-up calls'],
    goals: ['Automate dispatching', 'Voice-to-text field notes', 'AI-driven customer follow-ups'],
    techMaturity: 'Low',
    budget: '$1000-$2500',
    preferredFormat: 'In-Person Workshop',
    recommendedTier: 'Tier 2',
    demoSummary: "Apex Climate Control is losing revenue to manual dispatching and delayed follow-ups. In the HVAC industry, speed to lead and technician efficiency are everything. We will train your team to use voice-to-text AI for field notes and automate your customer follow-ups, ensuring your technicians stay focused on repairs while the AI handles the paperwork.",
    demoWorkflows: [
      {
        title: 'Voice-to-Text Field Notes',
        tools: 'ChatGPT Audio, ServiceTitan',
        desc: 'Technicians hate typing notes on their phones. We will train them to use AI voice transcription that automatically formats their spoken summary into a professional service report and syncs it to ServiceTitan before they even leave the driveway.',
        visual: 'Voice Memo → AI Formatting → Professional Report → ServiceTitan'
      },
      {
        title: 'Automated Post-Service Follow-ups',
        tools: 'Make, Twilio',
        desc: 'Missed follow-ups mean missed maintenance contracts. We will set up an AI trigger that sends a personalized text message 48 hours after a service call, asking for a review and offering a seasonal maintenance plan, driving recurring revenue on autopilot.',
        visual: 'Job Completed → 48h Delay → AI Drafts SMS → Customer Receives Text'
      }
    ],
    demoData: {
      adoption: 68,
      hoursSaved: 320,
      revenueImpact: 85000,
      activeWorkflows: 3
    }
  },
  {
    id: 'real-estate',
    name: 'Elevate Realty Group',
    state: 'FL',
    industry: 'Real Estate',
    employeeCount: '1-10',
    painPoints: ['Writing property descriptions takes hours', 'Lead response time is too slow', 'Managing multiple MLS listings'],
    goals: ['AI property descriptions', 'Instant lead response bots', 'Automated market reports'],
    techMaturity: 'High',
    budget: '<$500',
    preferredFormat: 'On-Demand / AI Avatar',
    recommendedTier: 'Tier 1',
    demoSummary: "For a boutique agency like Elevate Realty, speed is your competitive advantage. Writing property descriptions and responding to late-night Zillow leads manually is costing you deals. We will implement AI workflows that instantly generate compelling listing copy and engage leads 24/7, allowing your small team to operate with the bandwidth of a massive brokerage.",
    demoWorkflows: [
      {
        title: 'Instant Property Descriptions',
        tools: 'ChatGPT, Canva',
        desc: 'Stop staring at a blank page. We will build a custom prompt system where agents input basic property specs (beds, baths, style) and instantly receive SEO-optimized listing copy, social media captions, and email blast text in your brand voice.',
        visual: 'Property Specs → Custom AI Prompt → Formatted Listing → MLS & Social'
      },
      {
        title: '24/7 Lead Response Agent',
        tools: 'Zapier, OpenAI',
        desc: 'Leads go cold in minutes. We will deploy an AI SMS agent that instantly responds to new inquiries, answers basic questions about the property, and attempts to schedule a viewing directly on your calendar, even while you sleep.',
        visual: 'New Lead → AI SMS Agent → Qualifies Lead → Books Calendar'
      }
    ],
    demoData: {
      adoption: 95,
      hoursSaved: 85,
      revenueImpact: 120000,
      activeWorkflows: 5
    }
  },
  {
    id: 'manufacturing',
    name: 'Precision Forge Mfg',
    state: 'OH',
    industry: 'Manufacturing',
    employeeCount: '201-500',
    painPoints: ['Supply chain forecasting is inaccurate', 'Quality control relies on manual checks', 'Siloed department data'],
    goals: ['Predictive maintenance models', 'AI visual quality inspection', 'Unified data dashboards'],
    techMaturity: 'Medium',
    budget: '$2500+',
    preferredFormat: 'Hybrid (Live + On-Demand)',
    recommendedTier: 'Tier 3',
    demoSummary: "At Precision Forge's scale, minor inefficiencies in the supply chain or quality control compound into massive revenue leaks. We will train your operations team to leverage AI for predictive data analysis, moving your facility from a reactive posture to a proactive, data-driven operation that anticipates delays before they happen.",
    demoWorkflows: [
      {
        title: 'Predictive Supply Chain Analysis',
        tools: 'ChatGPT Advanced Data Analysis',
        desc: 'Your team currently relies on static spreadsheets. We will train them to feed historical vendor data into AI to identify hidden patterns, predict likely shipment delays, and automatically suggest alternative sourcing strategies before production is impacted.',
        visual: 'Vendor Data → AI Pattern Recognition → Delay Prediction → Sourcing Alert'
      },
      {
        title: 'Automated Shift Reporting',
        tools: 'Make, Microsoft Teams',
        desc: 'Shift handovers are inconsistent. We will implement an automated system that synthesizes production data, flags anomalies, and generates a concise, actionable summary delivered to the management Teams channel at the end of every shift.',
        visual: 'Raw Shift Data → AI Synthesis → Formatted Summary → Teams Channel'
      }
    ],
    demoData: {
      adoption: 54,
      hoursSaved: 640,
      revenueImpact: 215000,
      activeWorkflows: 6
    }
  },
  {
    id: 'medical',
    name: 'Crescent Valley Pediatrics',
    state: 'CA',
    industry: 'Healthcare',
    employeeCount: '11-50',
    painPoints: ['EHR data entry is burning out doctors', 'Patient scheduling is a mess', 'Insurance claim denials'],
    goals: ['AI medical scribes', 'Automated appointment reminders', 'Claim pre-screening'],
    techMaturity: 'Low',
    budget: '$500-$1000',
    preferredFormat: 'Virtual Live Training',
    recommendedTier: 'Tier 2',
    demoSummary: "Physician burnout from EHR data entry is the biggest threat to Crescent Valley Pediatrics. By implementing HIPAA-compliant AI medical scribes and automating your insurance pre-screening, we can reclaim up to 2 hours per day for your doctors, allowing them to focus entirely on patient care rather than administrative screens.",
    demoWorkflows: [
      {
        title: 'Ambient AI Medical Scribe',
        tools: 'Freed AI / Nabla',
        desc: 'Doctors spend hours typing notes after hours. We will train your staff to use ambient AI scribes that securely listen to patient visits and automatically generate structured SOAP notes ready for EHR review, saving 2+ hours daily per provider.',
        visual: 'Patient Visit → Ambient AI Listening → SOAP Note Generated → EHR Review'
      },
      {
        title: 'Insurance Claim Pre-Screening',
        tools: 'Claude, Zapier',
        desc: 'Claim denials cost you time and money. We will build a workflow that uses AI to cross-reference proposed billing codes against patient insurance rules before submission, flagging likely denials so your billing team can fix them proactively.',
        visual: 'Proposed Claim → AI Rule Check → Flag Anomalies → Clean Submission'
      }
    ],
    demoData: {
      adoption: 88,
      hoursSaved: 210,
      revenueImpact: 65000,
      activeWorkflows: 3
    }
  },
  {
    id: 'marketing',
    name: 'Velocity Growth Agency',
    state: 'IL',
    industry: 'Marketing & Advertising',
    employeeCount: '11-50',
    painPoints: ['Content creation is bottlenecked', 'Ad copy testing is manual', 'Reporting takes days'],
    goals: ['AI content generation at scale', 'Automated A/B testing', 'Real-time client reporting dashboards'],
    techMaturity: 'High',
    budget: '$1000-$2500',
    preferredFormat: 'Virtual Live Training',
    recommendedTier: 'Tier 2',
    demoSummary: "For an agency like Velocity Growth, margins depend on output efficiency. Your team is spending too much time on manual reporting and initial content drafts. We will implement an AI content engine that scales your creative output 10x and automates client reporting, allowing your strategists to manage more accounts without burning out.",
    demoWorkflows: [
      {
        title: 'Omnichannel Content Engine',
        tools: 'Claude, Make',
        desc: 'Stop creating content from scratch for every platform. We will build a system where your team inputs a single core concept (like a podcast transcript), and AI automatically generates a blog post, 5 LinkedIn posts, and an email newsletter, all in your client\'s specific brand voice.',
        visual: 'Core Asset → AI Brand Voice Engine → Multi-Platform Copy → Scheduling'
      },
      {
        title: 'Automated Client Reporting',
        tools: 'Zapier, ChatGPT',
        desc: 'End-of-month reporting takes days of manual data pulling. We will automate the extraction of metrics from Meta and Google Ads, use AI to write a natural-language summary of the performance, and deliver a polished report to the client inbox automatically.',
        visual: 'Ad Platforms → Data Extraction → AI Performance Summary → Client Email'
      }
    ],
    demoData: {
      adoption: 92,
      hoursSaved: 180,
      revenueImpact: 95000,
      activeWorkflows: 8
    }
  }
];

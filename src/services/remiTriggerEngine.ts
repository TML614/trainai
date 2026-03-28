export type SignalMetrics = {
  momentum: number; // 0-100
  risk: number; // 0-100
  engagement: number; // 0-100
  sentiment: number; // 0-100
  yield: number; // 1.0x - 5.0x
};

export type PriorityLevel = 'low' | 'medium' | 'high';
export type VideoType = 'onboarding' | 'intervention' | 'optimization' | 'reinforcement';

export interface EmployeeContext {
  name: string;
  role: string;
  company: string;
}

export interface TriggerRule {
  id: string;
  name: string;
  condition: (current: SignalMetrics, previous: SignalMetrics) => boolean;
  priority: PriorityLevel;
  videoType: VideoType;
  reasoning: string;
  scriptTemplate: string;
}

export const remiTriggerRules: TriggerRule[] = [
  {
    id: 'trg_onboarding_stall',
    name: 'Onboarding Stall',
    condition: (current, previous) => current.engagement < 30 && current.momentum < 20,
    priority: 'medium',
    videoType: 'onboarding',
    reasoning: 'Employee has low initial engagement and momentum, indicating they are stuck in the onboarding phase.',
    scriptTemplate: "Hi {{name}}, welcome to the team at {{company}}! I noticed you haven't fully dived into the new AI workflows for your role as a {{role}}. It can be overwhelming at first. Let's take 3 minutes to walk through your first quick win..."
  },
  {
    id: 'trg_momentum_drop',
    name: 'Momentum Crash Detected',
    condition: (current, previous) => current.momentum < previous.momentum * 0.85,
    priority: 'high',
    videoType: 'intervention',
    reasoning: 'A sudden drop in momentum (>15%) indicates a workflow blocker, tool fatigue, or a knowledge gap that needs immediate unblocking.',
    scriptTemplate: "Hey {{name}}, I noticed your workflow momentum dipped this week. Usually, this happens when a new AI tool feels clunky for a {{role}}. Let's look at a 2-minute shortcut to automate that specific bottleneck..."
  },
  {
    id: 'trg_risk_escalation',
    name: 'Risk Threshold Exceeded',
    condition: (current, previous) => current.risk > 65 && previous.risk <= 65,
    priority: 'high',
    videoType: 'intervention',
    reasoning: 'High risk indicates potential compliance issues, shadow IT usage, or complete disengagement that threatens ROI.',
    scriptTemplate: "Hi {{name}}, we need to do a quick realignment on data security for {{company}}. I'm seeing some patterns that might put your work at risk. Here is the approved way to handle client data with our AI tools..."
  },
  {
    id: 'trg_high_performer_plateau',
    name: 'High Performer Plateau',
    condition: (current, previous) => current.yield >= 3.0 && Math.abs(current.momentum - previous.momentum) < 2,
    priority: 'low',
    videoType: 'optimization',
    reasoning: 'The user has mastered the basics and is highly productive, but they\'ve stopped exploring new capabilities. They need advanced inspiration.',
    scriptTemplate: "You're in the top 10% for productivity right now—incredible work, {{name}}. Since you've mastered the basics of being a {{role}}, I want to show you an advanced 'agentic' workflow that top performers use to 10x their output..."
  },
  {
    id: 'trg_sentiment_breakthrough',
    name: 'Sentiment Breakthrough',
    condition: (current, previous) => current.sentiment > 80 && previous.sentiment <= 80,
    priority: 'low',
    videoType: 'reinforcement',
    reasoning: 'The user just had an "aha!" moment with the AI tools. Reinforce this positive behavior immediately.',
    scriptTemplate: "I saw that the new workflow is really clicking for you, {{name}}! That's the exact 'aha' moment we look for at {{company}}. To build on that, here's one pro-tip to make that specific task even faster..."
  }
];

export interface TriggeredCoaching {
  id: string;
  ruleId: string;
  name: string;
  priority: PriorityLevel;
  videoType: VideoType;
  reasoning: string;
  script: string;
  timestamp: string;
  employeeContext: EmployeeContext;
  status: 'pending_review' | 'generating' | 'delivered' | 'watched';
}

export function generateScript(template: string, context: EmployeeContext): string {
  return template
    .replace(/{{name}}/g, context.name)
    .replace(/{{role}}/g, context.role)
    .replace(/{{company}}/g, context.company);
}

export function evaluateTriggers(
  context: EmployeeContext,
  current: SignalMetrics,
  previous: SignalMetrics
): TriggeredCoaching[] {
  const triggered: TriggeredCoaching[] = [];
  
  for (const rule of remiTriggerRules) {
    if (rule.condition(current, previous)) {
      triggered.push({
        id: `coach_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ruleId: rule.id,
        name: rule.name,
        priority: rule.priority,
        videoType: rule.videoType,
        reasoning: rule.reasoning,
        script: generateScript(rule.scriptTemplate, context),
        timestamp: new Date().toISOString(),
        employeeContext: context,
        status: 'pending_review'
      });
    }
  }
  
  return triggered;
}

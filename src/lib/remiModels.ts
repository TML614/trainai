export interface Profile {
  id: string;
  company_id: string;
  name: string;
  role: string;
  department: string;
  avatar_url?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  duration_minutes: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface WorkflowPlaybook {
  id: string;
  title: string;
  description: string;
  steps: string[];
}

export interface SignalSnapshot {
  id: string;
  profile_id: string;
  timestamp: string;
  momentum_idx: number;
  risk_lvl: number;
  engage_rt: number;
  sentiment: number;
  strength: number;
  yield_est: number;
}

export interface Catalyst {
  id: string;
  profile_id: string;
  timestamp: string;
  type: 'positive' | 'neutral' | 'negative';
  title: string;
  description: string;
}

export interface CoachingTrigger {
  id: string;
  trigger_key: 'momentum_drop_15' | 'risk_above_70' | 'yield_low_high_activity' | 'plateau_high_performer' | 'activation_stall';
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface CoachingRecommendation {
  id: string;
  profile_id: string;
  trigger_id: string;
  timestamp: string;
  status: 'pending' | 'actioned' | 'dismissed';
  recommendation_type: 'training' | 'workflow' | 'manager_action' | 'video_coaching';
  title: string;
  description: string;
  action_target_id?: string; // ID of the training module, playbook, or video
}

export interface VideoAsset {
  id: string;
  title: string;
  url: string;
  duration: string;
  type: 'intervention' | 'reinforcement' | 'optimization' | 'onboarding';
}

// Mock Data
export const MOCK_RECOMMENDATIONS: CoachingRecommendation[] = [
  {
    id: 'rec_1',
    profile_id: 'prof_1',
    trigger_id: 'trig_momentum_drop',
    timestamp: new Date().toISOString(),
    status: 'pending',
    recommendation_type: 'training',
    title: 'Assign: Advanced Objection Handling',
    description: 'Momentum dropped 15% in the last 7 days. This module addresses recent stall patterns in the negotiation phase.',
    action_target_id: 'mod_obj_handling'
  },
  {
    id: 'rec_2',
    profile_id: 'prof_2',
    trigger_id: 'trig_plateau',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    status: 'pending',
    recommendation_type: 'workflow',
    title: 'Deploy: Enterprise Deal Playbook',
    description: 'High performer plateau detected. Introduce advanced agentic workflows to increase yield.',
    action_target_id: 'playbook_ent_deals'
  },
  {
    id: 'rec_3',
    profile_id: 'prof_3',
    trigger_id: 'trig_risk_high',
    timestamp: new Date(Date.now() - 172800000).toISOString(),
    status: 'pending',
    recommendation_type: 'manager_action',
    title: 'Schedule 1:1 Alignment Sync',
    description: 'Risk level exceeded 70. Engagement is low. A direct manager check-in is highly recommended before assigning further training.',
  },
  {
    id: 'rec_4',
    profile_id: 'prof_4',
    trigger_id: 'trig_yield_low',
    timestamp: new Date().toISOString(),
    status: 'pending',
    recommendation_type: 'video_coaching',
    title: 'Send AI Coaching: Pipeline Optimization',
    description: 'High activity but low yield. Send a personalized AI video to recalibrate effort toward high-value activities.',
    action_target_id: 'vid_pipeline_opt'
  }
];

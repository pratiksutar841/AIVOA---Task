export interface HCP {
  id: string;
  name: string;
  specialty: string;
  location: string;
  avatar?: string;
  lastInteraction?: string;
  interactionCount: number;
}

export interface Interaction {
  id: string;
  hcpId: string;
  date: string;
  type: 'In-person' | 'Virtual' | 'Email' | 'Phone';
  summary: string;
  topicsDiscussed: string[];
  actionsAgreedUpon: string[];
  productsMentioned: string[];
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
}

export type Message = {
  role: 'user' | 'assistant';
  content: string;
  id: string;
};
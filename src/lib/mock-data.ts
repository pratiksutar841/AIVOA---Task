import { HCP, Interaction } from './types';

export const mockHCPs: HCP[] = [
  {
    id: 'hcp-1',
    name: 'Dr. Sarah Smith',
    specialty: 'Oncology',
    location: 'Central Hospital',
    avatar: 'https://picsum.photos/seed/hcp1/100/100',
    lastInteraction: '2023-11-20',
    interactionCount: 12,
  },
  {
    id: 'hcp-2',
    name: 'Dr. James Wilson',
    specialty: 'Cardiology',
    location: 'Wilson Heart Clinic',
    avatar: 'https://picsum.photos/seed/hcp2/100/100',
    lastInteraction: '2023-12-05',
    interactionCount: 8,
  },
  {
    id: 'hcp-3',
    name: 'Dr. Emily Chen',
    specialty: 'Endocrinology',
    location: 'City Health Center',
    avatar: 'https://picsum.photos/seed/hcp3/100/100',
    lastInteraction: '2024-01-10',
    interactionCount: 5,
  },
  {
    id: 'hcp-4',
    name: 'Dr. Michael Brown',
    specialty: 'Neurology',
    location: 'Metropolis Neurology',
    avatar: 'https://picsum.photos/seed/hcp4/100/100',
    lastInteraction: '2024-02-15',
    interactionCount: 15,
  },
];

export const mockInteractions: Interaction[] = [
  {
    id: 'int-1',
    hcpId: 'hcp-1',
    date: '2023-11-20',
    type: 'In-person',
    summary: 'Discussed new data for Oncolux-4. Dr. Smith was interested in the safety profile.',
    topicsDiscussed: ['Safety Profile', 'Oncolux-4', 'Clinical Data'],
    actionsAgreedUpon: ['Send safety data sheet', 'Follow up on patient case'],
    productsMentioned: ['Oncolux-4'],
    sentiment: 'Positive',
  },
  {
    id: 'int-2',
    hcpId: 'hcp-2',
    date: '2023-12-05',
    type: 'Virtual',
    summary: 'Brief check-in regarding CardiaGuard adoption. Dr. Wilson mentioned cost concerns.',
    topicsDiscussed: ['CardiaGuard Adoption', 'Pricing'],
    actionsAgreedUpon: ['Provide pricing comparison'],
    productsMentioned: ['CardiaGuard'],
    sentiment: 'Neutral',
  },
];
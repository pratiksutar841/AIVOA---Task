import { config } from 'dotenv';
config();

import '@/ai/flows/generate-hcp-interaction-brief.ts';
import '@/ai/flows/suggest-follow-up-actions.ts';
import '@/ai/flows/draft-hcp-follow-up-email.ts';
import '@/ai/flows/log-hcp-interaction-via-chat.ts';
import '@/ai/flows/edit-hcp-interaction-with-ai.ts';
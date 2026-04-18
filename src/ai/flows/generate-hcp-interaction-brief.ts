'use server';
/**
 * @fileOverview A flow to generate a brief summary of an HCP's past interactions.
 *
 * - generateHCPInteractionBrief - A function that handles the generation of the HCP interaction brief.
 * - GenerateHCPInteractionBriefInput - The input type for the generateHCPInteractionBrief function.
 * - GenerateHCPInteractionBriefOutput - The return type for the generateHCPInteractionBrief function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateHCPInteractionBriefInputSchema = z.object({
  hcpId: z.string().describe('The unique identifier for the Healthcare Professional.'),
  interactionSummaries: z.array(z.string()).describe('A list of summarized past interactions with the HCP. Each string should be a concise summary of one interaction.'),
});
export type GenerateHCPInteractionBriefInput = z.infer<typeof GenerateHCPInteractionBriefInputSchema>;

const GenerateHCPInteractionBriefOutputSchema = z.object({
  brief: z.string().describe('An AI-generated brief summarizing key discussion points, commitments, and overall relationship history with the HCP.'),
});
export type GenerateHCPInteractionBriefOutput = z.infer<typeof GenerateHCPInteractionBriefOutputSchema>;

export async function generateHCPInteractionBrief(input: GenerateHCPInteractionBriefInput): Promise<GenerateHCPInteractionBriefOutput> {
  return generateHCPInteractionBriefFlow(input);
}

const generateHCPInteractionBriefPrompt = ai.definePrompt({
  name: 'generateHCPInteractionBriefPrompt',
  input: { schema: GenerateHCPInteractionBriefInputSchema },
  output: { schema: GenerateHCPInteractionBriefOutputSchema },
  prompt: `You are an AI assistant designed to help field representatives prepare for meetings with Healthcare Professionals (HCPs).

Your task is to review a list of past interaction summaries for a specific HCP and generate a concise brief. This brief should highlight:
- Key discussion points from previous interactions.
- Any commitments made by either the field rep or the HCP.
- An overview of the overall relationship history and sentiment.

The goal is to provide a quick and informative summary that helps the field rep understand the HCP's background and previous engagements to better prepare for an upcoming meeting.

HCP ID: {{{hcpId}}}

Past Interaction Summaries:
{{#each interactionSummaries}}
- {{{this}}}
{{/each}}

Generate the brief in a professional and easy-to-read format. Focus on actionable insights and important contextual information.`,
});

const generateHCPInteractionBriefFlow = ai.defineFlow(
  {
    name: 'generateHCPInteractionBriefFlow',
    inputSchema: GenerateHCPInteractionBriefInputSchema,
    outputSchema: GenerateHCPInteractionBriefOutputSchema,
  },
  async (input) => {
    const { output } = await generateHCPInteractionBriefPrompt(input);
    return output!;
  }
);

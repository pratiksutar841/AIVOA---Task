'use server';
/**
 * @fileOverview An AI agent that suggests follow-up actions based on an HCP interaction.
 *
 * - suggestFollowUpActions - A function that handles the suggestion of follow-up actions.
 * - SuggestFollowUpActionsInput - The input type for the suggestFollowUpActions function.
 * - SuggestFollowUpActionsOutput - The return type for the suggestFollowUpActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFollowUpActionsInputSchema = z.object({
  interactionContent: z.string().describe('The detailed content of the HCP interaction conversation.'),
});
export type SuggestFollowUpActionsInput = z.infer<typeof SuggestFollowUpActionsInputSchema>;

const SuggestFollowUpActionsOutputSchema = z.object({
  followUpActions: z.array(z.string()).describe('A list of suggested follow-up actions or tasks based on the interaction content.'),
});
export type SuggestFollowUpActionsOutput = z.infer<typeof SuggestFollowUpActionsOutputSchema>;

const suggestFollowUpActionsPrompt = ai.definePrompt({
  name: 'suggestFollowUpActionsPrompt',
  input: {schema: SuggestFollowUpActionsInputSchema},
  output: {schema: SuggestFollowUpActionsOutputSchema},
  prompt: `Based on the following healthcare professional (HCP) interaction content, suggest relevant and actionable follow-up actions or tasks. These suggestions should help a field representative maintain engagement and ensure important next steps are not missed.

Interaction Content:
{{{interactionContent}}}

Provide the suggestions as a JSON array of strings. Each string should be a concise follow-up action.`,
});

const suggestFollowUpActionsFlow = ai.defineFlow(
  {
    name: 'suggestFollowUpActionsFlow',
    inputSchema: SuggestFollowUpActionsInputSchema,
    outputSchema: SuggestFollowUpActionsOutputSchema,
  },
  async (input) => {
    const {output} = await suggestFollowUpActionsPrompt(input);
    return output!;
  }
);

export async function suggestFollowUpActions(input: SuggestFollowUpActionsInput): Promise<SuggestFollowUpActionsOutput> {
  return suggestFollowUpActionsFlow(input);
}

'use server';
/**
 * @fileOverview A flow to draft a personalized follow-up email to an HCP.
 *
 * - draftHcpFollowUpEmail - A function that drafts a follow-up email.
 * - DraftHcpFollowUpEmailInput - The input type for the draftHcpFollowUpEmail function.
 * - DraftHcpFollowUpEmailOutput - The return type for the draftHcpFollowUpEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftHcpFollowUpEmailInputSchema = z.object({
  hcpName: z.string().describe('The name of the Healthcare Professional (HCP).'),
  interactionSummary: z.string().describe('A summary of the recent interaction with the HCP.'),
  representativeName: z.string().describe('The name of the field representative drafting the email.'),
  callToAction: z.string().optional().describe('An optional specific action the representative wants the HCP to take.'),
  additionalContext: z.string().optional().describe('Any additional context or information to include in the email.'),
});
export type DraftHcpFollowUpEmailInput = z.infer<typeof DraftHcpFollowUpEmailInputSchema>;

const DraftHcpFollowUpEmailOutputSchema = z.object({
  subject: z.string().describe('The subject line of the follow-up email.'),
  body: z.string().describe('The main body content of the follow-up email.'),
});
export type DraftHcpFollowUpEmailOutput = z.infer<typeof DraftHcpFollowUpEmailOutputSchema>;

export async function draftHcpFollowUpEmail(input: DraftHcpFollowUpEmailInput): Promise<DraftHcpFollowUpEmailOutput> {
  return draftHcpFollowUpEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'draftHcpFollowUpEmailPrompt',
  input: {schema: DraftHcpFollowUpEmailInputSchema},
  output: {schema: DraftHcpFollowUpEmailOutputSchema},
  prompt: `You are a professional field representative drafting a personalized follow-up email to a Healthcare Professional (HCP) after a recent interaction.
Your goal is to create a polite, concise, and relevant email.
The email should have a clear subject line and a professional body.

Here are the details for drafting the email:
HCP Name: {{{hcpName}}}
Summary of Interaction: {{{interactionSummary}}}
Your Name (Field Representative): {{{representativeName}}}

{{#if callToAction}}
A specific action you want the HCP to consider: {{{callToAction}}}
{{/if}}

{{#if additionalContext}}
Additional important context to consider: {{{additionalContext}}}
{{/if}}

Based on the above, please generate a subject line and the email body.`,
});

const draftHcpFollowUpEmailFlow = ai.defineFlow(
  {
    name: 'draftHcpFollowUpEmailFlow',
    inputSchema: DraftHcpFollowUpEmailInputSchema,
    outputSchema: DraftHcpFollowUpEmailOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

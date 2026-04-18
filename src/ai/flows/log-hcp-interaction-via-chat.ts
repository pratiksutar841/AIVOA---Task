'use server';
/**
 * @fileOverview A Genkit flow for logging HCP interactions via a conversational chat interface.
 *
 * - logHCPInteractionViaChat - A function that processes conversational input to log HCP interactions.
 * - LogHCPInteractionViaChatInput - The input type for the logHCPInteractionViaChat function.
 * - LogHCPInteractionViaChatOutput - The return type for the logHCPInteractionViaChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LogHCPInteractionViaChatInputSchema = z.object({
  conversation: z.string().describe('The full chat dialogue or conversation between the field representative and the AI agent regarding the HCP interaction.'),
});
export type LogHCPInteractionViaChatInput = z.infer<typeof LogHCPInteractionViaChatInputSchema>;

const LogHCPInteractionViaChatOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the HCP interaction.'),
  topicsDiscussed: z.array(z.string()).describe('A list of key topics discussed during the interaction.'),
  actionsAgreedUpon: z.array(z.string()).describe('A list of actions or follow-ups agreed upon during the interaction.'),
  productsMentioned: z.array(z.string()).describe('A list of products or pharmaceuticals mentioned during the interaction.'),
});
export type LogHCPInteractionViaChatOutput = z.infer<typeof LogHCPInteractionViaChatOutputSchema>;

const logHCPInteractionViaChatPrompt = ai.definePrompt({
  name: 'logHCPInteractionViaChatPrompt',
  input: { schema: LogHCPInteractionViaChatInputSchema },
  output: { schema: LogHCPInteractionViaChatOutputSchema },
  prompt: `You are an AI assistant for a CRM system, specializing in logging interactions with Healthcare Professionals (HCPs).
Your task is to analyze the provided conversation from a field representative and extract key information into a structured JSON format.
Summarize the entire interaction, identify all distinct topics discussed, list any actions agreed upon by either party, and note any specific products or pharmaceuticals that were mentioned.

Conversation:
{{{conversation}}}`,
});

const logHCPInteractionViaChatFlow = ai.defineFlow(
  {
    name: 'logHCPInteractionViaChatFlow',
    inputSchema: LogHCPInteractionViaChatInputSchema,
    outputSchema: LogHCPInteractionViaChatOutputSchema,
  },
  async (input) => {
    const { output } = await logHCPInteractionViaChatPrompt(input);
    if (!output) {
      throw new Error('Failed to generate structured output from the conversation.');
    }
    return output;
  }
);

export async function logHCPInteractionViaChat(input: LogHCPInteractionViaChatInput): Promise<LogHCPInteractionViaChatOutput> {
  return logHCPInteractionViaChatFlow(input);
}

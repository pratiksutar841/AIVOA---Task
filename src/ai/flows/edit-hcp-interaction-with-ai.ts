'use server';
/**
 * @fileOverview A Genkit flow for editing Healthcare Professional (HCP) interactions via an AI agent.
 *
 * - editHCPInteractionWithAI - A function that handles the AI-guided editing of HCP interactions.
 * - EditHCPInteractionInput - The input type for the editHCPInteractionWithAI function.
 * - EditHCPInteractionOutput - The return type for the editHCPInteractionWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EditHCPInteractionInputSchema = z.object({
  interactionId: z.string().describe('The unique identifier of the HCP interaction to be edited.'),
  currentInteractionDetails: z
    .string()
    .describe('The current details of the HCP interaction in a natural language format.'),
  editInstruction: z
    .string()
    .describe('The natural language instruction from the user on how to modify the interaction.'),
});
export type EditHCPInteractionInput = z.infer<typeof EditHCPInteractionInputSchema>;

const EditHCPInteractionOutputSchema = z.object({
  interactionId: z.string().describe('The unique identifier of the edited HCP interaction.'),
  updatedInteractionDetails: z
    .string()
    .describe('The updated details of the HCP interaction after applying the edit instruction.'),
  summaryOfChanges: z.string().describe('A brief summary of the changes made to the interaction.'),
  successful: z
    .boolean()
    .describe('True if the interaction was successfully edited, false otherwise.'),
});
export type EditHCPInteractionOutput = z.infer<typeof EditHCPInteractionOutputSchema>;

export async function editHCPInteractionWithAI(
  input: EditHCPInteractionInput
): Promise<EditHCPInteractionOutput> {
  return editHCPInteractionWithAIFlow(input);
}

const editHCPInteractionPrompt = ai.definePrompt({
  name: 'editHCPInteractionPrompt',
  input: {schema: EditHCPInteractionInputSchema},
  output: {schema: EditHCPInteractionOutputSchema},
  prompt: `You are an AI assistant designed to help field representatives quickly and accurately update details of Healthcare Professional (HCP) interactions.\nYour goal is to modify an existing interaction based on the user's specific instructions.\n\nOriginal HCP Interaction Details:\n{{{currentInteractionDetails}}}\n\nUser's Edit Instruction:\n{{{editInstruction}}}\n\nCarefully apply the user's edit instruction to the original interaction details.\nIf the instruction requires adding new information, integrate it seamlessly.\nIf the instruction requires removing or changing existing information, make the appropriate adjustments.\nEnsure the updated interaction details are coherent and reflect the changes accurately.\nProvide a concise summary of the modifications you have made.\nAlways set 'successful' to true if you are able to process the request and provide updated details, otherwise false.\nMake sure to return the 'interactionId' from the input as part of the output.`,
});

const editHCPInteractionWithAIFlow = ai.defineFlow(
  {
    name: 'editHCPInteractionWithAIFlow',
    inputSchema: EditHCPInteractionInputSchema,
    outputSchema: EditHCPInteractionOutputSchema,
  },
  async input => {
    // In a real application, you might fetch the actual interaction details from a database
    // using input.interactionId before passing it to the prompt.
    // For this assignment, we assume currentInteractionDetails is already provided in the input for simplicity.

    const {output} = await editHCPInteractionPrompt(input);

    if (!output) {
      // Fallback in case the LLM does not return a structured output matching the schema.
      return {
        interactionId: input.interactionId,
        updatedInteractionDetails: input.currentInteractionDetails, // Return original if processing fails
        summaryOfChanges: 'Failed to apply changes due to an AI processing error.',
        successful: false,
      };
    }
    return output;
  }
);

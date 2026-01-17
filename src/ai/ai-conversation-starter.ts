'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest follow-up questions or topics based on a couple's answers to foster discussion.
 *
 * - suggestFollowUp - A function that takes the couple's answers and suggests follow-up questions or topics.
 * - SuggestFollowUpInput - The input type for the suggestFollowUp function.
 * - SuggestFollowUpOutput - The return type for the suggestFollowUp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFollowUpInputSchema = z.object({
  question: z.string().describe('The question that was asked.'),
  partner1Answer: z.string().describe('The first partner’s answer to the question.'),
  partner2Answer: z.string().describe('The second partner’s answer to the question.'),
});
export type SuggestFollowUpInput = z.infer<typeof SuggestFollowUpInputSchema>;

const SuggestFollowUpOutputSchema = z.object({
  followUpSuggestions: z.array(z.string()).describe('A list of follow-up questions or topics to continue the conversation.'),
});
export type SuggestFollowUpOutput = z.infer<typeof SuggestFollowUpOutputSchema>;

export async function suggestFollowUp(input: SuggestFollowUpInput): Promise<SuggestFollowUpOutput> {
  return suggestFollowUpFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFollowUpPrompt',
  input: {schema: SuggestFollowUpInputSchema},
  output: {schema: SuggestFollowUpOutputSchema},
  prompt: `You are an AI assistant designed to help couples deepen their understanding of each other.

  Based on the question and the couple's answers, suggest three follow-up questions or topics that could help them continue the conversation and explore the topic further. Focus on open-ended questions that encourage reflection and sharing.

  Question: {{{question}}}
  Partner 1's Answer: {{{partner1Answer}}}
  Partner 2's Answer: {{{partner2Answer}}}

  Follow-up Suggestions:
  `,
});

const suggestFollowUpFlow = ai.defineFlow(
  {
    name: 'suggestFollowUpFlow',
    inputSchema: SuggestFollowUpInputSchema,
    outputSchema: SuggestFollowUpOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

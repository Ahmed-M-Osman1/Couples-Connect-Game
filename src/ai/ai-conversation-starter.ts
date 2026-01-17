'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest follow-up questions or topics based on a question to foster discussion.
 *
 * - suggestFollowUp - A function that takes a question and suggests follow-up questions or topics.
 * - SuggestFollowUpInput - The input type for the suggestFollowUp function.
 * - SuggestFollowUpOutput - The return type for the suggestFollowUp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFollowUpInputSchema = z.object({
  question: z.string().describe('The question that was asked.'),
  language: z.enum(['en', 'ar']).describe('The language for the suggestion.'),
});
export type SuggestFollowUpInput = z.infer<typeof SuggestFollowUpInputSchema>;

const SuggestFollowUpOutputSchema = z.object({
  followUpSuggestions: z.array(z.string()).describe('A list of 1-3 follow-up questions or topics to continue the conversation.'),
});
export type SuggestFollowUpOutput = z.infer<typeof SuggestFollowUpOutputSchema>;

export async function suggestFollowUp(input: SuggestFollowUpInput): Promise<SuggestFollowUpOutput> {
  return suggestFollowUpFlow(input);
}

const suggestFollowUpFlow = ai.defineFlow(
  {
    name: 'suggestFollowUpFlow',
    inputSchema: SuggestFollowUpInputSchema,
    outputSchema: SuggestFollowUpOutputSchema,
  },
  async (input) => {
    const prompts = {
      en: `You are an intelligent assistant designed to help couples deepen their understanding of each other.
Based on the question asked, suggest one to three follow-up questions or topics that can help them continue the conversation and explore the topic more deeply. Focus on open-ended questions that encourage reflection and sharing. The response should be in English.
The question was: "${input.question}"`,
      ar: `أنت مساعد ذكي مصمم لمساعدة الأزواج على تعميق فهمهم لبعضهم البعض.
استنادًا إلى السؤال المطروح، اقترح من سؤال إلى ثلاثة أسئلة أو مواضيع متابعة يمكن أن تساعدهم في مواصلة المحادثة واستكشاف الموضوع بشكل أعمق. ركز على الأسئلة المفتوحة التي تشجع على التفكير والمشاركة. يجب أن تكون الإجابة باللغة العربية.
السؤال كان: "${input.question}"`,
    };

    const response = await ai.generate({
      prompt: prompts[input.language],
      output: { schema: SuggestFollowUpOutputSchema },
    });
    
    return response.output!;
  }
);

"use server";

import { suggestFollowUp } from "@/ai/ai-conversation-starter";

export async function getConversationStarter(
    question: string,
    language: 'en' | 'ar'
): Promise<{ suggestion: string | null; error: string | null; }> {
  console.log("Generating conversation starter for:", question, "in", language);
  try {
    const result = await suggestFollowUp({ question, language });
    
    if (result.followUpSuggestions && result.followUpSuggestions.length > 0) {
      // Pick a random suggestion from the list returned by the AI.
      const suggestion = result.followUpSuggestions[Math.floor(Math.random() * result.followUpSuggestions.length)];
      return { suggestion, error: null };
    }
    
    // Fallback if the AI returns an empty list
    return { suggestion: null, error: "Sorry, I couldn't think of a follow-up right now." };

  } catch (error) {
    console.error("Error generating conversation starter:", error);
    return { suggestion: null, error: "Sorry, I couldn't think of a follow-up just now. Why not share a little more about your answer?" };
  }
}

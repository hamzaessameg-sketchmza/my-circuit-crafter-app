"use server";

import { suggestProject, type SuggestProjectInput, type SuggestProjectOutput } from '@/ai/flows/ai-suggest-project';

export async function getAiSuggestions(input: SuggestProjectInput): Promise<SuggestProjectOutput> {
  try {
    const output = await suggestProject(input);
    return output;
  } catch (error: any) {
    console.error("Error calling AI suggestion flow:", error.message);
    return {
      projectIdeas: [],
      error: error.message || "Failed to get AI suggestions.",
    };
  }
}

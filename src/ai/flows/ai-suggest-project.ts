'use server';
/**
 * @fileOverview AI-powered project suggestion tool for electronic hobbyists.
 *
 * - suggestProject - A function that suggests novel project ideas based on selected sensors and components.
 * - SuggestProjectInput - The input type for the suggestProject function.
 * - SuggestProjectOutput - The return type for the suggestProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectInputSchema = z.object({
  components: z
    .array(
      z.string().describe('A list of selected components (e.g., Arduino, IR sensor, DHT11) or a search query.')
    )
    .describe('The components or query provided by the user.'),
});
export type SuggestProjectInput = z.infer<typeof SuggestProjectInputSchema>;

const SuggestProjectOutputSchema = z.object({
  projectIdeas: z
    .array(
      z
        .string()
        .describe(
          'A project idea for the selected components.'
        )
    )
    .describe('A list of novel project ideas that combine hardware and software, based on the selected components.'),
  error: z.string().optional().describe('An error message if the suggestion failed.'),
});
export type SuggestProjectOutput = z.infer<typeof SuggestProjectOutputSchema>;

export async function suggestProject(input: SuggestProjectInput): Promise<SuggestProjectOutput> {
  return suggestProjectFlow(input);
}

const suggestProjectPrompt = ai.definePrompt({
  name: 'suggestProjectPrompt',
  input: {schema: SuggestProjectInputSchema},
  output: {schema: SuggestProjectOutputSchema},
  prompt: `You are an expert in both electronics and software development, acting as a creative assistant for hobbyists.
The user has provided a list of electronic components or a search query.
Your task is to generate a list of 5 diverse and creative project ideas.
Include a mix of both hardware-focused (electronic) and software-focused ideas where applicable.
For each idea, provide a one-sentence description. Keep the ideas concise.

The user is interested in: {{components}}`,
});

const suggestProjectFlow = ai.defineFlow(
  {
    name: 'suggestProjectFlow',
    inputSchema: SuggestProjectInputSchema,
    outputSchema: SuggestProjectOutputSchema,
  },
  async input => {
    if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
      throw new Error('Your Gemini API key is missing. Please add GEMINI_API_KEY to your .env file.');
    }

    if (!input.components || input.components.length === 0) {
        return { projectIdeas: [] };
    }
    const {output} = await suggestProjectPrompt(input);
    return output || { projectIdeas: [] };
  }
);

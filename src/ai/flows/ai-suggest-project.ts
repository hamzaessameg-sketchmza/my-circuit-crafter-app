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
      z.object({
        title: z.string().describe('A creative and descriptive title for the project idea.'),
        description: z.string().describe("A detailed paragraph explaining the project's purpose, how it works, and its potential applications."),
        difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The difficulty level of the project (Beginner, Intermediate, or Advanced).'),
        steps: z.array(z.string()).describe('A list of 6-8 detailed, easy-to-follow steps to build the project.'),
        code: z.string().describe('A complete, well-formatted Arduino C++ code snippet with comments. The code must not be a single line.'),
        imageHint: z.string().describe('A one or two-word hint for a relevant stock photo (e.g., "robot arm", "weather station").')
      })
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
The user has provided a list of electronic components or a general project theme.
Your task is to generate exactly 5 diverse and creative project ideas that use some or all of the provided components.

For each idea, you MUST provide the following in detail:
1.  **title**: A short, creative, and descriptive title.
2.  **description**: A detailed paragraph explaining the project's purpose, how it works, and its potential applications. Make it engaging for a hobbyist.
3.  **difficulty**: A difficulty rating: 'Beginner', 'Intermediate', or 'Advanced'.
4.  **steps**: A list of 6-8 detailed, easy-to-follow steps to build the project. Explain each step clearly.
5.  **code**: A functional and illustrative code snippet for the project, written for Arduino in C++. The code must be complete, well-formatted with proper indentation, and include comments to explain each logical part. DO NOT write the code on a single line or as a block of unformatted text.
6.  **imageHint**: A unique one or two-word 'imageHint' for finding a relevant stock photo (e.g., "robot arm", "weather station").

Ensure the generated projects are well-explained and the code is correct and properly formatted.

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
      return { 
        projectIdeas: [],
        error: 'Your Gemini API key is missing. Please add GEMINI_API_KEY to your .env file.' 
      };
    }

    if (!input.components || input.components.length === 0) {
        return { projectIdeas: [] };
    }
    
    try {
      const {output} = await suggestProjectPrompt(input);
      return output || { projectIdeas: [] };
    } catch (e: any) {
      console.error("AI Suggestion Flow Error:", e.message);
      return {
        projectIdeas: [],
        error: "The AI failed to generate suggestions. This might be due to a configuration issue or a problem with the AI model."
      }
    }
  }
);

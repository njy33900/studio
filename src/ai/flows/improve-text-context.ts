'use server';

/**
 * @fileOverview AI-powered text context improvement flow.
 *
 * - improveTextContext - A function that improves the context of a given text.
 * - ImproveTextContextInput - The input type for the improveTextContext function.
 * - ImproveTextContextOutput - The return type for the improveTextContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveTextContextInputSchema = z.object({
  text: z.string().describe('The text to improve the context of.'),
  language: z.string().describe('The language of the text.'),
});
export type ImproveTextContextInput = z.infer<typeof ImproveTextContextInputSchema>;

const ImproveTextContextOutputSchema = z.object({
  improvedText: z.string().describe('The text with improved context.'),
});
export type ImproveTextContextOutput = z.infer<typeof ImproveTextContextOutputSchema>;

export async function improveTextContext(input: ImproveTextContextInput): Promise<ImproveTextContextOutput> {
  return improveTextContextFlow(input);
}

const improveTextContextPrompt = ai.definePrompt({
  name: 'improveTextContextPrompt',
  input: {schema: ImproveTextContextInputSchema},
  output: {schema: ImproveTextContextOutputSchema},
  prompt: `You are an AI that improves the context of a given text to make it more natural for translation.

  Original Text: {{{text}}}
  Language: {{{language}}}

  Improved Text:`, // Remove extra space after 'Text:'
});

const improveTextContextFlow = ai.defineFlow(
  {
    name: 'improveTextContextFlow',
    inputSchema: ImproveTextContextInputSchema,
    outputSchema: ImproveTextContextOutputSchema,
  },
  async input => {
    const {output} = await improveTextContextPrompt(input);
    return output!;
  }
);

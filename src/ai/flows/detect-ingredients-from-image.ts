'use server';
/**
 * @fileOverview Detects ingredients from an image.
 *
 * - detectIngredientsFromImage - A function that detects ingredients from an image.
 * - DetectIngredientsFromImageInput - The input type for the detectIngredientsFromImage function.
 * - DetectIngredientsFromImageOutput - The return type for the detectIngredientsFromImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DetectIngredientsFromImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "An image of ingredients, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type DetectIngredientsFromImageInput = z.infer<
  typeof DetectIngredientsFromImageInputSchema
>;

const DetectIngredientsFromImageOutputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of detected ingredients.'),
});

export type DetectIngredientsFromImageOutput = z.infer<
  typeof DetectIngredientsFromImageOutputSchema
>;

export async function detectIngredientsFromImage(
  input: DetectIngredientsFromImageInput
): Promise<DetectIngredientsFromImageOutput> {
  return detectIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectIngredientsPrompt',
  input: { schema: DetectIngredientsFromImageInputSchema },
  output: { schema: DetectIngredientsFromImageOutputSchema },
  prompt: `You are an expert at identifying food ingredients from images.

  Analyze the following image and provide a comma-separated list of the ingredients you see. Be as specific as possible. For example, if you see a lemon, write "lemon". If you see multiple items, separate them with commas.
  
  Image: {{media url=imageDataUri}}`,
});

const detectIngredientsFlow = ai.defineFlow(
  {
    name: 'detectIngredientsFlow',
    inputSchema: DetectIngredientsFromImageInputSchema,
    outputSchema: DetectIngredientsFromImageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

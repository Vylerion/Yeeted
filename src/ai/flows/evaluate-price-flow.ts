
'use server';
/**
 * @fileOverview An AI flow to evaluate the market price of a used car.
 *
 * - evaluatePrice - A function that returns a suggested price for a vehicle.
 * - EvaluatePriceInput - The input type for the evaluatePrice function.
 * - EvaluatePriceOutput - The return type for the evaluatePrice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EvaluatePriceInputSchema = z.object({
    makeAndModel: z.string().describe("The make and model of the car, e.g., 'Tesla Model 3'."),
    year: z.number().describe('The manufacturing year of the car.'),
});
export type EvaluatePriceInput = z.infer<typeof EvaluatePriceInputSchema>;

const EvaluatePriceOutputSchema = z.object({
  suggestedPrice: z.number().describe('The AI-evaluated market price for the car in USD.'),
  reasoning: z.string().describe('A brief explanation of the factors considered for the price evaluation, such as comparable listings and market trends.'),
});
export type EvaluatePriceOutput = z.infer<typeof EvaluatePriceOutputSchema>;


export async function evaluatePrice(input: EvaluatePriceInput): Promise<EvaluatePriceOutput> {
  return evaluatePriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluatePricePrompt',
  input: { schema: EvaluatePriceInputSchema },
  output: { schema: EvaluatePriceOutputSchema },
  prompt: `You are an expert car appraiser for a platform called AutoVerse.
Your task is to provide a fair market valuation for a used vehicle based on the provided details.
You must research current prices for similar vehicles on popular car listing websites (like Autotrader, Cars.com, Edmunds) to inform your suggestion.

Vehicle Details:
- Make and Model: {{{makeAndModel}}}
- Year: {{{year}}}

Based on your research of comparable listings, provide a suggested price in USD and a short reasoning for your valuation. The reasoning should mention the market trends or data points you considered.`,
});

const evaluatePriceFlow = ai.defineFlow(
  {
    name: 'evaluatePriceFlow',
    inputSchema: EvaluatePriceInputSchema,
    outputSchema: EvaluatePriceOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview AI-powered BMI interpretation flow.
 *
 * - interpretBMI - A function that interprets the user's BMI in the context of their health data and fitness levels.
 * - InterpretBMIInput - The input type for the interpretBMI function.
 * - InterpretBMIOutput - The return type for the interpretBMI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretBMIInputSchema = z.object({
  bmi: z.number().describe('The user\u0027s BMI.'),
  category: z.string().describe('The BMI category (Underweight, Normal weight, Overweight, Obese).'),
  healthData: z.string().describe('Additional health data of the user, such as age, gender, activity level, and any existing health conditions.'),
  fitnessLevels: z.string().describe('Self-reported fitness levels and exercise habits of the user.'),
});
export type InterpretBMIInput = z.infer<typeof InterpretBMIInputSchema>;

const InterpretBMIOutputSchema = z.object({
  interpretation: z.string().describe('A personalized interpretation of the user\u0027s BMI, taking into account their health data and fitness levels.'),
  recommendations: z.string().describe('Personalized recommendations for exercise and diet based on the BMI interpretation.'),
});
export type InterpretBMIOutput = z.infer<typeof InterpretBMIOutputSchema>;

export async function interpretBMI(input: InterpretBMIInput): Promise<InterpretBMIOutput> {
  return interpretBMIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretBMIPrompt',
  input: {schema: InterpretBMIInputSchema},
  output: {schema: InterpretBMIOutputSchema},
  prompt: `You are a health and fitness expert who provides personalized BMI interpretations and recommendations.

  Interpret the user's BMI in the context of their health data and fitness levels to provide a more accurate assessment.

  Consider the following information:
  - BMI: {{{bmi}}}
  - Category: {{{category}}}
  - Health Data: {{{healthData}}}
  - Fitness Levels: {{{fitnessLevels}}}

  Provide a detailed interpretation of the BMI, taking into account the user's individual circumstances.
  Offer personalized recommendations for exercise and diet to help the user achieve their health goals.

  Interpretation:
  Recommendations:`,
});

const interpretBMIFlow = ai.defineFlow(
  {
    name: 'interpretBMIFlow',
    inputSchema: InterpretBMIInputSchema,
    outputSchema: InterpretBMIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

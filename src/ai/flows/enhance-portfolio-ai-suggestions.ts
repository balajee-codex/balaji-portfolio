// src/ai/flows/enhance-portfolio-ai-suggestions.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow that enhances a user's portfolio with AI-driven suggestions.
 *
 * The flow takes user's background and experience as input and provides suggestions for improving the portfolio.
 * It exports:
 *   - enhancePortfolioWithAISuggestions - The function to trigger the portfolio enhancement flow.
 *   - EnhancePortfolioInput - The input type for the enhancePortfolioWithAISuggestions function.
 *   - EnhancePortfolioOutput - The output type for the enhancePortfolioWithAISuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhancePortfolioInputSchema = z.object({
  heroName: z.string().describe('The name of the portfolio owner'),
  heroRole: z.string().describe('The role of the portfolio owner'),
  heroIntro: z.string().describe('A short introduction of the portfolio owner'),
  aboutText: z.string().describe('A detailed about me section of the portfolio owner'),
  skills: z.array(z.object({
    category: z.string(),
    items: z.array(z.string())
  })).describe('An array of skills grouped by category'),
  projects: z.array(z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string())
  })).describe('An array of projects with titles, descriptions, and tech stacks'),
  experience: z.array(z.object({
    title: z.string(),
    company: z.string(),
    period: z.string(),
    details: z.array(z.string())
  })).describe('An array of past experiences with titles, companies, periods, and details'),
  education: z.array(z.object({
    degree: z.string(),
    institution: z.string(),
    period: z.string(),
  })).describe('An array of education details with degree, institution, and period'),
}).describe('All data from the portfolio');

export type EnhancePortfolioInput = z.infer<typeof EnhancePortfolioInputSchema>;

const EnhancePortfolioOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of AI-driven suggestions for improving the portfolio.')
});

export type EnhancePortfolioOutput = z.infer<typeof EnhancePortfolioOutputSchema>;

export async function enhancePortfolioWithAISuggestions(input: EnhancePortfolioInput): Promise<EnhancePortfolioOutput> {
  return enhancePortfolioWithAISuggestionsFlow(input);
}

const enhancePortfolioPrompt = ai.definePrompt({
  name: 'enhancePortfolioPrompt',
  input: {schema: EnhancePortfolioInputSchema},
  output: {schema: EnhancePortfolioOutputSchema},
  prompt: `You are an AI portfolio enhancement expert. Analyze the following portfolio data and provide specific, actionable suggestions for improvement.

Here's the portfolio data:

Hero Section:
Name: {{{heroName}}}
Role: {{{heroRole}}}
Intro: {{{heroIntro}}}

About Me:
{{{aboutText}}}

Skills:
{{#each skills}}
  Category: {{{category}}}
  Items:
  {{#each items}} - {{{this}}}
  {{/each}}
{{/each}}

Projects:
{{#each projects}}
  Title: {{{title}}}
  Description: {{{description}}}
  Tech Stack: {{#each tech}}{{{this}}}, {{/each}}
{{/each}}

Experience:
{{#each experience}}
  Title: {{{title}}}
  Company: {{{company}}}
  Period: {{{period}}}
  Details:
  {{#each details}} - {{{this}}}
  {{/each}}
{{/each}}

Education:
{{#each education}}
 Degree: {{{degree}}}
 Institution: {{{institution}}}
 Period: {{{period}}}
{{/each}}


Provide at least 5 suggestions for improving this portfolio. Focus on:

*   Highlighting key accomplishments and quantifying results.
*   Tailoring the content to specific industries or roles.
*   Adding specific projects to showcase skills
*   Improving the overall presentation and design.
*   Ensure skills are up to date

Output the suggestions as a numbered list.

{
  "suggestions": [
    "Suggestion 1",
    "Suggestion 2",
    "Suggestion 3",
        ...
  ]
}
`,
});

const enhancePortfolioWithAISuggestionsFlow = ai.defineFlow(
  {
    name: 'enhancePortfolioWithAISuggestionsFlow',
    inputSchema: EnhancePortfolioInputSchema,
    outputSchema: EnhancePortfolioOutputSchema,
  },
  async input => {
    const {output} = await enhancePortfolioPrompt(input);
    return output!;
  }
);

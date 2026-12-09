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

export type EnhancePortfolioInput = {
  heroName: string;
  heroRole: string;
  heroIntro: string;
  aboutText: string;
  skills: Array<{ category: string; items: string[] }>;
  projects: Array<{ title: string; description: string; tech: string[] }>;
  experience: Array<{ title: string; company: string; period: string; details: string[] }>;
  education: Array<{ degree: string; institution: string; period: string }>;
};

export type EnhancePortfolioOutput = {
  suggestions: string[];
};

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function validateInput(input: EnhancePortfolioInput): void {
  const stringFields = [input.heroName, input.heroRole, input.heroIntro, input.aboutText];
  const arraysAreValid =
    Array.isArray(input.skills) &&
    input.skills.every(skill =>
      typeof skill.category === 'string' && isStringArray(skill.items)
    ) &&
    Array.isArray(input.projects) &&
    input.projects.every(project =>
      typeof project.title === 'string' &&
      typeof project.description === 'string' &&
      isStringArray(project.tech)
    ) &&
    Array.isArray(input.experience) &&
    input.experience.every(item =>
      typeof item.title === 'string' &&
      typeof item.company === 'string' &&
      typeof item.period === 'string' &&
      isStringArray(item.details)
    ) &&
    Array.isArray(input.education) &&
    input.education.every(item =>
      typeof item.degree === 'string' &&
      typeof item.institution === 'string' &&
      typeof item.period === 'string'
    );

  if (!stringFields.every(value => typeof value === 'string') || !arraysAreValid) {
    throw new Error('Invalid portfolio data');
  }
}

export async function enhancePortfolioWithAISuggestions(input: EnhancePortfolioInput): Promise<EnhancePortfolioOutput> {
  validateInput(input);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const prompt = `You are an AI portfolio enhancement expert. Analyze this portfolio JSON and provide at least five specific, actionable suggestions. Focus on accomplishments, measurable results, role alignment, project specificity, presentation, and current skills.

Portfolio:
${JSON.stringify(input)}

Return only valid JSON with this exact shape:
{"suggestions":["Suggestion 1","Suggestion 2","Suggestion 3","Suggestion 4","Suggestion 5"]}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini request failed with status ${response.status}`);
  }

  const result = await response.json() as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = result.candidates?.[0]?.content?.parts?.map(part => part.text ?? '').join('');
  if (!text) {
    throw new Error('Gemini returned no suggestions');
  }

  const parsed = JSON.parse(text) as { suggestions?: unknown };
  if (!isStringArray(parsed.suggestions) || parsed.suggestions.length === 0) {
    throw new Error('Gemini returned invalid suggestions');
  }

  return { suggestions: parsed.suggestions };
}

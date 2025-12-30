
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from '@/components/ui/sheet';
import { Wand2, Loader2, Terminal } from 'lucide-react';
import { enhancePortfolioWithAISuggestions, EnhancePortfolioOutput, EnhancePortfolioInput } from '@/ai/flows/enhance-portfolio-ai-suggestions';
import { heroData, aboutText, skills, projects, experience, education } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AiSuggestions() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestions = async () => {
    setLoading(true);
    setError(null);
    setSuggestions(null);

    const portfolioData: EnhancePortfolioInput = {
      heroName: heroData.name,
      heroRole: heroData.role,
      heroIntro: heroData.intro,
      aboutText: aboutText,
      skills: skills,
      projects: projects.map(p => ({ title: p.title, description: p.description, tech: p.tech })),
      experience: experience,
      education: education,
    };

    try {
      const result: EnhancePortfolioOutput = await enhancePortfolioWithAISuggestions(portfolioData);
      setSuggestions(result.suggestions);
    } catch (e) {
      setError("Failed to get AI suggestions. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="fixed bottom-8 right-8 rounded-full h-16 w-16 shadow-lg z-50 bg-primary hover:bg-primary/90 animate-pulse">
          <Wand2 className="h-8 w-8 text-primary-foreground" />
          <span className="sr-only">Get AI Suggestions</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Enhance Your Portfolio with AI</SheetTitle>
          <SheetDescription>
            Get AI-powered suggestions to improve your portfolio based on the current content.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <Button onClick={handleGetSuggestions} disabled={loading} className="w-full">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {loading ? 'Analyzing...' : 'Analyze Portfolio'}
          </Button>
          
          <div className="mt-6">
            {loading && (
              <div className="flex justify-center items-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {suggestions && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg font-headline">Suggestions:</h3>
                <ul className="list-disc list-inside space-y-3 text-muted-foreground">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}


"use client";
import { useEffect, useState } from 'react';
import { heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Hero() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const roles = [heroData.role, "Problem Solver", "Innovator"];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles, typingSpeed]);

  return (
    <section id="hero" className="relative h-[80vh] min-h-[500px] w-full">
      <div
        className={cn(
          "absolute inset-0",
          "bg-gradient-to-br from-primary/10 via-background to-accent/10",
          "dark:bg-gradient-to-br dark:from-primary/10 dark:via-background dark:to-background",
          "light-gradient-bg"
        )}
      />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto flex flex-col items-center text-center px-4">
          <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {heroData.name}
          </h1>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl md:text-4xl font-headline text-primary">
            <span className="border-r-2 border-accent animate-pulse text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              {text}
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {heroData.intro}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <a
                href="https://drive.google.com/uc?export=download&id=1jYAD7aUq1JccFaNbm6oisC4EcawOQqRm"
                // href="https://docs.google.com/document/d/1jYAD7aUq1JccFaNbm6oisC4EcawOQqRm/edit?usp=drive_link&ouid=101863535340753320427&rtpof=true&sd=true"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2" /> Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

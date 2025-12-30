
import { aboutText } from '@/lib/data';
import { SectionWrapper } from '@/components/section-wrapper';

export function About() {
  return (
    <SectionWrapper id="about" className="bg-card">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-6">
          About Me
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {aboutText}
        </p>
      </div>
    </SectionWrapper>
  );
}

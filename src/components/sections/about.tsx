import { CheckCircle2 } from "lucide-react";
import { SectionHeading, SectionWrapper } from "@/components/section-wrapper";
import { aboutText, strengths } from "@/lib/data";

export function About() {
  return (
    <SectionWrapper id="about" labelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow="About"
        title="Full-stack, end to end"
        description={aboutText}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {strengths.map((item) => (
          <li key={item.title} className="card-lift rounded-2xl border border-border bg-card p-5">
            <h3 className="flex items-start gap-2 font-headline text-lg font-bold">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              {item.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}

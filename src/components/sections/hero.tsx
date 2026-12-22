import { ArrowDown, Briefcase, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, heroData, stats } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="hero-glow relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20 md:pb-20">
        <div className="max-w-3xl">
          <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            {heroData.availability} · Open to full-time roles
          </p>

          <h1 id="hero-heading" className="mt-6 font-headline text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {heroData.name}
          </h1>
          <p className="mt-3 font-headline text-2xl font-bold text-primary sm:text-3xl">{heroData.role}</p>
          <p className="mt-2 text-base font-semibold text-muted-foreground sm:text-lg">{heroData.tagline}</p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{heroData.intro}</p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground" aria-label="Location preferences">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> {heroData.location}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
              Open to {heroData.openTo.join(" · ")}
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={heroData.resumePath} download>
                <Download aria-hidden="true" /> Download Résumé
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${contact.email}`}>
                <Mail aria-hidden="true" /> Email Me
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" /> LinkedIn
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" /> GitHub
              </a>
            </Button>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Career highlights">
          {stats.map((stat) => (
            <div key={stat.label} className="card-lift flex flex-col rounded-2xl border border-border bg-card p-4 sm:p-5">
              <dt className="order-2 mt-1 text-sm leading-snug text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 font-headline text-2xl font-extrabold text-foreground sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

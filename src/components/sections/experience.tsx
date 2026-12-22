import { Award, Briefcase, CalendarDays, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading, SectionWrapper } from "@/components/section-wrapper";
import { awards, education, experience } from "@/lib/data";

export function Experience() {
  return (
    <div className="border-y border-border bg-muted/40">
      <SectionWrapper id="experience" labelledBy="experience-heading">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Work experience"
          description="3.8 years across a Senior Engineer contract for Presidio and 3+ years at Soft Suave Technologies."
        />

        <ol className="relative mx-auto max-w-3xl space-y-6 border-l-2 border-border pl-6 sm:pl-10">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className="absolute -left-[2.35rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background sm:-left-[3.35rem]"
                aria-hidden="true"
              >
                <Briefcase className="h-4 w-4" />
              </span>
              <article className="card-lift rounded-2xl border border-border bg-card p-5 sm:p-6">
                <h3 className="font-headline text-xl font-bold">{job.title}</h3>
                <p className="mt-1 font-semibold text-primary">
                  {job.company}
                  {job.client ? <span className="text-muted-foreground"> · {job.client}</span> : null}
                </p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" /> {job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" /> {job.location}
                  </span>
                </p>
                <ul className="mt-4 space-y-2.5">
                  {job.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 leading-relaxed text-muted-foreground">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </SectionWrapper>

      <SectionWrapper id="awards" labelledBy="awards-heading" className="pt-0 md:pt-0">
        <SectionHeading id="awards-heading" eyebrow="Recognition" title="Awards & education" />
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {awards.map((award) => (
            <article key={award.title} className="card-lift rounded-2xl border border-border bg-card p-5 sm:p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                <Award className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-headline text-lg font-bold">{award.title}</h3>
              <p className="mt-1 text-muted-foreground">{award.issuer}</p>
              <p className="mt-2 text-sm font-semibold text-primary">{award.period}</p>
            </article>
          ))}
          {education.map((edu) => (
            <article key={edu.degree} className="card-lift rounded-2xl border border-border bg-card p-5 sm:p-6 md:col-span-2">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-headline text-lg font-bold">{edu.degree}</h3>
                  <p className="text-muted-foreground">
                    {edu.institution} · <span className="font-semibold text-primary">{edu.period}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}

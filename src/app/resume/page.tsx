import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/print-button";
import {
  aboutText,
  awards,
  contact,
  education,
  experience,
  heroData,
  projects,
  skills,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Balaji Kanagarasu — Résumé | Full-Stack Developer",
  description:
    "Printable résumé of Balaji Kanagarasu, Full-Stack Developer (React.js, Node.js, TypeScript, MongoDB) with 3.8 years of experience. Immediate joiner based in Chennai, open to Chennai, Bengaluru, Coimbatore and remote roles.",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-7 border-b-2 border-neutral-900 pb-1 text-sm font-extrabold uppercase tracking-[0.14em] text-neutral-900 print:mt-5">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:p-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-primary/50 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <article
        aria-label="Résumé of Balaji Kanagarasu"
        className="rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-sm sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
      >
        <header className="text-center">
          <h1 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
            {heroData.name}
          </h1>
          <p className="mt-2 text-lg font-bold">
            {heroData.role} · {heroData.tagline}
          </p>
          <p className="mt-1 font-semibold">
            {heroData.availability} · Open to {heroData.openTo.join(" · ")}
          </p>
          <p className="mt-3 break-words text-sm leading-relaxed text-neutral-700">
            {contact.location} ·{" "}
            <a href={contact.phoneHref} className="hover:underline">
              {contact.phone}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${contact.email}`} className="break-all hover:underline">
              {contact.email}
            </a>
            <br />
            <a href={contact.linkedin} className="break-all hover:underline">
              linkedin.com/in/balaji-kanagarasu-b15968239
            </a>{" "}
            ·{" "}
            <a href={contact.github} className="break-all hover:underline">
              github.com/balajee-codex
            </a>{" "}
            ·{" "}
            <a href="https://balaji-portfolio-orpin.vercel.app" className="break-all hover:underline">
              balaji-portfolio-orpin.vercel.app
            </a>
          </p>
        </header>

        <SectionTitle>Professional Summary</SectionTitle>
        <p className="mt-3 leading-relaxed">{heroData.intro}</p>
        <p className="mt-2 leading-relaxed">{aboutText}</p>

        <SectionTitle>Technical Skills</SectionTitle>
        <dl className="mt-3 space-y-2 leading-relaxed">
          {skills.map((group) => (
            <div key={group.category} className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-3">
              <dt className="font-bold">{group.category}:</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <SectionTitle>Professional Experience</SectionTitle>
        <div className="mt-3 space-y-6">
          {experience.map((job) => (
            <section key={`${job.company}-${job.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-extrabold">{job.company}</h3>
                <p className="text-sm font-semibold text-neutral-700">{job.period}</p>
              </div>
              <p className="font-semibold italic">
                {job.title}
                {job.client ? ` · ${job.client}` : ""} · {job.location}
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
                {job.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <SectionTitle>Selected Projects</SectionTitle>
        <div className="mt-3 space-y-5">
          {projects.map((project) => (
            <section key={project.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-extrabold">{project.title}</h3>
                <p className="text-sm font-semibold text-neutral-700">{project.period}</p>
              </div>
              <p className="text-sm font-semibold text-neutral-700">
                {project.role} · {project.company}
              </p>
              <p className="mt-1.5 leading-relaxed">{project.description}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-1.5 text-sm leading-relaxed">
                <span className="font-bold">Stack:</span> {project.tech.join(", ")}
              </p>
            </section>
          ))}
        </div>

        <SectionTitle>Achievements</SectionTitle>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed">
          {awards.map((award) => (
            <li key={award.title}>
              <span className="font-bold">{award.title}</span> — {award.issuer}, {award.period}
            </li>
          ))}
        </ul>

        <SectionTitle>Education</SectionTitle>
        <ul className="mt-3 space-y-1.5 leading-relaxed">
          {education.map((item) => (
            <li key={item.degree} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span>
                <span className="font-bold">{item.degree}</span> — {item.institution}
              </span>
              <span className="text-sm font-semibold text-neutral-700">{item.period}</span>
            </li>
          ))}
        </ul>
      </article>

      <p className="mt-6 text-center text-sm text-muted-foreground print:hidden">
        Tip: use “Print / Save as PDF” and choose “Save as PDF” in your browser to download a copy.
      </p>
    </main>
  );
}

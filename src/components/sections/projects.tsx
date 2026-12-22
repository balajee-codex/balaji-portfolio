"use client";

import { useMemo, useState } from "react";
import { Building2, CalendarDays, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading, SectionWrapper } from "@/components/section-wrapper";
import { projects, type ProjectCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters: Array<"All" | ProjectCategory> = ["All", "AI", "Full-Stack", "Backend", "Frontend"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <SectionWrapper id="projects" labelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projects"
        title="Production work"
        description="Five projects from the résumé — AI editorial tools, government portals, campaign automation, shipping pipelines and HR systems. Filter by focus."
      />

      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((item) => {
          const count = item === "All" ? projects.length : projects.filter((p) => p.categories.includes(item)).length;
          const selected = filter === item;
          return (
            <Button
              key={item}
              type="button"
              variant={selected ? "default" : "outline"}
              aria-pressed={selected}
              onClick={() => setFilter(item)}
              className={cn("rounded-full", selected && "shadow-sm")}
            >
              {item}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-xs font-bold",
                  selected ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground",
                )}
                aria-label={`${count} projects`}
              >
                {count}
              </span>
            </Button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {filter} projects
      </p>

      <div className="grid gap-5 md:grid-cols-2" key={filter}>
        {visible.map((project, index) => (
          <article
            key={project.id}
            className="animate-fade-up card-lift flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="flex flex-wrap gap-1.5" aria-label="Project categories">
              {project.categories.map((cat) => (
                <Badge key={cat} className="bg-primary/10 text-primary hover:bg-primary/15">
                  {cat}
                </Badge>
              ))}
            </div>

            <h3 className="mt-3 font-headline text-xl font-bold leading-snug">{project.title}</h3>

            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              <p className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {project.role} · {project.company}
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                {project.period}
              </p>
            </div>

            <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

            <ul className="mt-4 space-y-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={`Technologies used in ${project.title}`}>
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Badge variant="secondary" className="font-medium">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

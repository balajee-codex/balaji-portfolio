"use client";

import { useMemo, useState } from "react";
import { Cloud, Code2, Database, Layout, Search, Server, Wrench, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading, SectionWrapper } from "@/components/section-wrapper";
import { skills } from "@/lib/data";

const icons: Record<string, typeof Code2> = {
  Core: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "Cloud & AI integration": Cloud,
  "Tools & testing": Wrench,
};

export function Skills() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!normalized) return skills;
    return skills
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.toLowerCase().includes(normalized) ||
            group.category.toLowerCase().includes(normalized),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [normalized]);

  const matchCount = filtered.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="border-y border-border bg-muted/40">
      <SectionWrapper id="skills" labelledBy="skills-heading">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Technical skills"
          description="Grouped the way recruiters scan them. Search to check a specific skill instantly."
        />

        <div className="mx-auto mb-8 max-w-xl">
          <label htmlFor="skill-search" className="sr-only">
            Search skills
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills — try “React”, “BullMQ”, “AWS”…"
              className="h-12 rounded-full bg-card pl-11 pr-12 text-base"
              autoComplete="off"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Clear skill search"
                onClick={() => setQuery("")}
                className="absolute right-1 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full"
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
          <p aria-live="polite" className="mt-2 text-center text-sm text-muted-foreground">
            {normalized ? `${matchCount} matching skill${matchCount === 1 ? "" : "s"}` : "Showing all skills from the résumé"}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-headline text-lg font-bold">No skill matches “{query}”</p>
            <p className="mt-2 text-muted-foreground">Try a shorter term, or clear the search to see everything.</p>
            <Button className="mt-4" variant="outline" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((group) => {
              const Icon = icons[group.category] ?? Code2;
              return (
                <article key={group.category} className="card-lift rounded-2xl border border-border bg-card p-5">
                  <h3 className="flex items-center gap-2 font-headline text-lg font-bold">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{group.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge variant="secondary" className="px-2.5 py-1 text-[0.82rem] font-medium">
                          {item}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </SectionWrapper>
    </div>
  );
}

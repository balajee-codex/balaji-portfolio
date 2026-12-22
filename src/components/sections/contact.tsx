"use client";

import { useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading, SectionWrapper } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";
import { contact, heroData } from "@/lib/data";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const links = [
    { icon: Phone, label: "Phone", text: contact.phone, href: contact.phoneHref },
    { icon: Linkedin, label: "LinkedIn", text: "linkedin.com/in/balaji-kanagarasu-b15968239", href: contact.linkedin, external: true },
    { icon: Github, label: "GitHub", text: "github.com/balajee-codex", href: contact.github, external: true },
    { icon: MapPin, label: "Location", text: `${contact.location} · Open to ${heroData.openTo.join(", ")}` },
  ];

  return (
    <SectionWrapper id="contact" labelledBy="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow="Contact"
        title="Let’s talk about your role"
        description="I’m an immediate joiner looking for a full-time Full-Stack Developer role. The fastest way to reach me is email or LinkedIn."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <div className="card-lift rounded-2xl border border-border bg-card p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" /> Email
            </p>
            <a href={`mailto:${contact.email}`} className="mt-2 block break-all font-headline text-lg font-bold text-primary hover:underline">
              {contact.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={copyEmail} aria-live="polite">
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "Email copied" : "Copy email"}
              </Button>
              <Button asChild variant="outline">
                <a href={heroData.resumePath} download>
                  <Download aria-hidden="true" /> Résumé (PDF)
                </a>
              </Button>
            </div>
          </div>

          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {links.map((link) => (
              <li key={link.label} className="flex items-start gap-3 p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary" aria-hidden="true">
                  <link.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold uppercase tracking-wide text-muted-foreground">{link.label}</span>
                  {link.href ? (
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="break-all font-medium hover:text-primary hover:underline"
                    >
                      {link.text}
                    </a>
                  ) : (
                    <span className="font-medium">{link.text}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h3 className="font-headline text-xl font-bold">Send a message</h3>
          <p className="mb-5 mt-1 text-muted-foreground">Fill this in and it will open a ready-to-send email in your mail app.</p>
          <ContactForm />
        </div>
      </div>
    </SectionWrapper>
  );
}

"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/lib/data";

/**
 * No backend: submitting composes an email in the visitor's own mail app
 * addressed to Balaji. It never pretends a message was sent from the site.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (message.trim().length < 10) return setError("Please write a message of at least 10 characters.");
    setError("");

    const mailSubject = subject.trim() || `Portfolio enquiry from ${name.trim()}`;
    const body = [
      `Hi Balaji,`,
      "",
      message.trim(),
      "",
      `— ${name.trim()}`,
      `Reply to: ${email.trim()}`,
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby={error ? "contact-form-error" : undefined}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">
            Your name
          </label>
          <Input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" className="h-11" />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">
            Your email
          </label>
          <Input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" className="h-11" />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold">
          Subject <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Input id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Full-Stack Developer opportunity" className="h-11" />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <Textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Hi Balaji, we have a role that matches your React / Node.js experience…" rows={5} />
      </div>
      {error && (
        <p id="contact-form-error" role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        <Mail aria-hidden="true" /> Compose email to Balaji
      </Button>
      <p className="text-sm text-muted-foreground">
        This opens your own email app with the message pre-filled — nothing is sent from this website.
      </p>
    </form>
  );
}

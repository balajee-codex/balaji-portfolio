import { Download, Github, Linkedin, Mail } from "lucide-react";
import { contact, heroData } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { icon: Mail, label: "Email Balaji", href: `mailto:${contact.email}` },
    { icon: Linkedin, label: "Balaji on LinkedIn", href: contact.linkedin, external: true },
    { icon: Github, label: "Balaji on GitHub", href: contact.github, external: true },
    { icon: Download, label: "Download Balaji's résumé", href: heroData.resumePath, download: true },
  ];

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-headline font-bold">Balaji Kanagarasu</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Full-Stack Developer · Chennai, India · Immediate Joiner · © {year}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex items-center gap-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(link.download ? { download: true } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <link.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

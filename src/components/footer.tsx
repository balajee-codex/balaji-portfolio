
import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { contact } from '@/lib/data';

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground py-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-sm md:flex-row md:px-6">
        <p>© {new Date().getFullYear()} Persona Canvas. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {contact.github && (
            <Link href={contact.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5 transition-colors hover:text-primary" />
              <span className="sr-only">GitHub</span>
            </Link>
          )}
          {contact.linkedin && (
            <Link href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-5 w-5 transition-colors hover:text-primary" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}

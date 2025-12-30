
import { contact } from '@/lib/data';
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { SectionWrapper } from '@/components/section-wrapper';
import Link from 'next/link';

const contactDetails = [
  { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, text: contact.phone, href: `tel:${contact.phone}` },
  { icon: Linkedin, text: 'LinkedIn', href: contact.linkedin, target: '_blank' },
  { icon: Github, text: 'GitHub', href: contact.github, target: '_blank' },
  { icon: MapPin, text: contact.location, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`, target: '_blank' },
];

export function Contact() {
  return (
    <SectionWrapper id="contact" className="bg-card">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-12">
          Get In Touch
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-semibold font-headline mb-6">Contact Information</h3>
          <p className="text-muted-foreground mb-6">
            Feel free to reach out to me for any inquiries or opportunities.
          </p>
          <div className="space-y-4">
            {contactDetails.map((detail, index) => (
              <div key={index} className="flex items-center gap-4">
                <detail.icon className="h-6 w-6 text-primary" />
                <Link href={detail.href} target={detail.target} rel={detail.target ? "noopener noreferrer" : undefined} className="text-muted-foreground hover:text-primary transition-colors">
                  {detail.text}
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold font-headline mb-6">Send Me a Message</h3>
          <ContactForm />
        </div>
      </div>
    </SectionWrapper>
  );
}

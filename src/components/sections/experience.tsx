
import { experience, education } from '@/lib/data';
import { SectionWrapper } from '@/components/section-wrapper';
import { Briefcase, GraduationCap, CheckCircle } from 'lucide-react';

const TimelineItem = ({
  icon,
  title,
  subtitle,
  period,
  details,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  period: string;
  details?: string[];
}) => (
  <div className="relative pl-16">
    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
      {icon}
    </div>
    <div className="absolute left-6 top-12 h-full w-px bg-border"></div>
    <div className="pb-12">
      <div className="mb-2">
        <h3 className="font-headline text-xl font-semibold">{title}</h3>
        <p className="text-md text-muted-foreground">{subtitle}</p>
        <p className="text-sm text-muted-foreground">{period}</p>
      </div>
      {details && (
        <ul className="space-y-2">
          {details.map((detail, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
              <span className="text-muted-foreground">{detail}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-12">
            Work Experience
          </h2>
          <div className="relative">
            {experience.map((exp, index) => (
              <TimelineItem
                key={index}
                icon={<Briefcase />}
                title={exp.title}
                subtitle={exp.company}
                period={exp.period}
                details={exp.details}
              />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-12">
            Education
          </h2>
          <div className="relative">
            {education.map((edu, index) => (
              <TimelineItem
                key={index}
                icon={<GraduationCap />}
                title={edu.degree}
                subtitle={edu.institution}
                period={edu.period}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

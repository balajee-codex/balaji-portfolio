
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { SectionWrapper } from '@/components/section-wrapper';

export function Projects() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <SectionWrapper id="projects" className="bg-card">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-12">
          Projects
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => {
          const placeholder = imageMap.get(project.id);
          return (
            <Card key={project.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              {placeholder && (
                <div className="relative h-48 w-full">
                  <Image
                    src={placeholder.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={placeholder.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                <CardDescription>{project.role}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                {project.github && (
                  <Button asChild variant="ghost" size="sm">
                    <Link href={project.github} target="_blank">
                      <Github className="mr-2" /> GitHub
                    </Link>
                  </Button>
                )}
                {project.live && (
                  <Button asChild variant="outline" size="sm">
                    <Link href={project.live} target="_blank">
                      <ExternalLink className="mr-2" /> Live Demo
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const placeholderImage = PlaceHolderImages.find(img => img.id === project.image);

  return (
    <Link href={`/projects/${project.slug}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader>
          {placeholderImage && (
            <div className="aspect-video relative w-full overflow-hidden rounded-md mb-4">
              <Image
                src={placeholderImage.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                data-ai-hint={placeholderImage.imageHint}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          )}
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold leading-tight">{project.title}</CardTitle>
            <Badge
              variant={project.difficulty === 'Advanced' ? 'destructive' : 'default'}
              className={cn({
                  'bg-accent text-accent-foreground hover:bg-accent/80 border-transparent': project.difficulty === 'Beginner',
              })}
            >
              {project.difficulty}
            </Badge>
          </div>
          <CardDescription className="pt-2 line-clamp-2">{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow"></CardContent>
        <CardFooter>
          <div className="flex items-center text-sm font-medium text-primary">
            View Project
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

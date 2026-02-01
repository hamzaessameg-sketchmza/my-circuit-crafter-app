import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PROJECTS, SENSORS } from '@/lib/data';
import type { Project, Sensor } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wrench, Code2, ListOrdered } from 'lucide-react';
import { cn } from '@/lib/utils';
import { iconMap } from '@/lib/icons';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return PROJECTS.map(project => ({
    slug: project.slug,
  }));
}

function getProjectFromSlug(slug: string): Project | undefined {
  return PROJECTS.find(p => p.slug === slug);
}

function getComponentDetails(componentIds: string[]): Sensor[] {
  return SENSORS.filter(sensor => componentIds.includes(sensor.id));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectFromSlug(params.slug);

  if (!project) {
    notFound();
  }

  const schematicImage = PlaceHolderImages.find(img => img.id === project.schematic);
  const projectImage = PlaceHolderImages.find(img => img.id === project.image);
  const components = getComponentDetails(project.components);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container max-w-7xl mx-auto py-8 px-4">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{project.title}</h1>
            <div className="flex items-center gap-4 flex-wrap">
              <Badge
                variant={project.difficulty === 'Advanced' ? 'destructive' : 'default'}
                className={cn({
                  'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800': project.difficulty === 'Beginner',
                  'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800': project.difficulty === 'Intermediate',
                  'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800': project.difficulty === 'Advanced',
              })}
              >
                {project.difficulty}
              </Badge>
              <span className="text-muted-foreground">{components.map(c => c.name).join(' · ')}</span>
            </div>
            <p className="text-lg text-muted-foreground mt-4">{project.description}</p>
          </div>

          {projectImage && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={projectImage.imageHint}
                />
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg md:text-xl"><ListOrdered />Instructions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ol className="list-decimal list-inside space-y-4">
                            {project.instructions.map((step, index) => <li key={index} className="pl-2 text-muted-foreground">{step}</li>)}
                        </ol>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg md:text-xl"><Code2 />Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-code">
                            <code>{project.code.trim()}</code>
                        </pre>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-8 md:col-span-1">
                <Card className="sticky top-20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg md:text-xl"><Wrench />Components</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {components.map(component => {
                            const Icon = iconMap[component.icon];
                            return (
                                <div key={component.id} className="flex items-start gap-3">
                                    {Icon && <Icon className="w-6 h-6 text-primary shrink-0 mt-1" />}
                                    <div>
                                        <p className="font-semibold">{component.name}</p>
                                        <p className="text-xs text-muted-foreground">{component.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
                
                {schematicImage && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-git-branch-plus"><path d="M6 3v12"/><path d="M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M15 6a9 9 0 0 0-9 9"/></svg>
                                Schematic
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative aspect-square w-full overflow-hidden rounded-md border">
                                <Image
                                    src={schematicImage.imageUrl}
                                    alt={`Schematic for ${project.title}`}
                                    fill
                                    className="object-contain"
                                    data-ai-hint={schematicImage.imageHint}
                                />
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

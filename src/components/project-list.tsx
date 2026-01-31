import { Lightbulb } from 'lucide-react';
import { ProjectCard } from '@/components/project-card';
import type { Project } from '@/lib/types';

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
        <Lightbulb className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold">No Projects Found</h3>
        <p className="text-muted-foreground mt-2">Try adjusting your search or component filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

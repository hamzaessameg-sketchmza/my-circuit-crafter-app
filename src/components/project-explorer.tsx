"use client";

import { useState, useMemo } from 'react';
import type { Sensor, Project } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ProjectList } from '@/components/project-list';
import { AiSuggester } from '@/components/ai-suggester';
import { iconMap } from '@/lib/icons';
import { EASY_COMPONENTS, MEDIUM_COMPONENTS, HARD_COMPONENTS } from '@/lib/data';
import { Search } from 'lucide-react';

interface ComponentPack {
    title: string;
    components: Sensor[];
}

const componentPacks: ComponentPack[] = [
    { title: 'Easy', components: EASY_COMPONENTS },
    { title: 'Medium', components: MEDIUM_COMPONENTS },
    { title: 'Hard', components: HARD_COMPONENTS },
];

interface ProjectExplorerProps {
  sensors: Sensor[];
  projects: Project[];
}

export function ProjectExplorer({ sensors, projects }: ProjectExplorerProps) {
  const [selectedComponents, setSelectedComponents] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const handleComponentChange = (componentId: string, checked: boolean) => {
    setSelectedComponents(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(componentId);
      } else {
        newSet.delete(componentId);
      }
      return newSet;
    });
  };
  
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(lowercasedTerm) || 
        p.description.toLowerCase().includes(lowercasedTerm)
      );
    }

    if (selectedComponents.size > 0) {
      filtered = filtered.filter(p => 
        Array.from(selectedComponents).every(c => p.components.includes(c))
      );
    }

    return filtered.sort((a, b) => {
        const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    });
  }, [searchTerm, selectedComponents, projects]);

  const filteredComponentPacks = useMemo(() => {
    if (!searchTerm) {
      return componentPacks;
    }
    return componentPacks.map(pack => ({
      ...pack,
      components: pack.components.filter(component =>
        component.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    })).filter(pack => pack.components.length > 0);
  }, [searchTerm]);

  const selectedSensorNames = useMemo(() => {
    return sensors
        .filter(c => selectedComponents.has(c.id))
        .map(c => c.name);
  }, [selectedComponents, sensors]);


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-xl font-bold px-2 pt-2">Components</h2>
        </SidebarHeader>
        <SidebarContent>
          <Accordion type="multiple" defaultValue={['Easy', 'Medium']} className="w-full">
            {componentPacks.map(pack => (
              <AccordionItem value={pack.title} key={pack.title}>
                <AccordionTrigger>{pack.title}</AccordionTrigger>
                <AccordionContent>
                  <SidebarGroup>
                    <SidebarGroupContent className="space-y-2 mt-0 pt-0">
                      {pack.components.map(component => {
                        const Icon = iconMap[component.icon];
                        return (
                          <div key={component.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={component.id}
                              onCheckedChange={(checked) => handleComponentChange(component.id, !!checked)}
                              checked={selectedComponents.has(component.id)}
                            />
                            <Label htmlFor={component.id} className="flex items-center gap-2 cursor-pointer">
                              {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                              {component.name}
                            </Label>
                          </div>
                        );
                      })}
                    </SidebarGroupContent>
                  </SidebarGroup>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6 space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Project Explorer</h1>
                <p className="text-muted-foreground">
                Filter projects by components on the left, or search by keyword. Use the AI Suggester to brainstorm new ideas!
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                        placeholder="Search projects by keyword..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <AiSuggester selectedSensors={selectedSensorNames} />
                </div>
            </div>
          <ProjectList projects={filteredProjects} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

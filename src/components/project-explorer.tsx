"use client";

import { useState, useMemo, useCallback, FormEvent } from 'react';
import type { Sensor } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ProjectList } from '@/components/project-list';
import { getAiSuggestions } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { iconMap } from '@/lib/icons';
import { EASY_COMPONENTS, MEDIUM_COMPONENTS, HARD_COMPONENTS, ALL_COMPONENTS } from '@/lib/data';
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

interface ProjectIdea {
  title: string;
  description: string;
  steps: string[];
}

export function ProjectExplorer() {
  const [selectedComponents, setSelectedComponents] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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

  const handleSearch = useCallback(async (e?: FormEvent) => {
    e?.preventDefault();
    setIsLoading(true);
    setIdeas([]);
    
    const componentNames = ALL_COMPONENTS
      .filter(c => selectedComponents.has(c.id))
      .map(c => c.name);

    if (searchTerm) {
        componentNames.push(searchTerm);
    }

    if (componentNames.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Select a component',
        description: 'Please select at least one component or enter a search term.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await getAiSuggestions({ components: componentNames });
      if (result.error) {
        throw new Error(result.error);
      }
      if (result.projectIdeas) {
        setIdeas(result.projectIdeas);
      } else {
        throw new Error('Failed to get suggestions.');
      }
    } catch (error: any) {
      console.error("AI Suggestion Error:", error.message);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error.message || 'Could not fetch AI project suggestions. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, selectedComponents, toast]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-xl font-bold">Components</h2>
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
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                placeholder="Search by component or project idea..."
                className="pl-10"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Generate Ideas
            </Button>
          </form>
          <ProjectList ideas={ideas} isLoading={isLoading} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

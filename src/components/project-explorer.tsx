"use client";

import { useState, useMemo } from 'react';
import type { Sensor } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ProjectList } from '@/components/project-list';
import { getAiSuggestions } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { iconMap } from '@/lib/icons';
import { EASY_COMPONENTS, MEDIUM_COMPONENTS, HARD_COMPONENTS } from '@/lib/data';
import { Search, Sparkles, X } from 'lucide-react';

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
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    steps: string[];
    code: string;
    imageHint: string;
}

interface ProjectExplorerProps {
  sensors: Sensor[];
}

export function ProjectExplorer({ sensors }: ProjectExplorerProps) {
  const [selectedComponents, setSelectedComponents] = useState<Set<string>>(new Set());
  const [componentSearchTerm, setComponentSearchTerm] = useState('');
  const [customComponents, setCustomComponents] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [projectIdeas, setProjectIdeas] = useState<ProjectIdea[]>([]);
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

  const selectedSensorNames = useMemo(() => {
    return sensors
        .filter(c => selectedComponents.has(c.id))
        .map(c => c.name);
  }, [selectedComponents, sensors]);

  const handleCustomComponentKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!customComponents.includes(inputValue.trim())) {
        setCustomComponents(prev => [...prev, inputValue.trim()]);
      }
      setInputValue('');
    }
  };

  const handleRemoveCustomComponent = (componentToRemove: string) => {
    setCustomComponents(prev => prev.filter(c => c !== componentToRemove));
  };

  const handleGenerateIdeas = async () => {
    setIsLoading(true);
    setProjectIdeas([]);
    const combinedQuery = [...selectedSensorNames, ...customComponents];

    try {
      const result = await getAiSuggestions({ components: combinedQuery });
      if (result.error) {
        throw new Error(result.error);
      }
      if (result.projectIdeas) {
        const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
        const sortedIdeas = result.projectIdeas.sort((a, b) => {
            return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        });
        setProjectIdeas(sortedIdeas);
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
  };

  const filteredComponentPacks = useMemo(() => {
    if (!componentSearchTerm) {
      return componentPacks;
    }
    return componentPacks.map(pack => ({
      ...pack,
      components: pack.components.filter(component =>
        component.name.toLowerCase().includes(componentSearchTerm.toLowerCase())
      ),
    })).filter(pack => pack.components.length > 0);
  }, [componentSearchTerm]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="px-2">
            <h2 className="text-xl font-bold pt-2">Components</h2>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search components..."
                    className="pl-10 h-9"
                    value={componentSearchTerm}
                    onChange={e => setComponentSearchTerm(e.target.value)}
                />
            </div>
        </SidebarHeader>
        <SidebarContent>
          <Accordion type="multiple" defaultValue={['Easy', 'Medium', 'Hard']} className="w-full">
            {filteredComponentPacks.map(pack => (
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
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">AI Project Generator</h1>
                        <div className="md:hidden">
                            <SidebarTrigger />
                        </div>
                    </div>
                    <p className="text-muted-foreground text-lg">
                        Build your next electronics project. Select components, add a custom theme, and let AI generate your next idea.
                    </p>
                    
                    <div className="p-6 border rounded-lg bg-card space-y-4">
                        <Label htmlFor="custom-components" className="font-semibold">Add components or a project theme</Label>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Input
                                    id="custom-components"
                                    placeholder="Type a component or theme (e.g., Raspberry Pi, home security) and press Enter..."
                                    className="pl-4"
                                    value={inputValue}
                                    onChange={e => setInputValue(e.target.value)}
                                    onKeyDown={handleCustomComponentKeyDown}
                                />
                            </div>
                            <Button 
                                onClick={handleGenerateIdeas}
                                disabled={isLoading || (selectedComponents.size === 0 && customComponents.length === 0)}
                                className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-6"
                            >
                                <Sparkles className="mr-2 h-5 w-5" />
                                Generate Ideas
                            </Button>
                        </div>
                         <div className="flex flex-wrap gap-2 pt-2">
                            {customComponents.map((component, index) => (
                                <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1 text-sm bg-secondary/80">
                                    {component}
                                    <button onClick={() => handleRemoveCustomComponent(component)} className="ml-2 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                        <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
              <ProjectList ideas={projectIdeas} isLoading={isLoading} />
            </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

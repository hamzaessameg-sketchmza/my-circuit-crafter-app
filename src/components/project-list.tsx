"use client";

import Image from 'next/image';
import { Sparkles, Lightbulb, Code2, ListOrdered, Image as ImageIcon } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from './ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ProjectIdea {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: string[];
  code: string;
  imageHint: string;
}

interface ProjectListProps {
  ideas: ProjectIdea[];
  isLoading: boolean;
}

export function ProjectList({ ideas, isLoading }: ProjectListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card h-full">
        <Sparkles className="w-16 h-16 text-muted-foreground animate-pulse" />
        <h3 className="text-xl font-semibold mt-4">Generating Ideas...</h3>
        <p className="text-muted-foreground mt-2">The AI is crafting some project recipes for you.</p>
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
        <Lightbulb className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold">Welcome to CircuitCrafter</h3>
        <p className="text-muted-foreground mt-2">Select components from the sidebar, enter a query, and click "Generate Ideas" to start.</p>
      </div>
    );
  }

  return (
    <Accordion type="single" collapsible className="w-full">
    {ideas.map((idea, index) => {
        const placeholder = PlaceHolderImages.find(img =>
          img.imageHint.split(' ').some(hint => idea.imageHint.toLowerCase().includes(hint))
        );
        const imageUrl = placeholder ? placeholder.imageUrl : `https://picsum.photos/seed/${idea.imageHint.replace(/\s+/g, '-')}/600/400`;

        return (
            <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-left text-lg">
                <div className="flex justify-between w-full pr-4">
                    <span>{idea.title}</span>
                    <span className="text-sm font-medium text-muted-foreground">{idea.difficulty}</span>
                </div>
            </AccordionTrigger>
            <AccordionContent>
                <p className="mb-6 text-muted-foreground">{idea.description}</p>
                
                <div className="space-y-6">
                    <div>
                        <h4 className="font-semibold mb-2 text-foreground flex items-center gap-2 text-md"><ImageIcon className="w-4 h-4" /> Project Image</h4>
                        <Card>
                            <CardContent className="p-2">
                                <div className="relative aspect-video w-full overflow-hidden rounded-md">
                                    <Image
                                        src={imageUrl}
                                        alt={idea.title}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={idea.imageHint}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 text-foreground flex items-center gap-2 text-md"><ListOrdered className="w-4 h-4" /> High-Level Steps:</h4>
                        <ol className="list-decimal list-inside space-y-2 text-muted-foreground bg-card p-4 rounded-md border">
                            {idea.steps.map((step, stepIndex) => (
                                <li key={stepIndex} className="pl-2">{step}</li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 text-foreground flex items-center gap-2 text-md"><Code2 className="w-4 h-4" /> Example Code (Arduino)</h4>
                        <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-code border">
                            <code>{idea.code.trim()}</code>
                        </pre>
                    </div>
                </div>
            </AccordionContent>
            </AccordionItem>
        );
    })}
    </Accordion>
  );
}

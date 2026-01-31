import { Lightbulb, Sparkles } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ProjectIdea {
  title: string;
  description: string;
  steps: string[];
}

interface ProjectListProps {
  ideas: ProjectIdea[];
  isLoading: boolean;
}

export function ProjectList({ ideas, isLoading }: ProjectListProps) {
  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
            <Sparkles className="w-16 h-16 text-muted-foreground animate-pulse" />
            <h3 className="text-xl font-semibold">Generating Ideas...</h3>
            <p className="text-muted-foreground mt-2">The AI is thinking of creative projects for you.</p>
        </div>
    )
  }

  if (ideas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
        <Lightbulb className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold">No Projects Found</h3>
        <p className="text-muted-foreground mt-2">Enter a search term or select components to generate project ideas.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-accent"/>
            Project Ideas
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {ideas.map((idea, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left">{idea.title}</AccordionTrigger>
              <AccordionContent>
                  <p className="mb-4 text-muted-foreground">{idea.description}</p>
                  <h4 className="font-semibold mb-2 text-foreground">High-Level Steps:</h4>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                      {idea.steps.map((step, stepIndex) => (
                          <li key={stepIndex}>{step}</li>
                      ))}
                  </ol>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
    </div>
  );
}

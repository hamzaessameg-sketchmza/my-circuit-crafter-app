"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Sparkles, Loader2, Image as ImageIcon, ListOrdered, Code2 } from 'lucide-react';
import { getAiSuggestions } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';

interface ProjectIdea {
  title: string;
  description: string;
  steps: string[];
  code: string;
  imageHint: string;
}

interface AiSuggesterProps {
  selectedSensors: string[];
}

export function AiSuggester({ selectedSensors }: AiSuggesterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setIdeas([]);
    try {
      const result = await getAiSuggestions({ components: selectedSensors });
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
      setIsOpen(false);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error.message || 'Could not fetch AI project suggestions. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onOpenChange = (open: boolean) => {
    if (open && selectedSensors.length > 0) {
        handleSuggest();
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button 
            disabled={selectedSensors.length === 0}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
            <Sparkles className="mr-2 h-4 w-4" />
            AI Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-accent" />
            AI Project Ideas
          </DialogTitle>
          <DialogDescription>
            Based on your selection of: {selectedSensors.join(', ')}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto pr-4">
            {isLoading ? (
                <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card h-full">
                    <Sparkles className="w-16 h-16 text-muted-foreground animate-pulse" />
                    <h3 className="text-xl font-semibold mt-4">Generating Ideas...</h3>
                    <p className="text-muted-foreground mt-2">The AI is crafting some project recipes for you.</p>
                </div>
            ) : (
                <Accordion type="single" collapsible className="w-full">
                {ideas.map((idea, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-left text-lg">{idea.title}</AccordionTrigger>
                    <AccordionContent>
                        <p className="mb-6 text-muted-foreground">{idea.description}</p>
                        
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-semibold mb-2 text-foreground flex items-center gap-2 text-md"><ImageIcon className="w-4 h-4" /> Project Image</h4>
                                <Card>
                                    <CardContent className="p-2">
                                        <div className="relative aspect-video w-full overflow-hidden rounded-md">
                                            <Image
                                                src={`https://picsum.photos/seed/${idea.imageHint.replace(/\s+/g, '-')}/600/400`}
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
                ))}
                </Accordion>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

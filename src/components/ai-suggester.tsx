"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Sparkles, Loader2 } from 'lucide-react';
import { getAiSuggestions } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

interface AiSuggesterProps {
  selectedSensors: string[];
}

export function AiSuggester({ selectedSensors }: AiSuggesterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ideas, setIdeas] = useState<string[]>([]);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setIdeas([]);
    setIsOpen(true);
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

  return (
    <>
      <Button 
        onClick={handleSuggest} 
        disabled={selectedSensors.length === 0 || isLoading}
        className="bg-accent hover:bg-accent/90 text-accent-foreground"
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        AI Suggestions
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              AI Project Ideas
            </DialogTitle>
            <DialogDescription>
              Based on your selection of: {selectedSensors.join(', ')}
            </DialogDescription>
          </DialogHeader>
          {isLoading ? (
            <div className="flex items-center justify-center p-10">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {ideas.map((idea, index) => (
                  <li key={index} className="text-foreground">{idea}</li>
                ))}
              </ul>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

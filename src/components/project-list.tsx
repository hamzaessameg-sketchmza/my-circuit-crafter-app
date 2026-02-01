"use client";

import Image from 'next/image';
import { Lightbulb, Code2, ListOrdered, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from './ui/skeleton';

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
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
            <Card key={i} className="flex flex-col">
                <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                </CardHeader>
                <CardContent className="flex-grow">
                    <Skeleton className="h-10 w-full mb-4" />
                    <Skeleton className="aspect-video w-full" />
                </CardContent>
            </Card>
        ))}
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
        <Lightbulb className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold">Welcome to CircuitCrafter</h3>
        <p className="text-muted-foreground mt-2 max-w-md mx-auto">Select components from the sidebar, add your own, or type a project theme. Then click "Generate Ideas" to start your creative journey.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
    {ideas.map((idea, index) => {
        const placeholder = PlaceHolderImages.find(img =>
          img.imageHint.split(' ').some(hint => idea.imageHint.toLowerCase().includes(hint))
        );
        const imageUrl = placeholder ? placeholder.imageUrl : `https://picsum.photos/seed/${idea.imageHint.replace(/\s+/g, '-')}/600/400`;

        return (
            <Card key={index} className="overflow-hidden flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <CardTitle className="text-lg md:text-xl">{idea.title}</CardTitle>
                        <Badge
                        variant={idea.difficulty === 'Advanced' ? 'destructive' : 'default'}
                        className={cn('shrink-0', {
                            'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800': idea.difficulty === 'Beginner',
                            'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800': idea.difficulty === 'Intermediate',
                            'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800': idea.difficulty === 'Advanced',
                        })}
                        >
                        {idea.difficulty}
                        </Badge>
                    </div>
                    <CardDescription className="pt-2">{idea.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col -mt-2">
                    <Tabs defaultValue="image" className="w-full flex-grow flex flex-col">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="image" className="gap-1"><ImageIcon className="w-4 h-4"/>Image</TabsTrigger>
                            <TabsTrigger value="steps" className="gap-1"><ListOrdered className="w-4 h-4"/>Steps</TabsTrigger>
                            <TabsTrigger value="code" className="gap-1"><Code2 className="w-4 h-4"/>Code</TabsTrigger>
                        </TabsList>
                        <TabsContent value="image" className="flex-grow mt-4 rounded-md overflow-hidden border">
                            <div className="relative aspect-video w-full">
                                <Image
                                    src={imageUrl}
                                    alt={idea.title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={idea.imageHint}
                                />
                            </div>
                        </TabsContent>
                        <TabsContent value="steps" className="flex-grow mt-4 text-sm">
                            <ol className="list-decimal list-inside space-y-2 text-muted-foreground bg-card p-4 rounded-md border h-full">
                                {idea.steps.map((step, stepIndex) => (
                                    <li key={stepIndex} className="pl-2">{step}</li>
                                ))}
                            </ol>
                        </TabsContent>
                        <TabsContent value="code" className="flex-grow mt-4 text-sm">
                            <pre className="bg-muted p-4 rounded-md overflow-x-auto font-code border h-full text-sm leading-relaxed">
                                <code>{idea.code.trim()}</code>
                            </pre>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        );
    })}
    </div>
  );
}

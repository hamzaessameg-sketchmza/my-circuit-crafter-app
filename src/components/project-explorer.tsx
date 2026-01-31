"use client";

import { useState, useMemo } from 'react';
import type { Project, Sensor } from '@/lib/types';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ProjectList } from '@/components/project-list';
import { AiSuggester } from './ai-suggester';
import { iconMap } from '@/lib/icons';

interface ProjectExplorerProps {
  sensors: Sensor[];
  projects: Project[];
}

export function ProjectExplorer({ sensors, projects }: ProjectExplorerProps) {
  const [selectedSensors, setSelectedSensors] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [difficulty, setDifficulty] = useState('All');

  const handleSensorChange = (sensorId: string, checked: boolean) => {
    setSelectedSensors(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(sensorId);
      } else {
        newSet.delete(sensorId);
      }
      return newSet;
    });
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const searchMatch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const difficultyMatch = difficulty === 'All' || project.difficulty === difficulty;

      const sensorMatch =
        selectedSensors.size === 0 ||
        Array.from(selectedSensors).every(sensorId => project.components.includes(sensorId));

      return searchMatch && difficultyMatch && sensorMatch;
    });
  }, [projects, searchTerm, difficulty, selectedSensors]);

  const selectedSensorNames = useMemo(() => {
    return sensors
      .filter(sensor => selectedSensors.has(sensor.id))
      .map(sensor => sensor.name);
  }, [sensors, selectedSensors]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-xl font-bold">Filters</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Sensors</SidebarGroupLabel>
            <SidebarGroupContent className="space-y-2">
              {sensors.map(sensor => {
                const Icon = iconMap[sensor.icon];
                return (
                  <div key={sensor.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={sensor.id}
                      onCheckedChange={(checked) => handleSensorChange(sensor.id, !!checked)}
                      checked={selectedSensors.has(sensor.id)}
                    />
                    <Label htmlFor={sensor.id} className="flex items-center gap-2 cursor-pointer">
                      {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                      {sensor.name}
                    </Label>
                  </div>
                );
              })}
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Difficulty</SidebarGroupLabel>
            <SidebarGroupContent>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger>
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Levels</SelectItem>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <Input
              placeholder="Search projects by name or description..."
              className="flex-1"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <AiSuggester selectedSensors={selectedSensorNames} />
          </div>
          <ProjectList projects={filteredProjects} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

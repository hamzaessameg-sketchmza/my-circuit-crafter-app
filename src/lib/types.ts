import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export type Sensor = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  components: string[]; // Array of sensor/component IDs
  image: string; // Placeholder image ID
  schematic: string; // Placeholder image ID
  code: string;
  instructions: string[];
};

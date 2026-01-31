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
  components: string[]; // array of component ids
  image: string; // id of placeholder image
  schematic: string; // id of placeholder image for schematic
  code: string;
  instructions: string[];
};

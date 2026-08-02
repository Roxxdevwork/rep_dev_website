export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface TechItem {
  id: string;
  name: string;
  iconName: string; // We'll map this in the component
  category: "Frontend" | "Backend" | "AI & Tools";
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
}

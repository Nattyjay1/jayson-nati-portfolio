export type ProjectCategory =
  | "Software Development"
  | "Cybersecurity"
  | "Automation / Lab";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  technologies: string[];
  image?: string;

  gallery?: string[];
  
  github?: string;
  demo?: string;
  featured: boolean;
  public: boolean;
  status: "Completed" | "In Development";
  highlights: string[];
}
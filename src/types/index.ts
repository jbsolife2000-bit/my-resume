export interface Message { role: 'user' | 'assistant'; content: string; }
export interface Project { title: string; description: string; image: string; tags: string[]; link: string; details?: string[]; }
export interface Experience { id: number; role: string; company: string; period: string; description: string[]; skills: string[]; }
export interface SkillGroup { name: string; skills: string[]; }

export interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
  achievements: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  email: string;
  location: string;
  bio: string;
  github?: string;
  linkedin?: string;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
}
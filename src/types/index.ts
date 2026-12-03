export interface Project { title: string; description: string; features: string[]; stack: string[]; status: 'In progress' | 'Completed'; github?: string; demo?: string; }
export interface SocialLink { label: string; href: string; }

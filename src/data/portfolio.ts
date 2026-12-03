import type { Project, SocialLink } from '../types';
export const personal = {
  name: 'Aayush Chaurasiya',
  role: 'Python Backend Developer in the making',
  location: 'Surat, Gujarat, India',
  intro: 'I’m an Information Technology student building a strong foundation in Python and software development. My current goal is to grow into a Python Backend Developer, while working toward a future in AI/ML.',
  email: 'aayushraj9130@gmail.com',
  github: 'https://github.com/ayushraj9130',
  linkedin: 'https://www.linkedin.com/in/chaurasiya-aayush-35ba352b3/',
  resumePath: '/resume/Aayush_Chaurasiya_Resume.pdf',
  profileImage: '/images/Aayush_img.jpeg',
};
export const skills = [
  { title: 'Programming', items: [{ name: 'Python', verified: true }] },
  { title: 'Python concepts', items: ['Object-Oriented Programming', 'File Handling', 'Exception Handling', 'Modules & Packages'].map(name => ({ name, verified: true })) },
];
export const learningNote = 'Additional backend, database, developer-tool and AI/ML skills will be added here as they are actively studied and can be demonstrated.';
export const projects: Project[] = [{
  title: 'Personal Finance Manager',
  description: 'A Python learning project focused on organizing personal finance records with a modular application structure.',
  features: ['User registration and login', 'Profile management', 'Transaction management', 'Separate modules for clearer organization'],
  stack: ['Python', 'OOP', 'File handling', 'Modules & packages'],
  status: 'In progress',
}];
export const education = [
  { qualification: 'B.Tech — Information Technology', institution: 'NIIST, RGPV Bhopal', period: 'Currently pursuing · 5th Semester', detail: 'Bachelor of Technology' },
  { qualification: 'Diploma — Information Technology', institution: 'Government Polytechnic, Valsad · GTU', period: 'Completed 2025', detail: 'Diploma' },
];
export const languages = ['English', 'Hindi', 'Gujarati'];
export const socials: SocialLink[] = [
  ...(personal.github ? [{ label: 'GitHub', href: personal.github }] : []),
  ...(personal.linkedin ? [{ label: 'LinkedIn', href: personal.linkedin }] : []),
];

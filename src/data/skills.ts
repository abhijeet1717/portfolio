export interface SkillCategory {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML & CSS'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    name: 'Tools',
    skills: ['Git', 'Vite', 'Docker', 'Figma', 'Vercel', 'Framer Motion'],
  },
]

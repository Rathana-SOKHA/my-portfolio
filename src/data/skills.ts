import type { SkillGroup } from '@/types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    color: 'lime',
    skills: [
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'next' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'HTML/CSS', icon: 'html' },
    ],
  },
  {
    id: 'backend',
    color: 'violet',
    skills: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'Python/FastAPI', icon: 'python' },
      { name: 'Java Spring Boot', icon: 'spring' },
    ],
  },
  {
    id: 'database',
    color: 'lime',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
  {
    id: 'tools',
    color: 'violet',
    skills: [
      { name: 'Git/GitHub', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Figma', icon: 'figma' },
      { name: 'CI/CD', icon: 'cicd' },
      { name: 'AWS/EC2', icon: 'aws' },
      { name: 'Power BI', icon: 'powerbi' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Jira', icon: 'jira' },
      { name: 'MobaXterm', icon: 'mobaxterm' },
    ],
  },
]

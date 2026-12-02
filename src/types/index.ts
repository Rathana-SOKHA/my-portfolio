export type Lang = 'en' | 'km'
export type Theme = 'dark' | 'light'
export type Localized = Record<Lang, string>
export type BrandColor = 'lime' | 'violet'

export type TechIconName =
  'react'
  | 'next'
  | 'vue'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'bootstrap'
  | 'html'
  | 'node'
  | 'express'
  | 'php'
  | 'laravel'
  | 'python'
  | 'spring'
  | 'mysql'
  | 'mongodb'
  | 'postgresql'
  | 'git'
  | 'docker'
  | 'vercel'
  | 'figma'
  | 'cicd'
  | 'aws'
  | 'powerbi'
  | 'postman'
  | 'vscode'
  | 'jira'
  | 'mobaxterm'

export type SocialIconName = 'github' | 'linkedin' | 'telegram' | 'mail' | 'phone' | 'external'

export type ProjectId = 'weatherly' | 'taskboard' | 'shelf' | 'pixelpay' | 'commitly' | 'dashly'
export type ProjectCategory = 'frontend' | 'fullstack' | 'tools'
export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'tools'

export interface Skill {
  name: string
  icon: TechIconName
}

export interface SkillGroup {
  id: SkillGroupId
  color: BrandColor
  skills: Skill[]
}

export interface Project {
  id: ProjectId
  title: string
  category: ProjectCategory
  description: Localized
  stack: string[]
  color: BrandColor
  githubUrl: string
  demoUrl: string
}

export interface TimelineEntry {
  id: string
  title: Localized
  organization: Localized
  period: Localized
  description: Localized
}

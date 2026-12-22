export type ProjectId = 'brewmance' | 'brainplay' | 'greenhell' | 'attendance' | 'libcore'

export type SectionId = 'about' | 'work' | 'toolkit' | 'journey' | 'contact'

export type SkillLevel = 'Core' | 'Working' | 'Familiar'

export interface NavItem {
  id: SectionId
  label: string
  index: string
}

export interface Profile {
  name: string
  firstName: string
  lastName: string
  shortName: string
  initials: string
  role: string
  discipline: string
  availability: string
  location: string
  timeZone: string
  email: string
  school: string
  degree: string
  resumeUrl: string
  heroIntro: string
  aboutParagraphs: string[]
  atAGlance: { label: string; value: string }[]
  principles: { title: string; body: string }[]
}

export interface Skill {
  name: string
  level: SkillLevel
  note: string
  usedIn: string[]
}

export interface SkillGroup {
  id: string
  label: string
  index: string
  summary: string
  skills: Skill[]
}

export interface ProjectGalleryItem {
  src: string
  alt: string
  caption: string
}

export interface Project {
  id: ProjectId
  index: string
  title: string
  tagline: string
  category: string
  year: string
  role: string
  status: string
  accent: string
  summary: string
  cover: string | null
  coverAlt: string
  stack: string[]
  stats: { value: string; label: string }[]
  context: string
  built: string
  details: string[]
  gallery: ProjectGalleryItem[]
  note?: string
}

export interface TimelineEntry {
  id: string
  period: string
  kind: string
  title: string
  org: string
  location?: string
  body: string
  tags: string[]
}

export interface SocialLink {
  label: string
  href: string
}

export interface ResumeConfig {
  /** Path under public/ — served as /resume.pdf */
  path: string
  /** Suggested filename when user downloads */
  downloadFileName: string
}

export interface SiteConfig {
  name: string
  role: string
  tagline: string
  email: string
  location: string
  bio: string[]
  socialLinks: SocialLink[]
  resume: ResumeConfig
}

export const site: SiteConfig = {
  name: 'Abhijeet Srivastava',
  role: 'Backend Developer',
  tagline: 'I build thoughtful digital experiences with clean code and attention to detail.',
  email: 'abhijeetrajmzp01@gmail.com',
  location: 'Mirzapur, Uttar Pradesh, India',
  bio: [
    'I am a developer passionate about building backend services. I enjoy turning complex problems into simple, elegant solutions.',
    'When I am not coding, you can find me exploring new technologies, contributing to open source, or sharing what I learn with the community.',
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/abhijeet1717' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijeet-srivastava-468700200/' },
  ],
  resume: {
    path: '/resume.pdf',
    downloadFileName: 'Abhijeet-Srivastava-Resume.pdf',
  },
}

export interface Project {
  title: string
  description: string
  tech: string[]
  liveUrl?: string
  repoUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Kinnet',
    description:
      `Architected and developed backend services for a scalable professional networking platform enabling user profiles, connections,
messaging, and activity feeds.`,
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Sequelize' ],
  },
  {
    title: 'Toki',
    description:
      `Designed and implemented RESTful APIs for features like KYC verification, transaction history, wallet top-ups, and real-time balance
updates, and notifications.`,
    tech: ['React', 'Express', 'MongoDB', 'JWT', 'Mongoose'],
  },
  {
    title: 'Notes App',
    description:
      'A mobile-first notes application that allows users to create, update, and manage notes with a clean and responsive user interface.',
    tech: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express']
  }
]

export interface Experience {
  company: string
  role: string
  period: string
  bullets: string[]
}

export const experience: Experience[] = [
  {
    company: 'Appinventiv.',
    role: 'Software Engineer (Nodejs)',
    period: '2023 — Present',
    bullets: [
      'Developed and maintained scalable RESTful APIs using Node.js, Express, and related technologies for multiple high-traffic applications.',
      'Improved backend performance by designing optimized MongoDB/PostgreSQL queries, reducing average query latency and page load performance by 40% through code splitting and asset optimization.',
      `Collaborated with cross-functional teams (frontend, QA, DevOps, product managers) to gather requirements, design technical solutions,
and deliver features on time.`,
    ]
  },
]

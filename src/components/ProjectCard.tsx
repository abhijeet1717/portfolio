import { motion } from 'framer-motion'
import type { Project } from '../data/projects'
import { staggerItem } from '../lib/motion'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
    >
      <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
      <p className="mt-3 flex-1 text-muted leading-relaxed">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-background px-2.5 py-1 text-xs text-muted ring-1 ring-border"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Live demo →
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Source code
          </a>
        )}
      </div>
    </motion.article>
  )
}

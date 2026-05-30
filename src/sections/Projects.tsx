import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'
import { staggerContainer, viewportOnce } from '../lib/motion'

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Selected work that highlights what I build and how I think."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>
    </Section>
  )
}

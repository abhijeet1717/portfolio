import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { skillCategories } from '../data/skills'
import { staggerContainer, staggerItem, viewportOnce } from '../lib/motion'

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies and tools I work with regularly."
      className="bg-card/30"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="grid gap-8 md:grid-cols-3"
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.name}
            variants={staggerItem}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md bg-background px-3 py-1.5 text-sm text-muted ring-1 ring-border"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

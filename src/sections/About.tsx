import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { site } from '../data/site'
import { fadeInUp, viewportOnce } from '../lib/motion'

export function About() {
  return (
    <Section id="about" title="About" subtitle="A bit about who I am and what I do.">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
        }}
        className="max-w-3xl space-y-6"
      >
        {site.bio.map((paragraph) => (
          <motion.p
            key={paragraph.slice(0, 40)}
            variants={fadeInUp}
            className="text-lg leading-relaxed text-muted"
          >
            {paragraph}
          </motion.p>
        ))}
      </motion.div>
    </Section>
  )
}

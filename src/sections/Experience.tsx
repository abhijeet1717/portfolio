import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { experience } from '../data/experience'
import { fadeInUp, staggerContainer, staggerItem, viewportOnce } from '../lib/motion'

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Where I've worked and what I've contributed."
      className="bg-card/30"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="relative space-y-0"
      >
        <div
          className="absolute left-[7px] top-2 bottom-2 hidden w-px bg-border md:block"
          aria-hidden
        />
        {experience.map((job, index) => (
          <motion.div
            key={`${job.company}-${job.period}`}
            variants={staggerItem}
            className="relative pb-12 last:pb-0 md:pl-10"
          >
            <div
              className="absolute left-0 top-2 hidden h-3.5 w-3.5 rounded-full border-2 border-accent bg-background md:block"
              aria-hidden
            />
            <motion.div variants={fadeInUp}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                <span className="text-sm text-muted">{job.period}</span>
              </div>
              <p className="mt-1 font-medium text-accent">{job.company}</p>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 50)}
                    className="flex gap-3 text-muted leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
            {index < experience.length - 1 && (
              <div className="mt-8 border-b border-border md:hidden" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

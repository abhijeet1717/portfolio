import { motion } from 'framer-motion'
import { ResumeDownloadLink } from '../components/ResumeDownloadLink'
import { useResume } from '../hooks/useResume'
import { site } from '../data/site'
import { fadeInUp } from '../lib/motion'

export function Hero() {
  const { openPreview } = useResume()

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 items-center px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.p
            variants={fadeInUp}
            className="mb-4 text-sm font-medium uppercase tracking-widest text-accent"
          >
            {site.role}
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m {site.name}
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-lg text-muted md:text-xl leading-relaxed"
          >
            {site.tagline}
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-hover"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={openPreview}
              className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Preview resume
            </button>
            <ResumeDownloadLink className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent">
              Download resume
            </ResumeDownloadLink>
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="mt-8 text-sm text-muted"
          >
            {site.location}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

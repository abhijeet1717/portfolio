import { motion } from 'framer-motion'
import { ResumeDownloadLink } from '../components/ResumeDownloadLink'
import { Section } from '../components/Section'
import { useResume } from '../hooks/useResume'
import { site } from '../data/site'
import { fadeInUp, staggerContainer, staggerItem, viewportOnce } from '../lib/motion'

export function Contact() {
  const { openPreview } = useResume()
  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Interested in working together? I'd love to hear from you."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-xl"
      >
        <motion.p variants={fadeInUp} className="text-lg text-muted leading-relaxed">
          The fastest way to reach me is by email. I typically respond within a few
          business days.
        </motion.p>

        <motion.div variants={staggerItem} className="mt-8">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent-hover"
          >
            {site.email}
          </a>
        </motion.div>

        <motion.ul variants={staggerContainer} className="mt-10 flex flex-wrap gap-4">
          {site.socialLinks.map((link) => (
            <motion.li key={link.href} variants={staggerItem}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          variants={staggerItem}
          className="mt-8 flex flex-wrap gap-4 border-t border-border pt-8"
        >
          <button
            type="button"
            onClick={openPreview}
            className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            Preview resume
          </button>
          <ResumeDownloadLink className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent">
            Download resume
          </ResumeDownloadLink>
        </motion.div>
      </motion.div>
    </Section>
  )
}

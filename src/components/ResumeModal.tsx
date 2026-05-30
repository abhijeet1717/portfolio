import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useResume } from '../hooks/useResume'

export function ResumeModal() {
  const { isOpen, closePreview, resumePath, downloadFileName } = useResume()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePreview()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closePreview])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6">
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close resume preview"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={closePreview}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 md:px-6">
              <h2
                id="resume-modal-title"
                className="text-lg font-semibold text-foreground"
              >
                Resume
              </h2>
              <div className="flex items-center gap-3">
                <a
                  href={resumePath}
                  download={downloadFileName}
                  className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-accent-hover"
                >
                  Download
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreview}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  aria-label="Close"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-background p-2 md:p-4">
              <iframe
                src={resumePath}
                title="Resume preview"
                className="h-full w-full rounded-lg border border-border bg-white"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

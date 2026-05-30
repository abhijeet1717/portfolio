import type { ReactNode } from 'react'
import { site } from '../data/site'

interface ResumeDownloadLinkProps {
  className?: string
  children: ReactNode
}

export function ResumeDownloadLink({ className, children }: ResumeDownloadLinkProps) {
  return (
    <a
      href={site.resume.path}
      download={site.resume.downloadFileName}
      className={className}
    >
      {children}
    </a>
  )
}

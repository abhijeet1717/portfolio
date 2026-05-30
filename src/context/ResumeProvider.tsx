import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { site } from '../data/site'
import { ResumeContext } from './resume-context'

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const openPreview = useCallback(() => setIsOpen(true), [])
  const closePreview = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({
      isOpen,
      openPreview,
      closePreview,
      resumePath: site.resume.path,
      downloadFileName: site.resume.downloadFileName,
    }),
    [isOpen, openPreview, closePreview],
  )

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  )
}

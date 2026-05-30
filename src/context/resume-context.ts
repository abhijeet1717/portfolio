import { createContext } from 'react'

export interface ResumeContextValue {
  isOpen: boolean
  openPreview: () => void
  closePreview: () => void
  resumePath: string
  downloadFileName: string
}

export const ResumeContext = createContext<ResumeContextValue | null>(null)

import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-6 py-20 md:py-28 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-lg text-muted">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}

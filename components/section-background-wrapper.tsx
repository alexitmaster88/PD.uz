"use client"

import type { ReactNode } from "react"

interface SectionBackgroundWrapperProps {
  children: ReactNode
}

const SectionBackgroundWrapper = ({
  children,
}: SectionBackgroundWrapperProps) => {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="relative z-10 bg-white/20 rounded-lg p-6">
        {children}
      </div>
    </section>
  )
}

export default SectionBackgroundWrapper

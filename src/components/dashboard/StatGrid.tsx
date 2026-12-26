import type { ReactNode } from 'react'

export function StatGrid({ children }: { children: ReactNode }) {
  return <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">{children}</section>
}

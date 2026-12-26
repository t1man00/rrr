import type { ReactNode } from 'react'

export function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto flex min-h-svh max-w-5xl flex-col gap-6 p-4 sm:p-6">{children}</div>
}

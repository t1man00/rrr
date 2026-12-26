import type { ReactNode } from 'react'

type HeaderProps = { title: string; children?: ReactNode }

export function Header({ title, children }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-2">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {children}
    </header>
  )
}

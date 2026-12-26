import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'

type StatCardProps = { label: string; children: ReactNode }

export function StatCard({ label, children }: StatCardProps) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription>{label}</CardDescription>
      </CardHeader>
      <CardContent className="text-2xl font-semibold tabular-nums">{children}</CardContent>
    </Card>
  )
}

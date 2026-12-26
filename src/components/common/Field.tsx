import type { ReactNode } from 'react'
import { Label } from '@/components/ui/label'

type FieldProps = { id: string; label: string; children: ReactNode }

export function Field({ id, label, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CATEGORIES } from '@/types'
import type { ReactNode } from 'react'

type CategorySelectProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  /** Дополнительные пункты перед списком категорий */
  children?: ReactNode
}

export function CategorySelect({ id, value, onChange, children }: CategorySelectProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} aria-label="Категория" className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {children}
        {CATEGORIES.map((category) => (
          <SelectItem key={category} value={category}>
            {category}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

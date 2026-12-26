import { CategorySelect } from '@/components/inventory/CategorySelect'
import { Input } from '@/components/ui/input'
import { SelectItem } from '@/components/ui/select'

type ProductToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
}

export function ProductToolbar(props: ProductToolbarProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_14rem]">
      <Input
        type="search"
        aria-label="Поиск по названию"
        placeholder="Поиск по названию"
        value={props.search}
        onChange={(event) => props.onSearchChange(event.target.value)}
      />
      <CategorySelect value={props.category} onChange={props.onCategoryChange}>
        <SelectItem value="all">Все категории</SelectItem>
      </CategorySelect>
    </div>
  )
}

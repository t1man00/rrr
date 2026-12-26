import { Badge } from '@/components/ui/badge'
import type { Product } from '@/types'

export function StockBadge({ product }: { product: Product }) {
  if (product.quantity === 0) return <Badge variant="destructive">Нет в наличии</Badge>
  if (product.quantity <= product.minQuantity) return <Badge variant="outline">Мало</Badge>
  return <Badge variant="secondary">В наличии</Badge>
}

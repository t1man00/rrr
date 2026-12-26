import type { ReactNode } from 'react'
import { StockBadge } from '@/components/inventory/StockBadge'
import { TableCell, TableRow } from '@/components/ui/table'
import { formatMoney } from '@/lib/format'
import type { Product } from '@/types'

type ProductRowProps = { product: Product; children: ReactNode }

export function ProductRow({ product, children }: ProductRowProps) {
  return (
    <TableRow>
      <TableCell className="font-medium">{product.name}</TableCell>
      <TableCell>{product.category}</TableCell>
      <TableCell className="text-right tabular-nums">{formatMoney(product.price)}</TableCell>
      <TableCell className="text-right tabular-nums">{product.quantity}</TableCell>
      <TableCell>
        <StockBadge product={product} />
      </TableCell>
      <TableCell>
        <div className="flex justify-end gap-1">{children}</div>
      </TableCell>
    </TableRow>
  )
}

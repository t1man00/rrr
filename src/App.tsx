import { useState } from 'react'
import { Panel } from '@/components/common/Panel'
import { StatCard } from '@/components/dashboard/StatCard'
import { StatGrid } from '@/components/dashboard/StatGrid'
import { ProductForm } from '@/components/inventory/ProductForm'
import { ProductRow } from '@/components/inventory/ProductRow'
import { ProductTable } from '@/components/inventory/ProductTable'
import { ProductToolbar } from '@/components/inventory/ProductToolbar'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Header } from '@/components/layout/Header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useProducts } from '@/hooks/useProducts'
import { formatMoney } from '@/lib/format'

export default function App() {
  const { products, addProduct, changeQuantity, removeProduct } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const query = search.trim().toLowerCase()
  const visible = products.filter(
    (item) =>
      (category === 'all' || item.category === category) && item.name.toLowerCase().includes(query),
  )
  const units = products.reduce((sum, item) => sum + item.quantity, 0)
  const total = products.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const lowStock = products.filter((item) => item.quantity <= item.minQuantity).length

  return (
    <DashboardLayout>
      <Header title="Склад магазина">
        <Badge variant="outline">Показано: {visible.length} из {products.length}</Badge>
      </Header>

      <StatGrid>
        <StatCard label="Наименований">{products.length}</StatCard>
        <StatCard label="Единиц на складе">{units}</StatCard>
        <StatCard label="Стоимость склада">{formatMoney(total)}</StatCard>
        <StatCard label="Нужно пополнить">{lowStock}</StatCard>
      </StatGrid>

      <Panel title="Новый товар">
        <ProductForm onAdd={addProduct} />
      </Panel>

      <Panel title="Товары">
        <ProductToolbar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
        />
        <ProductTable>
          {visible.map((product) => (
            <ProductRow key={product.id} product={product}>
              <Button
                size="icon-sm"
                variant="outline"
                aria-label={`Списать 1: ${product.name}`}
                disabled={product.quantity === 0}
                onClick={() => changeQuantity(product.id, -1)}
              >
                −
              </Button>
              <Button
                size="icon-sm"
                variant="outline"
                aria-label={`Принять 1: ${product.name}`}
                onClick={() => changeQuantity(product.id, 1)}
              >
                +
              </Button>
              <Button size="sm" variant="destructive" onClick={() => removeProduct(product.id)}>
                Удалить
              </Button>
            </ProductRow>
          ))}
        </ProductTable>
        {visible.length === 0 && <p className="text-muted-foreground">Товары не найдены.</p>}
      </Panel>
    </DashboardLayout>
  )
}

import { useEffect, useState } from 'react'
import { initialProducts } from '@/data/products'
import type { NewProduct, Product } from '@/types'

const STORAGE_KEY = 'warehouse-products'

function loadProducts(): Product[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    return Array.isArray(saved) ? (saved as Product[]) : initialProducts
  } catch {
    return initialProducts
  }
}

export function useProducts() {
  const [products, setProducts] = useState(loadProducts)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  }, [products])

  function addProduct(product: NewProduct) {
    setProducts((list) => [...list, { ...product, id: crypto.randomUUID() }])
  }

  function changeQuantity(id: string, delta: number) {
    setProducts((list) =>
      list.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
      ),
    )
  }

  function removeProduct(id: string) {
    setProducts((list) => list.filter((item) => item.id !== id))
  }

  return { products, addProduct, changeQuantity, removeProduct }
}

export const CATEGORIES = ['Продукты', 'Напитки', 'Бытовая химия', 'Канцелярия'] as const

export type Category = (typeof CATEGORIES)[number]

export type Product = {
  id: string
  name: string
  category: Category
  quantity: number
  minQuantity: number
  price: number
}

export type NewProduct = Omit<Product, 'id'>

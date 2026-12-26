import type { Product } from '@/types'

export const initialProducts: Product[] = [
  { id: '1', name: 'Рис, 1 кг', category: 'Продукты', quantity: 42, minQuantity: 10, price: 650 },
  { id: '2', name: 'Макароны, 450 г', category: 'Продукты', quantity: 8, minQuantity: 15, price: 320 },
  { id: '3', name: 'Вода, 1.5 л', category: 'Напитки', quantity: 120, minQuantity: 30, price: 210 },
  { id: '4', name: 'Сок яблочный, 1 л', category: 'Напитки', quantity: 0, minQuantity: 12, price: 590 },
  { id: '5', name: 'Стиральный порошок, 3 кг', category: 'Бытовая химия', quantity: 14, minQuantity: 5, price: 3490 },
  { id: '6', name: 'Тетрадь, 48 листов', category: 'Канцелярия', quantity: 200, minQuantity: 40, price: 180 },
]

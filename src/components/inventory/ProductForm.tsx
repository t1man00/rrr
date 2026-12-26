import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { Field } from '@/components/common/Field'
import { CategorySelect } from '@/components/inventory/CategorySelect'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CATEGORIES, type Category, type NewProduct } from '@/types'

const emptyForm = {
  name: '',
  category: CATEGORIES[0] as string,
  quantity: '',
  minQuantity: '',
  price: '',
}

export function ProductForm({ onAdd }: { onAdd: (product: NewProduct) => void }) {
  // Все поля управляемые: значение живёт в состоянии React
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function bind(key: keyof typeof emptyForm) {
    return {
      id: key,
      value: form[key],
      onChange: (event: ChangeEvent<HTMLInputElement>) =>
        setForm({ ...form, [key]: event.target.value }),
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = form.name.trim()
    if (!name) {
      setError('Введите название товара')
      return
    }
    onAdd({
      name,
      category: form.category as Category,
      quantity: Number(form.quantity),
      minQuantity: Number(form.minQuantity),
      price: Number(form.price),
    })
    setForm(emptyForm)
    setError('')
  }

  return (
    <form className="grid items-end gap-4 sm:grid-cols-3" onSubmit={handleSubmit}>
      <Field id="name" label="Название">
        <Input {...bind('name')} required />
      </Field>
      <Field id="category" label="Категория">
        <CategorySelect
          id="category"
          value={form.category}
          onChange={(category) => setForm({ ...form, category })}
        />
      </Field>
      <Field id="price" label="Цена, ₸">
        <Input {...bind('price')} type="number" min="0" required />
      </Field>
      <Field id="quantity" label="Количество">
        <Input {...bind('quantity')} type="number" min="0" step="1" required />
      </Field>
      <Field id="minQuantity" label="Минимальный остаток">
        <Input {...bind('minQuantity')} type="number" min="0" step="1" required />
      </Field>
      <Button type="submit">Добавить товар</Button>
      {error && (
        <p role="alert" className="text-destructive sm:col-span-3">
          {error}
        </p>
      )}
    </form>
  )
}

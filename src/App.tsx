import { useState, type SubmitEvent } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type Hello = { message: string; time: string }

export default function App() {
  const [name, setName] = useState('')
  const [data, setData] = useState<Hello | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await fetch(`/api/hello?${new URLSearchParams({ name })}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setData(await response.json())
    } catch (cause) {
      setData(null)
      setError(cause instanceof Error ? cause.message : 'Неизвестная ошибка')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Vite + React + shadcn/ui</CardTitle>
          <CardDescription>
            Запрос уходит в Cloudflare Worker на <code>/api/hello</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex gap-2" onSubmit={handleSubmit}>
            <Input
              aria-label="Ваше имя"
              placeholder="Ваше имя"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Отправка…' : 'Отправить'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="min-h-14 gap-2" aria-live="polite">
          {error && <p className="text-destructive">{error}</p>}
          {data && (
            <>
              <p>{data.message}</p>
              <Badge variant="secondary">
                {new Date(data.time).toLocaleTimeString('ru-RU')}
              </Badge>
            </>
          )}
        </CardFooter>
      </Card>
    </main>
  )
}

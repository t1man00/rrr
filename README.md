# rrr

Демо: Vite, React, TypeScript, Tailwind CSS, shadcn/ui и Cloudflare Vite plugin.

```sh
npm install
npm run dev        # фронтенд и Worker на http://localhost:5173
npm run build      # проверка типов и сборка
npm run preview    # сборка и локальный запуск в workerd
npm run deploy     # деплой в Cloudflare (нужен `npx cf auth login`)
npm run cf-typegen # после изменения cloudflare.config.ts
```

- `src/` — React-приложение, компоненты shadcn в `src/components/ui/`
- `worker/index.ts` — API (`/api/hello`)
- `cloudflare.config.ts` — настройки Cloudflare

Добавить компонент: `npx shadcn@latest add dialog`

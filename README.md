# rrr

Dashboard склада магазина: остатки, приход и списание, добавление и удаление товаров, поиск и фильтр по категориям. Данные хранятся в `localStorage` браузера.

Стек: Vite, React, TypeScript, Tailwind CSS, shadcn/ui и Cloudflare Vite plugin.

```sh
npm install
npm run dev        # фронтенд и Worker на http://localhost:5173
npm run build      # проверка типов и сборка
npm run preview    # сборка и локальный запуск в workerd
npm run deploy     # деплой в Cloudflare (нужен `npx cf auth login`)
npm run cf-typegen # после изменения cloudflare.config.ts
```

## Дерево компонентов

```text
App                          состояние: search, category, useProducts()
└── DashboardLayout          children
    ├── Header               children
    │   └── Badge
    ├── StatGrid             children
    │   └── StatCard ×4      children
    ├── Panel "Новый товар"  children
    │   └── ProductForm      состояние: form, error
    │       ├── Field ×5     children
    │       │   ├── Input
    │       │   └── CategorySelect
    │       └── Button
    └── Panel "Товары"       children
        ├── ProductToolbar
        │   ├── Input
        │   └── CategorySelect   children: пункт «Все категории»
        └── ProductTable         children
            └── ProductRow ×N    children: кнопки действий
                ├── StockBadge
                └── Button ×3
```

## Управляемые компоненты

Значения всех полей ввода и списков хранятся в состоянии React и передаются обратно через `value`:

- `ProductForm` — поля нового товара в состоянии `form`
- `ProductToolbar` — `search` и `category` из `App`
- `CategorySelect` — получает `value` и `onChange` от родителя

## Структура

- `src/components/layout/` — каркас и шапка
- `src/components/common/` — `Panel`, `Field`
- `src/components/dashboard/` — карточки статистики
- `src/components/inventory/` — форма, фильтры и таблица
- `src/components/ui/` — компоненты shadcn/ui
- `src/hooks/useProducts.ts` — список товаров и действия с ним
- `worker/index.ts` — пример API (`/api/hello`), страница склада его не использует
- `cloudflare.config.ts` — настройки Cloudflare

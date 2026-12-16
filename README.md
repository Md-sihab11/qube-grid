# QubeGrid Theme Customizer

QubeGrid is a frontend-only Next.js theme studio for customizing and previewing a luxury ecommerce storefront in real time. Theme changes stay in the browser; no backend, database, authentication, or external upload service is required.

## Features

- Live desktop and mobile storefront previews
- General, header, hero, featured product, footer, and section-order settings
- Native drag-and-drop plus keyboard-friendly up/down section controls
- Header logo and hero image URL or local image upload (1 MB limit)
- Undo/redo history and confirmed theme reset
- Defensive localStorage persistence with malformed-data recovery
- Responsive editor drawer with backdrop and Escape-to-close behavior
- Premium Modern Heritage Luxury visual system

## Tech stack

- Next.js 16 App Router and React 19
- TypeScript with strict checking
- Tailwind CSS v4
- Lucide React icons
- Sonner preview notifications
- React Context and `useReducer`
- Browser `localStorage`

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production verification

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

The production server listens on the standard Next.js port unless `PORT` is supplied. This repository does not contain deployment commands or deployment configuration.

## Folder structure

```text
src/
├── app/                  # App Router entry point, layout, and global styles
├── components/
│   ├── editor/           # Settings panels, section ordering, and editor shell
│   ├── preview/          # Live storefront and preview toolbar
│   └── ui/               # Shared editor form controls
├── context/              # Theme context, history, and reducer
├── data/                 # Default theme and preview products
├── hooks/                # Theme and responsive media-query hooks
├── lib/                  # Storage, validation, normalization, and link helpers
└── types/                # Theme and product TypeScript contracts
```

## Theme state management

`ThemeProvider` owns a history state containing `past`, `present`, and `future` theme snapshots. Settings panels dispatch typed actions to `themeReducer`; the live preview reads the same `present` snapshot, so editor and storefront stay synchronized. Section order is normalized to the known section IDs, removing duplicates and appending any missing sections safely.

Textual updates are coalesced for a short interval by update group, so typing does not create one undo entry per keystroke while the preview still updates immediately. Undo and redo move complete theme snapshots and clear or restore future history as appropriate.

## Persistence

The current theme is serialized to `localStorage` under `qubegrid-theme-v1` after client hydration. Stored values are parsed as `unknown` and normalized against the default theme, including nested settings, colors, booleans, social links, product IDs, and section order. Invalid or malformed storage falls back safely. If browser quota is exceeded by uploaded Data URLs, a settings-only fallback is persisted and the current session remains usable.

## Limitations

- This is a visual theme customizer, not a complete ecommerce storefront.
- Product data is a static preview catalog; cart, search, checkout, and quick view are informational preview actions.
- Local uploads are kept in browser memory/localStorage only and are not hosted remotely.
- Social links and CTA URLs are preview links; no navigation or commerce backend is connected.
- Browser storage can be cleared by the user or limited by the browser, so it is not a durable backup.

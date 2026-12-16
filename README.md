# @sapphire-sh/ui

Shared color and font tokens and React components for sapphire-sh Next.js apps.

## Installation

```sh
npm install -S @sapphire-sh/ui
```

## Setup

`src/app/globals.css`:

```css
@import 'tailwindcss';
@import '@sapphire-sh/ui/theme.css';
@source '../../node_modules/@sapphire-sh/ui/lib';
```

The theme reads two font variables that the app fills with `next/font/google`:

- `--font-noto-sans-kr`: `Noto_Sans_KR` loaded with `variable: '--font-noto-sans-kr'`
- `--font-jetbrains-mono`: `JetBrains_Mono` loaded with `variable: '--font-jetbrains-mono'`

The root layout applies the theme to `<body>`:

```tsx
<body className="bg-background font-sans text-foreground">
```

`ThemeToggle` stores the picked scheme in `localStorage`. Run `THEME_SCRIPT` in the root layout so the stored scheme applies before the first paint:

```tsx
<html suppressHydrationWarning>
  <head>
    <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
  </head>
```

## Next.js components

`Nav` and `Pagination` import `next/link`, so they load from their own entries:

```ts
import { Nav } from '@sapphire-sh/ui/nav';
import { Pagination } from '@sapphire-sh/ui/pagination';
```

## Samples

https://sapphire-sh.github.io/sapphire-ui/

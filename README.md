# Nasim · نسيم — Arabic RTL Store Front (no frameworks)

A fast, responsive **Arabic-first e-commerce storefront** with an English switch. It is written in plain HTML, CSS and JavaScript, with no framework and no build step. It loads instantly, scores well in Lighthouse, and is easy to port into a Shopify, Salla or Zid theme.

**🔗 Live demo: https://serineha.github.io/rtl-store-landing/**

| Arabic (RTL) | Cart drawer |
|---|---|
| ![home](docs/home-ar.png) | ![cart](docs/cart-ar.png) |

| English (LTR) | Mobile |
|---|---|
| ![products](docs/products-en.png) | <img src="docs/mobile-ar.png" width="260"> |

## Features

- **True RTL ↔ LTR switch**: direction, fonts (IBM Plex Sans Arabic / Inter), currency format and every text change together. The choice is remembered.
- **Cart drawer**: add, remove, quantity, total, saved in `localStorage`, with a **free-shipping progress bar** ("add X more for free shipping").
- **Ready packs** with automatic savings calculation, one click adds the whole pack.
- **Category cards + filter tabs** without page reloads.
- **Accessibility**: real buttons, `aria-selected`, `aria-modal`, Escape closes the drawer, focus management, `prefers-reduced-motion`.
- **CSS logical properties** (`inset-inline-end`, `margin-inline-start`…), so one stylesheet works in both directions.
- **Responsive**: 4 → 2 → 1 columns, mobile-first hero.
- Prices and numbers isolated as LTR inside Arabic text (`unicode-bidi: isolate`).

## Structure

```
index.html   semantic markup, data-i18n keys
styles.css   design tokens, logical properties, responsive grid
app.js       data, i18n, rendering, cart state (≈250 lines)
```

## Run

Open `index.html`. That's it.

---
Made by **Serine**, front-end, Shopify & full-stack developer.

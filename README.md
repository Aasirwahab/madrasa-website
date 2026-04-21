# Qur'an Preloader — Next.js

A full-screen preloader that replicates a green velvet Qur'an cover with gold embroidered calligraphy, then animates it opening like a real book to reveal your website.

## Features

- **Green velvet texture** — Deep emerald `#0E2E23` with SVG noise filter
- **Gold calligraphy** — Your custom القرآن الكريم PNG with black background auto-removed
- **Breathing pulse** — Gentle scale animation on the emblem
- **Loading arc** — Gold spinning arc around the calligraphy
- **Book-flip animation** — 3D perspective cover flip from left spine
- **Responsive** — Scales to any screen size

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the preloader.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Animations & resets
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page (renders preloader)
├── components/
│   └── QuranPreloader.tsx   # Main preloader component
└── lib/
    └── useTransparentCalligraphy.ts  # Hook: removes black BG from PNG
```

## Customization

### Colors
Edit in `QuranPreloader.tsx`:
- Background: `#0E2E23` (search for this hex)
- Gold: `#D9D369` (search for this hex)

### Calligraphy Image
The PNG is embedded as base64 in `src/lib/useTransparentCalligraphy.ts`.
To replace it, convert your new PNG to base64 and update the `RAW_IMG` constant.

### Timing
- Loading duration: ~3 seconds (controlled by `setInterval` in the component)
- Flip animation: 1.5 seconds (CSS transition)
- Post-flip delay: 1.9 seconds before content shows

## How It Works

1. The calligraphy PNG has a black background
2. `useTransparentCalligraphy` hook draws it to a canvas and removes dark pixels
3. The processed transparent image is displayed on the velvet cover
4. After loading completes, the cover flips open with 3D CSS transforms
5. Website content fades in

# Anurag Gupta® — Visual Artist & Editor

A high-performance, responsive portfolio website for Anurag Gupta — video editor, motion graphics artist and visual storyteller.

## Setup on Mac (M-series)

### 1. Install dependencies
```bash
npm install
```

### 2. Run dev server
```bash
npm run dev
```
Open http://localhost:5173

### 3. Build for production
```bash
npm run build
```
Output goes to `dist/` folder

## Features
- Main video with audio ON by default + mute/unmute toggle
- Reels auto-scroll continuously (right to left, infinite loop)
- Reel audio plays on hover, others stay muted
- Individual mute/unmute button per reel
- Play button removed from all videos
- Lazy loading for images and iframes
- Preconnect + DNS prefetch for Vimeo CDN
- GPU-accelerated smooth scrolling
- Mobile responsive (no cut-off, no hang)
- All original design, structure, features preserved

## Deployment
Deploy the `dist/` folder to GitHub Pages, Vercel, Netlify, or Cloudflare Pages.
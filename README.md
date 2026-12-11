# Sharan's Portfolio Website

Personal portfolio site for Sharan Krishna: CS graduate from Cal Poly SLO.
Live at **[skrsh.dev](https://skrsh.dev)**.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Animations | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Deployment | [Vercel](https://vercel.com/) |

---

## Features

- **Background music** starts on load when allowed, or on the first click if autoplay is blocked. The navbar remembers your mute choice.
- **Valorant montages** share an embedded player on About. The music pauses during playback and resumes when the montage pauses or ends.
- **Career map** draws each segment the first time it comes into view on Experience.
- **Project notes and research** live on Work and Writing, with links to source code and papers.
- **Link previews** use an animated GIF.

---

## Project Structure

```
app/
  layout.tsx      # Root layout, metadata, OG tags
  page.tsx        # Homepage
  about/          # Personal interests, music, and montages
  experience/     # Career map and academic highlights
  work/           # Projects and benchmarks
  writing/        # Research papers
  components/     # Navigation, media, and project components
  globals.css     # Global styles
public/
  music/          # Background audio file
  photos/         # Project, hobby, and background images
  papers/         # PDF papers
  og.gif          # Animated Open Graph embed image
```

---

## Running Locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Deployment

Deployed automatically to Vercel on push to `main`. The custom domain `skrsh.dev` is configured in the Vercel dashboard.

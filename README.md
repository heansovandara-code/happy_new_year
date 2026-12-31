# Happy New Year 2027 — A Special Message for Leader John

A cinematic, full-screen New Year surprise for Leader John. Built with React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, and Canvas fireworks.

## Experience

1. The mysterious opening
2. Countdown and silver fireworks
3. Team memories
4. Leader reveal
5. Heartfelt message
6. Grand finale
7. Lasting memory

After **ENTER THE EXPERIENCE**, the film continues automatically and slowly. Visitors do not need to tap through the remaining scenes.

## Personal leader links

Send each leader their own link. The name after `?to=` appears in the reveal, the letter, and the browser tab.

```text
https://your-app.onrender.com/?to=Pu%20John
https://your-app.onrender.com/?to=Bong%20Bima
```

If the link has no name, the site keeps **Leader John**.

## Project structure

```text
src/
  assets/audio/          cinematic-background, countdown, fireworks
  assets/images/team/    real team photos
  components/            scene, audio, canvas, and UI pieces
  config/                copy, timing, photos, audio, theme
  context/               audio provider
  hooks/                 scene, audio, canvas, reduced motion
  lib/                   fireworks, particles, audio engine
  scenes/                seven cinematic scenes
public/
  audio/                 fallback tones
  images/team/           optional public photo URLs
  og-preview.png         social sharing cover
```

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Add team photos

Drop real photos into `src/assets/images/team/`. They appear automatically.

Suggested names:

- `team-01.jpg`
- `team-02.jpg`
- `team-03.jpg`

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

You can also place files in `public/images/team/` and list them in `src/config/photos.ts`:

```ts
export const TEAM_PHOTOS = [
  {
    id: 'team-01',
    src: '/images/team/team-01.jpg',
    alt: 'Team memory 1',
    caption: 'Together, We Grow',
  },
]
```

Until photos are added, the site shows elegant placeholders. Do not use photos of other people as the team.

## Add or replace music

The current background score is a royalty-free Happy New Year orchestral track.

Place replacement royalty-free files in `src/assets/audio/`:

- `cinematic-background.mp3`
- `countdown.mp3`
- `fireworks.mp3`

`.wav` files with the same names also work. If a file is missing, the experience continues with fallback tones.

Music starts only after the opening button is tapped. Visitors can mute or change volume from the control in the lower-left corner.

## Deploy to Vercel

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

`vercel.json` enables SPA fallback so a direct link from Telegram or Messenger opens the experience.

After deploy, update the Open Graph image to an absolute URL if a messaging preview does not show the cover:

```html
<meta property="og:image" content="https://your-domain.vercel.app/og-preview.png" />
```

Suggested share title: **Happy New Year 2027 🎆**

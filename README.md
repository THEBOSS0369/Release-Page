![MONOLITH — Records Built To Leave A Mark](./public/media/hero.webp)

# MONOLITH — Release Landing Page

A brutalist music label landing page built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**, featuring distressed dry brush textures, scroll triggered fade animations and an embedded **Listening Room** audio stream.

---

## What It Does

- **Persistent Navigation (`Navbar`)**: Fixed top navigation bar (`ABOUT`, `RELEASES`, `EVENT`, `ARCHIVE`) visible across every section.
- **Hero (`HeroSection`)**: Full-bleed `hero.webp` backdrop, distressed `#ef5582` headline card (*RECORDS BUILT TO LEAVE A MARK.*), and checkerboard pixel mark.
- **Latest Release (`LatestReleaseSection`)**: Featured `MNLTH-012` release breakdown with SVG dry-brush redaction blocks (`BrushBlock`), `Album.webp` artwork, and `ARTIST *BY VANTA` checkerboard strips.
- **Latest Catalogue (`CatalogueSection`)**: Six brutalist `#ef5582` release cards (`— T.12`, `— T.11`, `— T.10`, `— T.01`, `— T.02`, `— T.03`) in a 3-column desktop grid, with an animated `SHOW MORE` / `SHOW LESS` toggle on mobile.
- **Manifesto (`ManifestoSection`)**: Asymmetric editorial layout pairing `Label_One.webp` and `Label_Two.webp` with distressed brush typography and an etched botanical SVG illustration.
- **Listening Room (`ListeningRoomSection` & `ListeningRoomPlayer`)**: Embedded YouTube IFrame audio player (`BOTIIw76qiE`) with play/pause, interactive progress scrubbing, animated equalizer bars, mute toggle, and a persistent floating corner music toggle button synced across all viewports.
- **CTA & Footer (`CtaFooterSection`)**: Full-bleed `CTA.webp` closing banner (*STEP INTO THE NOISE.*) with navigation links.
- **Custom 404 Page (`not-found.tsx`)**: Branded Monolith not-found route using `hero.webp` as the backdrop, a distressed brush `404` badge, *PAGE NOT FOUND* message, and a `BACK TO HOME` button.
- **Animations & Theme**: Smooth entrance and `IntersectionObserver` scroll-reveal transitions (`Reveal`), Google Fonts (`Inter`, `Metal Mania`, `Philosopher`), and `Dawg.webp` configured as the site favicon.

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Available Scripts

| Command | Description |
| --- | --- |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint checks |

---

## Project Structure

```text
app/
├── components/
│   ├── CatalogueSection.tsx
│   ├── CtaFooterSection.tsx
│   ├── HeroSection.tsx
│   ├── LatestReleaseSection.tsx
│   ├── ListeningRoomPlayer.tsx
│   ├── ListeningRoomSection.tsx
│   ├── ManifestoSection.tsx
│   ├── Navbar.tsx
│   ├── Reveal.tsx
│   └── Textures.tsx
├── globals.css
├── layout.tsx
├── not-found.tsx
└── page.tsx
public/
└── media/
    ├── Album.webp
    ├── CTA.webp
    ├── Dawg.webp
    ├── Label_One.webp
    ├── Label_Two.webp
    ├── Player_Two.webp
    └── hero.webp
```

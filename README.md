# Birthday Universe 🎂✨

A beautiful, interactive birthday website featuring a cosmic theme with animations, timelines, photo galleries, trivia quests, and personalized messages. Built with Next.js 16, React 19, Framer Motion, and Tailwind CSS.

## Features

- 🎨 Stunning cosmic design with animated particles and gradients
- ⏰ Real-time birthday countdown timer
- 📖 Interactive timeline of shared memories
- 🖼️ Photo gallery with category filters and lightbox view
- 💌 Birthday wishes and personalized letters
- 🎮 Trivia quest with progress tracking
- 🎉 Interactive surprise reveal with confetti
- 🎵 Background music player with controls
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessibility compliant (WCAG 2.1 AA)
- 🎭 Custom cursor and floating particle effects
- 🌙 Respects reduced-motion preferences
- 💾 Local storage for quest progress

## Tech Stack

- **Framework:** Next.js 16.2.12 (App Router)
- **React:** 19.2.4
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Effects:** Canvas Confetti
- **Language:** TypeScript 5

## Quick Start

### Prerequisites

- Node.js 18+ or 20+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd birthday-universe

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

**For Windows:**
```bash
npm run build -- --webpack
npm start
```

**For macOS/Linux:**
```bash
npm run build
npm start
```

> **Note:** Windows users must use the `--webpack` flag due to Turbopack native bindings limitation.

## Customization

All birthday content is centralized in `data/birthday.ts`. Edit this single file to personalize:

### Personal Information
- Recipient name and nickname
- Sender name
- Birthday date

### Content
- Hero messages
- Timeline events (6 events with dates, titles, stories, moods)
- Reasons list (10 reasons)
- Memory gallery (12 photos with categories)
- Birthday wishes from multiple people
- Main letter content
- Trivia questions (5 questions)
- Final surprise message and gift

### Theme
- Primary color (default: violet `#8B5CF6`)
- Accent color (default: gold `#F59E0B`)

### Music
- Enable/disable music
- Audio file path
- Song title and artist

### Quest Settings
- Enable/disable quest
- Number of stars to collect
- Dev mode (bypass quest requirement)

## Asset Replacement

### Images

Replace placeholder images in `public/images/memories/`:

```
public/images/memories/
  ├── memory-1.jpg  (1:1 aspect ratio recommended)
  ├── memory-2.jpg
  ├── memory-3.jpg
  ... up to memory-12.jpg
```

**Optimal image specs:**
- Format: JPG or WebP
- Size: 800x800px to 1200x1200px
- File size: Under 500KB each

### Audio

Add background music file:

```
public/audio/
  └── birthday-song.mp3
```

**Supported formats:** MP3, WAV, OGG

**Note:** The app gracefully handles missing audio files without breaking.

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Configure (if needed):**
   - Framework Preset: `Next.js`
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Environment Variables

This project does not require any environment variables for deployment. All configuration is in `data/birthday.ts`.

### Custom Domain (Optional)

1. Go to your Vercel project dashboard
2. Navigate to "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Project Structure

```
birthday-universe/
├── app/                      # Next.js app router pages
│   ├── layout.tsx           # Root layout with global providers
│   ├── page.tsx             # Home page (hero + reasons)
│   ├── story/               # Timeline page
│   ├── memories/            # Photo gallery page
│   ├── wishes/              # Birthday wishes and letter page
│   ├── quest/               # Trivia quest page
│   ├── surprise/            # Final surprise reveal page
│   └── globals.css          # Global styles and design tokens
├── components/
│   ├── birthday/            # Birthday-specific components
│   ├── effects/             # Visual effects (particles, cursor, music)
│   ├── layout/              # Layout components (loader)
│   ├── motion/              # Animation wrappers
│   ├── navigation/          # Header and mobile nav
│   └── ui/                  # Reusable UI components
├── data/
│   └── birthday.ts          # Central configuration file ⭐
├── hooks/                   # Custom React hooks
├── lib/                     # Utility functions
├── public/
│   ├── audio/               # Music files
│   └── images/              # Photo assets
└── types/                   # TypeScript type definitions
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility

- ✅ Keyboard navigation
- ✅ ARIA labels and semantic HTML
- ✅ Focus indicators
- ✅ Color contrast compliant
- ✅ Reduced motion support
- ✅ Screen reader friendly

## Performance

- Static site generation (SSG) for all routes
- Optimized animations with Framer Motion
- Lazy-loaded components
- Proper cleanup of timers and event listeners

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type check
npx tsc --noEmit
```

## Troubleshooting

### Build fails on Windows
Use `npm run build -- --webpack` instead of `npm run build`

### Audio doesn't play
- Ensure audio file exists at `public/audio/birthday-song.mp3`
- Check browser console for errors
- Audio requires user interaction to play (browser security)

### Images not showing
- Verify image files are in `public/images/memories/`
- Check file names match those in `data/birthday.ts`
- Ensure images are web-optimized (JPG/PNG/WebP)

### Quest progress not saving
- localStorage must be enabled in browser
- Private/incognito mode may limit storage
- Quest progress is device-specific (not synced)

## License

Private project. All rights reserved.

## Credits

Built with Next.js, React, Framer Motion, and Tailwind CSS.

---

**For customization support, refer to `CUSTOMIZATION.md` in the project root.**

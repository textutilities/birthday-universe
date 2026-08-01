# The Birthday Universe - Customization Guide

Welcome to The Birthday Universe! This guide will help you personalize this website for your special someone.

## Quick Start

All customizable content is centralized in one file:
```
data/birthday.ts
```

## What You Can Customize

### 1. Personal Information

```typescript
recipientName: "Alex Morgan"        // Full name of the birthday person
recipientNickname: "Lex"           // Nickname (appears in header)
senderName: "Jordan"               // Your name
birthdayDate: "2026-09-15"        // Format: YYYY-MM-DD
```

### 2. Hero Messages

```typescript
heroMessage: "Welcome to Your Universe"
heroSubtitle: "A constellation of moments celebrating you"
```

### 3. Theme Colors

```typescript
theme: {
  primaryColor: "#8B5CF6",  // Deep violet
  accentColor: "#F59E0B",   // Champagne gold
}
```

### 4. Music Settings

```typescript
music: {
  enabled: true,
  audioPath: "/audio/birthday-song.mp3",  // Place MP3 in public/audio/
  title: "Birthday Melody",
  artist: "Your Favorite Song",
}
```

**To add music:**
1. Place your MP3 file in `public/audio/birthday-song.mp3`
2. Update the `title` and `artist` fields
3. Set `enabled: true`

### 5. Navigation

You can customize navigation labels, but changing `href` requires updating route folders.

### 6. Reasons (Home Page)

Edit the 10 reasons in the `reasons` array:

```typescript
reasons: [
  { id: 1, text: "Your laugh lights up every room you enter" },
  { id: 2, text: "You turn ordinary moments into unforgettable memories" },
  // Add or edit reasons...
]
```

### 7. Timeline Events (Our Story Page)

Customize the story timeline:

```typescript
timeline: [
  {
    id: 1,
    date: "2018-06-12",           // Actual date
    period: "Summer 2018",         // Display text
    title: "The First Hello",
    story: "I still remember...",
    mood: "Curious",
    decorativeIcon: "☕",          // Emoji icon
  },
  // Add more events...
]
```

### 8. Photo Memories

```typescript
memories: [
  {
    id: 1,
    image: "/images/memories/memory-1.jpg",  // Place images in public/images/memories/
    caption: "That spontaneous beach sunset",
    date: "2022-08-14",
    category: "Adventures",        // Must match memoryCategories
    isFavorite: true,
  },
  // Add more memories...
]
```

**To add photos:**
1. Place images in `public/images/memories/`
2. Name them `memory-1.jpg`, `memory-2.jpg`, etc.
3. Update the `image` path in the config
4. Supported formats: JPG, PNG, WebP

**Categories available:**
- All (auto-generated)
- Adventures
- Funniest Moments
- Celebrations
- Random Days
- Favorites

Add more categories by editing `memoryCategories` array.

### 9. Birthday Wishes

#### Main Letter

```typescript
mainLetter: {
  title: "A Letter For Your Birthday",
  content: `Dear Alex...`,  // Your full letter (multi-line string)
  signature: "Jordan",
  date: "September 15, 2026",
}
```

#### Additional Wishes

```typescript
wishes: [
  {
    id: 1,
    senderName: "Sam",
    relationship: "Best Friend",
    message: "Happy Birthday...",
    favoriteMemory: "Optional memory text",
    avatar: "💜",  // Optional emoji
  },
  // Add more wishes...
]
```

### 10. Birthday Quest

#### Quest Settings

```typescript
questSettings: {
  enabled: true,           // Enable/disable quest
  unlockSurprise: true,   // Require quest completion for surprise
  devModeUnlocked: true,  // Set FALSE in production to lock surprise
  totalStars: 5,
}
```

**Developer Mode:**
- Set `devModeUnlocked: true` during development to access all pages
- Set `devModeUnlocked: false` for production to enable quest lock

#### Trivia Questions

```typescript
triviaQuestions: [
  {
    id: 1,
    question: "Where did we first meet?",
    options: ["Coffee Shop", "Library", "Concert", "Park"],
    correctAnswer: 0,  // Index of correct option (0 = first option)
    hint: "It involved caffeine and a good book",
  },
  // Add 5+ questions...
]
```

### 11. Final Surprise

```typescript
finalMessage: "Make a wish and watch the magic unfold"
finalLetter: `You did it! You've journeyed...`  // Final celebration letter

finalGift: {
  type: "experience",
  title: "A Year of Adventures",
  description: "52 adventure cards...",
}
```

## Common Customizations

### Change the Birthday Date

1. Open `data/birthday.ts`
2. Find `birthdayDate: "2026-09-15"`
3. Change to your date: `"YYYY-MM-DD"` format
4. The countdown will automatically update

### Add Your Own Photos

1. Place photos in `public/images/memories/`
2. In `data/birthday.ts`, update the `memories` array:

```typescript
{
  id: 13,
  image: "/images/memories/my-photo.jpg",
  caption: "Our amazing day",
  date: "2026-07-31",
  category: "Adventures",
  isFavorite: true,
}
```

### Disable Music

In `data/birthday.ts`:

```typescript
music: {
  enabled: false,  // Set to false
  // ... rest stays the same
}
```

### Change Colors

The design system uses CSS variables. For quick color changes:

1. Edit `data/birthday.ts` theme colors (affects some elements)
2. For global changes, edit `app/globals.css`:

```css
:root {
  --color-violet: #8B5CF6;    /* Your primary color */
  --color-gold: #F59E0B;      /* Your accent color */
  /* Edit other colors... */
}
```

### Add More Timeline Events

In `data/birthday.ts`, add to the `timeline` array:

```typescript
{
  id: 7,  // Use next available ID
  date: "2026-05-20",
  period: "Spring 2026",
  title: "New Adventure",
  story: "Your story here...",
  mood: "Excited",
  decorativeIcon: "🌸",
}
```

## Running the Website

### Development Mode

```bash
npm run dev
```

Visit `http://localhost:3000`

### Production Build

```bash
npm run build -- --webpack
npm start
```

### Deploy

This is a standard Next.js app. Deploy to:
- **Vercel** (recommended): Connect your Git repo
- **Netlify**: Use Next.js build settings
- **Any Node.js hosting**: Run `npm start` after build

## File Structure

```
birthday-universe/
├── data/
│   └── birthday.ts          ← All your content here!
├── types/
│   └── birthday.ts          ← TypeScript definitions
├── app/
│   ├── page.tsx            ← Home page
│   ├── story/page.tsx      ← Our Story page
│   ├── memories/page.tsx   ← Memories page
│   ├── wishes/page.tsx     ← Wishes page
│   ├── quest/page.tsx      ← Birthday Quest page
│   └── surprise/page.tsx   ← Surprise page
├── components/             ← Reusable components
├── public/
│   ├── images/
│   │   └── memories/       ← Place photos here
│   └── audio/              ← Place music here
└── app/globals.css         ← Design system & colors
```

## Tips

### Making It Personal

1. **Use real stories:** Replace sample content with actual memories
2. **Be specific:** Details make it special (dates, inside jokes, exact locations)
3. **Mix emotions:** Include funny, touching, and meaningful moments
4. **Keep it authentic:** Write in your natural voice

### Photo Tips

1. **Optimize images:** Use tools like TinyPNG before uploading
2. **Consistent quality:** Similar resolution/quality across photos
3. **Aspect ratios:** Mix portrait and landscape for visual interest
4. **File names:** Use descriptive names (beach-sunset.jpg, not IMG_1234.jpg)

### Testing Checklist

Before sharing:
- [ ] All personal names updated
- [ ] Birthday date is correct
- [ ] All timeline events edited
- [ ] Photos uploaded and paths correct
- [ ] Music file added (if using)
- [ ] Main letter personalized
- [ ] Trivia questions updated with correct answers
- [ ] Final surprise message edited
- [ ] Quest devModeUnlocked set to `false`
- [ ] Test on mobile and desktop
- [ ] Test all navigation links

## Troubleshooting

### Images not showing
- Check file path matches exactly (case-sensitive)
- Ensure images are in `public/images/memories/`
- Supported formats: .jpg, .png, .webp

### Music not playing
- Check audio file is in `public/audio/`
- Ensure `enabled: true` in config
- User must click play (autoplay is disabled by default)
- Check browser console for errors

### Build errors
- Run `npm run lint` to check for errors
- Ensure all required fields are filled in `data/birthday.ts`
- Check for syntax errors (missing commas, quotes)

### Surprise page locked in dev
- Set `devModeUnlocked: true` in `questSettings`
- Or complete the quest (all trivia questions)

## Need Help?

1. Check this guide first
2. Look at sample content in `data/birthday.ts`
3. Check browser console for errors (F12)
4. Ensure all TypeScript types match (VS Code will highlight errors)

## Final Notes

- **Backup:** Keep a copy of your customized `birthday.ts`
- **Privacy:** Don't commit sensitive info to public repos
- **Mobile:** Test on actual mobile devices before sharing
- **Accessibility:** Keep text readable, images have captions

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion**

Enjoy creating an unforgettable birthday experience!

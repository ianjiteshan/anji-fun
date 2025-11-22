# Anji.fun - Deployment Guide

A comprehensive interactive web experience inspired by Neal.fun, featuring 12 fully functional mini-games, cursor-tracking animated face, high score system, and a watering plant feature.

## 📋 Table of Contents

- [Features](#features)
- [Local Setup](#local-setup)
- [Development](#development)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- **12 Interactive Mini-Games**
  - Pixel Painter - Draw pixel art with color picker
  - Endless Timer - Precision timing challenge
  - Gravity Toss - Physics-based flicking game
  - Surprise Box - Random animations and surprises
  - Color Mixer - RGB color mixing
  - Memory Match - Card matching game
  - Bounce Ball - Physics simulation
  - Draw Perfect Circle - Circle drawing skill test
  - Clicker Game - Incremental clicking
  - Typing Speed Test - WPM measurement
  - Rock Paper Scissors - AI opponent
  - Dice Roller - Multi-dice rolling

- **Cursor-Tracking Animated Face**
  - Eyes follow mouse/touch cursor smoothly
  - Integrated into Anji.fun logo
  - Works on desktop and mobile

- **High Score System**
  - localStorage-based persistence
  - Top 5 scores per game
  - Reset functionality
  - Auto-save on achievement

- **Watering Plant Feature**
  - Interactive plant in header
  - Daily water counter
  - localStorage persistence
  - Resets each day

- **Audio System**
  - Web Audio API for sound effects
  - Background music support
  - Audio toggle button
  - Mobile autoplay handling

- **Haptic Feedback**
  - Vibration patterns for mobile
  - Success/error feedback
  - Touch-optimized interactions

- **Responsive Design**
  - Mobile-first approach
  - Touch gesture support
  - Optimized for all screen sizes

## 🚀 Local Setup

### Prerequisites

- Node.js 18+ or 20+
- pnpm (recommended) or npm

### Installation

1. **Extract the project**
   ```bash
   unzip anji-fun-playground.zip
   cd anji-fun-playground
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 💻 Development

### Project Structure

```
anji-fun-playground/
├── client/
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── AnjiLogo.tsx   # Logo with animated face
│   │   │   ├── GameCard.tsx   # Game card component
│   │   │   ├── GameModal.tsx  # Game modal wrapper
│   │   │   ├── ScoreBoard.tsx # High score display
│   │   │   └── WateringPlant.tsx # Plant feature
│   │   ├── games/             # Mini-game components
│   │   ├── lib/               # Utility functions
│   │   │   ├── scoreManager.ts # High score management
│   │   │   ├── audioManager.ts # Audio system
│   │   │   └── hapticFeedback.ts # Vibration feedback
│   │   ├── pages/             # Page components
│   │   ├── data/              # Game metadata
│   │   ├── App.tsx            # Main app component
│   │   ├── main.tsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── public/                # Static assets
│   └── index.html             # HTML template
├── package.json
├── vite.config.ts
└── tsconfig.json
```

### Adding New Games

1. **Create game component** in `client/src/games/YourGame.tsx`
   ```tsx
   export default function YourGame() {
     return <div>Your game here</div>;
   }
   ```

2. **Add to games metadata** in `client/src/data/games.ts`
   ```ts
   {
     id: 'your-game',
     title: 'Your Game',
     emoji: '🎮',
     description: 'Game description',
     color: 'from-blue-400 to-blue-500',
     component: () => import('@/games/YourGame'),
   }
   ```

### Available Scripts

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm preview          # Preview production build locally
pnpm lint             # Run ESLint
pnpm type-check       # Check TypeScript types

# Utilities
pnpm format           # Format code with Prettier
pnpm clean            # Clean build artifacts
```

## 📦 Production Build

### Building

```bash
pnpm build
```

This creates an optimized production bundle in the `dist/` folder:
- Minified JavaScript and CSS
- Optimized images
- Source maps for debugging
- Ready for deployment

### Preview Production Build

```bash
pnpm preview
```

This starts a local server serving the production build for testing.

## 🌐 Deployment

### Option 1: GitHub Pages

1. **Create GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/anji-fun.git
   git push -u origin main
   ```

2. **Update vite.config.ts**
   ```ts
   export default defineConfig({
     base: '/anji-fun/',  // Replace with your repo name
     // ... rest of config
   })
   ```

3. **Build and deploy**
   ```bash
   pnpm build
   git add dist/
   git commit -m "Deploy to GitHub Pages"
   git push
   ```

4. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Choose `main` branch and `/root` folder
   - Save

5. **Access your site**
   - `https://ianjiteshan.github.io/anji-fun/`

### Option 2: Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts** to connect your GitHub account and deploy

4. **Access your site**
   - `https://anji-fun.vercel.app/`

### Option 3: Netlify

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

3. **Access your site**
   - `https://anji-fun.netlify.app/`

### Option 4: Static Server

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Copy `dist/` folder** to your web server

3. **Configure server** to serve `index.html` for all routes (SPA)

4. **Example Nginx config**
   ```nginx
   server {
     listen 80;
     server_name anji.fun;
     
     root /var/www/anji-fun;
     index index.html;
     
     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

## 🐛 Troubleshooting

### Issue: Dev server not starting

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Issue: Games not loading

**Solution:**
- Check browser console for errors
- Verify game components are exported correctly
- Ensure game metadata in `games.ts` matches component names

### Issue: High scores not persisting

**Solution:**
- Check if localStorage is enabled in browser
- Verify browser privacy settings allow localStorage
- Check browser console for quota exceeded errors

### Issue: Audio not playing on mobile

**Solution:**
- Audio requires user interaction on mobile
- Ensure you click a button before audio plays
- Check browser console for autoplay policy errors

### Issue: Eye tracking not smooth

**Solution:**
- Check browser performance (60 FPS target)
- Reduce other animations/effects
- Clear browser cache and restart

### Issue: Build fails with TypeScript errors

**Solution:**
```bash
# Run type check
pnpm type-check

# Fix errors and rebuild
pnpm build
```

## 📱 Mobile Testing

### Test on Real Devices

1. **Get local IP**
   ```bash
   # macOS/Linux
   ifconfig | grep inet
   
   # Windows
   ipconfig
   ```

2. **Start dev server**
   ```bash
   pnpm dev
   ```

3. **Access from mobile**
   - Open browser on mobile device
   - Navigate to `http://YOUR_IP:5173`

### Test Haptic Feedback

- Open DevTools on mobile
- Tap "Water Plant" button to test vibration
- Check if device vibrates

### Test Audio

- Tap sound toggle button
- Click a game to test audio
- Verify sounds play without overlapping

## 📊 Performance Optimization

### Current Optimizations

- ✅ Code splitting for games (lazy loading)
- ✅ Minified production bundle
- ✅ GPU-accelerated transforms
- ✅ requestAnimationFrame for animations
- ✅ Debounced event listeners
- ✅ Optimized images and assets

### Monitor Performance

```bash
# Build analysis
pnpm build --analyze

# Lighthouse audit
# Use Chrome DevTools → Lighthouse
```

## 🔐 Security

- No external API calls (except Google Fonts)
- All data stored locally (localStorage)
- No user tracking or analytics
- HTTPS recommended for production
- Content Security Policy headers recommended

## 📝 License

Created by Anjitesh with ❤️ and curiosity.
Inspired by neal.fun

## 🤝 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console for error messages
3. Verify all dependencies are installed correctly
4. Check that you're using Node.js 18+

## 🎯 Next Steps

1. Customize colors and branding in `client/src/index.css`
2. Add more games following the structure in `client/src/games/`
3. Update favicon in `client/public/`
4. Add custom domain after deployment
5. Monitor analytics (optional third-party service)

---

**Happy gaming! 🎮**

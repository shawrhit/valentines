# 💌 Valentine's Day Interactive Website

A personalized, fully responsive Valentine's Day website featuring an interactive music player with waveform progress, photo gallery, love letter, wish jar, and playful confetti celebration. Built with React 19 and Tailwind CSS 4.1.

## ✨ Features

- **🎵 Modern Music Player**: Dark-themed player with album art, waveform progress bar, volume control, and smooth animations
- **🌓 Dark/Light Mode Toggle**: Beautiful theme switcher with smooth transitions between sophisticated dark and playful light themes
- **📸 Polaroid Photo Gallery**: Handwritten captions with polaroid-style cards and hover effects
- **💖 Love Timer**: Real-time countdown showing days, hours, and heartbeats since your anniversary with concentric circle animations
- **✍️ Sequential Typewriter Letter**: Grapheme-aware animated typing with mixed English and Bengali support, viewport-triggered animation, and sentence pauses
- **🎫 Love Coupon**: Movie ticket-style redeemable coupon for hugs, kisses, and attention
- **🫙 Digital Wish Jar**: Supabase-powered wish collection with persistent storage
- **🎭 Inside Jokes**: Scratchable cards revealing personal memories
- **🎉 Interactive Popup**: Playful "Will You Be My Valentine" modal with evasive "No" button and 320-particle confetti celebration
- **📱 Fully Responsive**: Mobile-first design optimized for all screen sizes with touch support

## 🛠️ Tech Stack

- **React 19** with hooks (useState, useRef, useEffect)
- **Vite** - Fast development and build tooling
- **Tailwind CSS 4.1** - Utility-first styling with custom animations
- **Supabase** - Backend database for wish jar
- **Lucide React** - Icon library for UI elements

### Custom Fonts
- **Yeseva One** - Serif/cursive for headings
- **DM Sans** - Sans-serif for body text
- **The Girl Next Door** - Handwriting style for photo captions
- **Hind Siliguri** - Bengali font for proper ligature rendering in love letter

## 📁 Project Structure

```
Valentines/
├── public/
│   ├── images/
│   │   ├── photo1.jpg - photo8.jpg  # Polaroid photos (1:1 ratio recommended)
│   │   ├── deal.png                  # Spinning badge on coupon
│   │   └── yay-kitty.gif             # Celebration animation
│   └── music/
│       ├── Artist-Song.mp3           # Audio files
│       └── Artist-Song.jpg           # Album covers (1000x1000px)
├── src/
│   ├── App.jsx                       # Main component (~1200 lines, fully documented)
│   ├── content.js                    # Centralized content data (text, captions, music)
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Tailwind imports
├── eslint.config.js
├── tailwind.config.js
└── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- Supabase account (for wish jar feature)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Valentines
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Supabase**
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Create a `wishes` table:
     ```sql
     CREATE TABLE wishes (
       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
       text TEXT NOT NULL,
       created_at TIMESTAMP DEFAULT NOW()
     );
     ```
   - Update Supabase credentials in [src/App.jsx](src/App.jsx):
     ```javascript
     const supabaseUrl = 'YOUR_SUPABASE_URL';
     const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
     ```

4. **Add your assets**
   - Place 8 photos in `public/images/` named `photo1.jpg` through `photo8.jpg`
   - Add spinning badge as `public/images/deal.png`
   - Add celebration GIF as `public/images/yay-kitty.gif`
   - Add music files to `public/music/` following naming convention:
     - Audio: `Artist-Song.mp3`
     - Cover: `Artist-Song.jpg` (1000x1000px recommended)

5. **Customize content**
   - Edit [src/content.js](src/content.js) to personalize all text, captions, and songs
   - Update anniversary date in [src/App.jsx](src/App.jsx) line ~81:
     ```javascript
     const startDate = new Date('2025-05-25T00:00:00'); // Change this
     ```

6. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser

## Beginner-Friendly Step-by-Step Guide (No Tech Background)

This section walks through everything from making accounts to putting the site live. Think of it like a recipe: follow each step in order and you will get the same result.

### 0) What you are doing (simple analogy)

- GitHub is like a folder system where you can copy (fork) this project into your own space.
- Your computer is the kitchen where you prepare the ingredients (edit text, add photos/music).
- Vercel is the delivery service that puts your site on the internet.
- VS Code is the editing app (like Microsoft Word, but for code).
- Node.js is the oven that bakes the website so it runs properly.

### 1) Create the accounts you will need

You only need these once.

#### A) GitHub account (required)

1. Go to https://github.com
2. Click **Sign up**.
3. Enter your email, create a password, and choose a username.
4. Verify your email (check your inbox).

#### B) Vercel account (required for deployment)

1. Go to https://vercel.com
2. Click **Sign Up**.
3. Choose **Continue with GitHub** (this connects Vercel to your GitHub so it can deploy your project).
4. Allow the permissions when asked.

#### C) Supabase account (optional, only if you want the Wish Jar)

If you do not care about the wish jar, you can skip Supabase completely.

1. Go to https://supabase.com
2. Click **Start your project** or **Sign Up**.
3. You can sign up with GitHub for simplicity.

### 2) Install the tools on your computer

You only need these once.

#### A) Install VS Code (the editor)

1. Go to https://code.visualstudio.com
2. Click **Download**.
3. Open the downloaded file and follow the install steps.

#### B) Install Node.js (the website engine)

1. Go to https://nodejs.org
2. Download the **LTS** version (recommended).
3. Install it using the default options.

#### C) Install Git (lets you download the project)

1. Go to https://git-scm.com/downloads
2. Download for Windows.
3. Install using default settings.

### 3) Copy (fork) the project into your GitHub account

1. Open the project page in your browser (the original repository).
2. Click **Fork** (top-right).
3. Select your own account.
4. You now have your own copy of the project.

### 4) Download your copy onto your computer

You will use the Windows Terminal or PowerShell for simple commands.

1. On your forked GitHub page, click the green **Code** button.
2. Copy the URL (it looks like `https://github.com/your-username/Valentines.git`).
3. Open **PowerShell** (press Start, type PowerShell).
4. Pick a folder where you want the project, then run:
  ```bash
  cd Documents
  ```
5. Download the project:
  ```bash
  git clone https://github.com/your-username/Valentines.git
  ```
6. Move into the project folder:
  ```bash
  cd Valentines
  ```

### 5) Open the project in VS Code

1. In PowerShell (inside the project folder), run:
  ```bash
  code .
  ```
2. VS Code should open the project.

### 6) Install project dependencies (one-time per project)

Think of this like installing all the parts the project needs.

1. In VS Code, open **Terminal** (top menu: Terminal -> New Terminal).
2. Run:
  ```bash
  npm install
  ```
3. Wait until it finishes (it can take a few minutes).

### 7) Add your photos and music

#### Photos

1. Put 8 square photos (1:1) in [public/images](public/images).
2. Name them exactly:
  - `photo1.jpg`
  - `photo2.jpg`
  - ...
  - `photo8.jpg`

#### Music

1. Put your music files in [public/music](public/music).
2. Name them like this:
  - `Artist-Song.mp3`
  - `Artist-Song.jpg` (cover image)

### 8) Edit the text (names, messages, captions)

You do not have to write code. You only change text inside a file.

1. Open [src/content.js](src/content.js) in VS Code.
2. Replace the sample text with your own:
  - Names
  - Love letter
  - Photo captions
  - Music list
3. Save the file (Ctrl+S).

### 9) Update the anniversary date

1. Open [src/App.jsx](src/App.jsx).
2. Find the line with `const startDate = new Date(...)`.
3. Replace the date with your anniversary date.

### 10) Run the website on your computer

1. In the VS Code terminal, run:
  ```bash
  npm run dev
  ```
2. Open your browser and go to http://localhost:5173
3. You should see your website.

### 11) (Optional) Set up Supabase for the Wish Jar

Skip this section if you do not care about the Wish Jar.

1. Go to https://supabase.com and create a project.
2. Wait for the database to finish setting up.
3. In Supabase, go to **SQL Editor**.
4. Run this SQL to create the `wishes` table:
  ```sql
  CREATE TABLE wishes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  );
  ```
5. Find your **Project URL** and **Anon Key** in Supabase:
  - Settings -> API
6. Open [src/App.jsx](src/App.jsx) and replace:
  ```javascript
  const supabaseUrl = 'YOUR_SUPABASE_URL';
  const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
  ```
7. Save the file.

### 12) Save your changes back to GitHub

You need to push your edits so Vercel can deploy them.

1. In VS Code Terminal, run:
  ```bash
  git status
  ```
  You should see the files you edited.
2. Add the files:
  ```bash
  git add .
  ```
3. Create a short message:
  ```bash
  git commit -m "Personalize content"
  ```
4. Upload to GitHub:
  ```bash
  git push
  ```

### 13) Deploy on Vercel (put it live)

1. Go to https://vercel.com
2. Click **Add New** -> **Project**.
3. Choose your GitHub repository (your fork).
4. Vercel will auto-detect Vite settings.
5. Make sure these are set:
  - Build Command: `npm run build`
  - Output Directory: `dist`
6. Click **Deploy**.
7. Wait a minute; Vercel gives you a live URL.

### 14) Update the live site later

Whenever you change text or photos:

1. Edit files in VS Code.
2. Run:
  ```bash
  git add .
  git commit -m "Update content"
  git push
  ```
3. Vercel will automatically redeploy your site.

### Common problems (quick fixes)

- **I typed `npm run dev` and got an error**: Close VS Code, reopen it, and try again. If it still fails, reinstall Node.js LTS.
- **My photos do not show**: Check the file names (`photo1.jpg` to `photo8.jpg`) and that they are in [public/images](public/images).
- **Music not playing**: Check the file names in [public/music](public/music) and in [src/content.js](src/content.js) match exactly.
- **The Wish Jar is not working**: Make sure Supabase URL and Anon Key are correct in [src/App.jsx](src/App.jsx) and the `wishes` table exists.
- **Vercel shows a build error**: Open the Vercel build log, read the last error line, and fix the file it mentions.

## ✏️ Content Customization

All text content is centralized in [src/content.js](src/content.js) for easy editing without touching code:

```javascript
export const content = {
  navbar: {
    title: "Shaw's Love Letter to Silve",
    subtitle: "for you, misti doi"
  },
  
  hero: {
    heading: {
      line1: "Will you be my",
      line2: "Valentine?",
      line3: "Forever & Always"
    },
    description: "A special website just for you"
  },
  
  photos: {
    items: [
      { id: 1, caption: "First Date" },
      { id: 2, caption: "Us <3" },
      // ... add your 8 photos
    ]
  },
  
  music: {
    songs: [
      {
        name: "The 1975;About You",  // Format: "Artist;Song Title"
        url: "/music/The 1975-About You.mp3",
        cover: "/music/The 1975-About You.jpg"
      },
      // ... add your songs
    ]
  },
  
  letter: {
    heading: "My Shona,",
    paragraphs: [
      "Your personalized letter...",
      // Supports Bengali characters
    ],
    closing: "Forever yours,",
    signature: "Rohit",
    date: "February 14, 2025"
  }
  
  // ... more sections in the file
};
```

## 🎨 Theme System

### Dark Mode (Default)
- **Background**: Deep burgundy/maroon gradient (`#590D22` to `#800F2F`)
- **Text**: Light cream and pink shades (`#FFE5EC`, `#FFC2D1`)
- **Accents**: Vibrant reds and pinks (`#FF4D6D`, `#D00000`)
- **Vibe**: Sophisticated, intimate, evening romantic atmosphere

### Light Mode
- **Background**: Bright pink (`#FFC2D1`)
- **Text**: Deep reds and burgundy (`#D00000`, `#9B2226`)
- **Accents**: White and light pinks
- **Vibe**: Cheerful, playful, classic Valentine's Day

Toggle between modes with the ☀️/🌙 button in the top-right corner. All colors transition smoothly with CSS animations.

## 🎨 Key Animation Features

- **spin-slow**: 20-second infinite rotation for album cover
- **bob**: Subtle 2-second bobbing animation for waveform progress indicator
- **yay-confetti-burst**: Bottom-to-top confetti explosion with 320 particles bursting from edges
- **float**: Floating hearts and emoji animations (6-second cycles)
- **pulse-slow**: Gentle heartbeat effect on timer (3-second pulse)
- **float-heart**: Decorative background heart animations with varied timing
- **typewriter-blink**: Blinking cursor animation for sequential typing effect
- **Scratchable cards**: HTML5 Canvas-based touch/mouse-interactive reveal effect

## ✍️ Sequential Typewriter System

The love letter features a sophisticated typewriter animation that handles mixed-language content:

- **Grapheme-Aware Typing**: Uses `Intl.Segmenter` API to properly handle Bengali ligatures and complex Unicode characters
- **Sequential Paragraphs**: Each paragraph types only after the previous one completes
- **Smart Pauses**: 500ms at commas, 1000ms at periods/Bengali dari (।) for natural reading rhythm
- **Viewport Trigger**: Animation starts only when letter scrolls into view (35% threshold)
- **Blinking Cursor**: Visual typing indicator that disappears when animation completes
- **Stable Layout**: Minimum height prevents layout shift during typing
- **Bengali Support**: Hind Siliguri font ensures proper rendering of complex ligatures

## 🎵 Music Player Details

The modern music player features:
- **Waveform Progress Bar**: SVG-based squiggly line with gradient stroke and progress tracking
- **Bobbing Indicator**: Animated progress dot that subtly bobs up and down (1px movement)
- **Spinning Album Art**: Rotating cover that preserves state on pause using CSS `animationPlayState`
- **Volume Control**: Visual slider with real-time percentage display and gradient fill
- **Event-driven State**: Audio element events ensure accurate play/pause synchronization
- **Preserved Playback State**: Play/pause intent maintained when switching tracks
- **Theme-Integrated Design**: Dark burgundy/maroon styling matching site theme
- **Touch-Optimized**: Large touch targets for mobile devices (40px+ buttons)

## 📱 Responsive Design & Mobile Optimization

**Mobile-First Approach** with Tailwind breakpoints:
- **Mobile** (default, <640px): 
  - Single column layouts
  - Compact 4px/8px spacing
  - Touch-friendly 44px+ button targets
  - Full-width components
  - Reduced text sizes (text-sm, text-base)
  - Stacked navigation elements
  
- **Tablet** (sm: 640px+): 
  - Adjusted typography (text-lg, text-xl)
  - Increased padding (py-8, py-12)
  - Moderate spacing (gap-6, gap-8)
  
- **Desktop** (md: 768px+): 
  - Two-column layouts
  - Larger headings (text-7xl, text-8xl)
  - Expanded spacing (py-16, py-24)
  - Floating icons and decorative elements
  - Side-by-side content blocks

**Touch Optimizations:**
- Minimum 40px touch targets for all interactive elements
- Swipe-friendly scratchable cards with touch event handling
- Smooth scroll behavior and momentum scrolling
- Responsive music player (240px mobile, 260px tablet+)
- Tap-friendly polaroid gallery cards

**Performance:**
- Lazy-loaded images with proper `loading="eager"` for above-fold content
- Optimized animations using `will-change` and `transform`
- Efficient re-renders with proper React hooks usage
- Debounced audio progress updates (every 100ms)

## 🔧 Development Commands

```bash
npm run dev      # Start development server (port 5173)
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build locally
npm run lint     # Run ESLint checks
```

### Production Build Stats
- **Total Size**: 27.41 MB
  - JavaScript: 393 KB (gzipped: 117 KB)
  - CSS: 43 KB (gzipped: 7.6 KB)
  - Images: 2.13 MB
  - Music: 24.86 MB (4 songs)

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables (if using Supabase)

### Deploy to GitHub Pages
```bash
npm run build
# Deploy contents of dist/ folder
```

## 🎯 Customization Tips

1. **Colors**: All colors use Tailwind utilities. Main palette:
   - **Dark Mode**: `#590D22`, `#800F2F` (backgrounds), `#FFE5EC`, `#FFC2D1` (text)
   - **Light Mode**: `#FFC2D1`, `#FFE5EC` (backgrounds), `#D00000`, `#9B2226` (text)
   - **Accents**: `#FF4D6D` (vibrant red), `#FF8FA3` (soft pink)

2. **Fonts**: Import additional fonts in [src/App.jsx](src/App.jsx) style block:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
   ```

3. **Photos**: Use square images (1:1 ratio, 500x500px minimum) for best polaroid effect

4. **Music**: Album covers should be 1000x1000px for crisp display on rotating player

5. **Anniversary Date**: Update in [src/App.jsx](src/App.jsx) `LoveTimer` component (line ~176):
   ```javascript
   const startDate = new Date('2025-05-25T00:00:00');
   ```

6. **Default Theme**: Change initial dark mode state in [src/App.jsx](src/App.jsx) (line ~662):
   ```javascript
   const [isDarkMode, setIsDarkMode] = useState(true); // false for light mode
   ```

## 🏗️ Component Architecture

**Main Components:**
- `ValentinePopup` - Initial interactive modal with mouse-tracking "No" button
- `YayPopup` - Celebration modal with confetti burst animation
- `YayConfetti` - 320 animated confetti particles with physics simulation
- `SequentialTypewriter` - Grapheme-aware paragraph-by-paragraph typing with viewport trigger
- `FloatingIcon` - Reusable floating emoji with customizable delays
- `LoveTimer` - Anniversary counter with theme-aware colors
- `PhotoCard` - Polaroid-style photo with tape effect and caption
- `MusicPlayer` - Modern card design with waveform and controls
- `JokeCard` - Canvas-based scratchable reveal cards
- `FloatingHearts` - Background decoration with 15 animated hearts
- `FairyLights` - SVG string lights with pulsing bulbs

**State Management:**
- React hooks only (no external state library)
- Component-local state for UI interactions
- Supabase integration for persistent wish storage
- Theme state passed via props to child components

**Event Handling:**
- Audio event listeners for music player synchronization
- Mouse tracking for evasive button behavior
- Touch events for mobile scratchable cards
- Keyboard-accessible controls throughout

## 📝 Credits

- **Design & Development**: Rohit K Shaw
- **For**: Silve (মিষ্টি দই)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Yeseva One, DM Sans, The Girl Next Door)
- **Backend**: Supabase
- **Build Tools**: Vite + React 19 + Tailwind CSS 4.1

## 📚 Code Documentation

The codebase is fully documented with:
- **JSDoc comments** on all major components explaining functionality, props, and behavior
- **Inline comments** for complex logic and state management
- **Architecture notes** in component headers describing design patterns
- **Performance tips** documenting optimization strategies
- **Detailed file header** in App.jsx with complete feature overview

Key documentation locations:
- [src/App.jsx](src/App.jsx) - Main component with comprehensive JSDoc
- [src/content.js](src/content.js) - Content configuration with usage guide
- [.github/copilot-instructions.md](.github/copilot-instructions.md) - AI assistant context
- This README - Setup and customization guide

## 🔄 Recent Updates (v2.0.0)

**Sequential Typewriter (February 2026):**
- Grapheme-aware typing animation using Intl.Segmenter API
- Proper Bengali ligature support with Hind Siliguri font
- Viewport-triggered animation with IntersectionObserver
- Smart sentence pauses for natural reading rhythm
- Blinking cursor with stable layout (no content jumping)

**Theme System:**
- Added dark/light mode toggle with smooth transitions
- Conditional theming throughout all sections
- Default dark mode with sophisticated burgundy palette

**Music Player Redesign:**
- Modern card design with waveform progress bar
- Volume control with visual feedback
- Improved mobile responsiveness (240px/260px)
- Enhanced text legibility with larger sizes

**Mobile Optimizations:**
- Touch-friendly 44px+ button targets
- Responsive typography scaling
- Full-width layouts on mobile
- Optimized spacing and padding for small screens

**Code Quality & Production:**
- Comprehensive JSDoc documentation
- Performance optimizations (GPU acceleration, event cleanup)
- Production build: 27.41 MB (393 KB JS, 43 KB CSS)
- Removed unused imports and boilerplate files
- Better semantic HTML structure and accessibility

## 💝 License

Personal project - Feel free to fork and customize for your own Valentine!

---

Made with ❤️ using React + Tailwind CSS

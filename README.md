# 💌 Valentine's Day Interactive Website

A personalized, fully responsive Valentine's Day website featuring an interactive music player, photo gallery, love letter, wish jar, and playful confetti celebration. Built with React and Tailwind CSS.

## ✨ Features

- **🎵 Music Player**: Record player UI with album covers, play/pause/previous/next controls, and smooth needle animations
- **📸 Polaroid Photo Gallery**: Handwritten captions with polaroid-style cards and hover effects
- **💖 Love Timer**: Real-time countdown showing days, hours, and heartbeats since your anniversary with concentric circle animations
- **💌 Love Letter**: Personalized letter with Bengali phrases and elegant typography
- **🎫 Love Coupon**: Movie ticket-style redeemable coupon for hugs, kisses, and attention
- **🫙 Digital Wish Jar**: Supabase-powered wish collection with persistent storage
- **🎭 Inside Jokes**: Scratchable cards revealing personal memories
- **🎉 Interactive Popup**: Playful "Will You Be My Valentine" modal with evasive "No" button and confetti celebration
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop with Tailwind breakpoints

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
│   ├── App.jsx                       # Main component (1035 lines)
│   ├── content.js                    # Centralized content data
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Tailwind imports
├── eslint.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🚀 Setup Instructions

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

## 🎨 Key Animation Features

- **spin-slow**: 20-second infinite rotation for record player disk
- **yay-confetti-burst**: Bottom-to-top confetti explosion with 320 particles
- **float**: Floating hearts and emoji animations
- **pulse-slow**: Gentle heartbeat effect on timer
- **Scratchable cards**: Touch/mouse-interactive reveal effect

## 🎵 Music Player Details

The music player features:
- **Event-driven state management** for accurate play/pause synchronization
- **Preserved disk rotation** using CSS `animationPlayState` (pauses without restart)
- **Album cover images** displayed on rotating disk
- **Animated needle** that syncs with audio events
- **Navigation controls** that preserve play/pause intent when switching tracks
- **Auto-play on load** (can be disabled in code)

## 📱 Responsive Design

Fully optimized with Tailwind breakpoints:
- **Mobile** (default): Single column, compact spacing
- **Tablet** (sm: 640px+): Adjusted typography and padding
- **Desktop** (md: 768px+): Two-column layouts, larger text, expanded spacing

All sections include responsive utilities: `text-4xl sm:text-5xl md:text-8xl`, `py-8 sm:py-12 md:py-16`

## 🔧 Development Commands

```bash
npm run dev      # Start development server (port 5173)
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build locally
npm run lint     # Run ESLint checks
```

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
   - `#D00000` - Deep red (headings)
   - `#FF4D6D` - Vibrant red (accents)
   - `#FFC2D1` - Light pink (backgrounds)
   - `#FFE5EC` - Pale pink (buttons)

2. **Fonts**: Import additional fonts in [src/App.jsx](src/App.jsx) style block:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
   ```

3. **Photos**: Use square images (1:1 ratio) for best polaroid effect

4. **Music**: Album covers should be 1000x1000px for crisp display

5. **Anniversary Date**: Update in [src/App.jsx](src/App.jsx) `LoveTimer` component

## 📝 Credits

- **Design & Development**: Rohit K Shaw
- **For**: Silve (মিষ্টি দই)
- **Icons**: Lucide React
- **Fonts**: Google Fonts
- **Backend**: Supabase

## 💝 License

Personal project - Feel free to fork and customize for your own Valentine!

---

Made with ❤️ using React + Tailwind CSS

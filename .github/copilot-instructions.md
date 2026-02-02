# AI Coding Agent Instructions for Valentines Project

## Project Overview
A React + Vite interactive Valentine's Day web app featuring a playful "Will You Be My Valentine" popup, confetti effects, anniversary timer, photo gallery, and personalized love letter modal. Single-file component architecture in [src/App.jsx](../src/App.jsx).

## Tech Stack & Key Files
- **Vite**: Development server (`npm run dev`, `npm run build`)
- **React 19** with React DOM (no TypeScript)
- **Tailwind CSS 4.1**: All styling via utility classes (configure in [tailwind.config.js](../tailwind.config.js))
- **lucide-react**: Icon library (`Heart`, `ArrowRight`, `X` components)
- **ESLint**: Flat config in [eslint.config.js](../eslint.config.js) with React hooks/refresh rules

## Architecture & Component Patterns

### Single File, Multiple Components
[src/App.jsx](../src/App.jsx) contains modular sub-components:
- `ValentinePopup`: Initial modal with "evasive No button" (mouse tracking with `onMouseEnter`)
- `Confetti`: Animated emoji particles with random positioning and staggered timing
- `FloatingIcon`: Reusable floating emoji element with CSS animation delays
- `LoveTimer`: Anniversary countdown timer (updates every 1000ms via `setInterval` in `useEffect`)
- `PhotoCard`: Individual photo component with polaroid-style tape effect and Tailwind transforms
- `LetterModal`: Full-screen backdrop modal with overflow scrolling

### State Management
Uses React hooks only (`useState`, `useEffect`). Key state patterns:
- Boolean toggles for UI flow (`started`, `showConfetti`, `isLetterOpen`)
- Timer state: `{ days, hours, minutes, seconds }` object updated per second
- Button position tracking: `noBtnPos` object for dynamic CSS-in-JS styling

### Styling Conventions
- **Tailwind utility-first**: All styling via classes (e.g., `bg-[#D00000]`, `text-[#FF4D6D]`)
- **CSS-in-JS for animations**: Inline `style` props for dynamic values (random positions, delays)
- **Arbitrary colors**: Custom hex values directly in classes: `text-[#D00000]`, `bg-[#FFC2D1]`
- **Z-index layers**: Fixed/absolute positioning with explicit `z-[90]`, `z-[100]` for stacking context
- **No external CSS**: Global styles in [src/index.css](../src/index.css) (imports Tailwind), component-specific via className

## Critical Customization Points

### Anniversary Date
[src/App.jsx](../src/App.jsx) line ~81:
```javascript
const startDate = new Date('2023-02-14T00:00:00'); // UPDATE THIS
```
Change the date string to match your actual anniversary for `LoveTimer` to function correctly.

### Love Letter Content
[src/App.jsx](../src/App.jsx) line ~155 in `LetterModal`:
The `<div className="prose ...">` contains placeholder text. Replace with personalized message. Replace `[Your Name]` signature.

### Color Palette
Primary colors hardcoded throughout:
- `#D00000` (deep red) - headings, accents
- `#FF4D6D` (vibrant red) - highlights
- `#FFC2D1` (light pink) - backgrounds
- `#FFE5EC` (pale pink) - button fills

Modify all instances for different palette (consider global refactor via CSS variables if scaling).

### Photo Gallery
[src/App.jsx](../src/App.jsx) bottom of `App()` return: `<PhotoCard />` components receive `src` (image path), `caption`, `rotation` props. Update image imports and paths.

## Development Workflow
- **Dev server**: `npm run dev` (Vite with HMR enabled for instant React component reload)
- **Build**: `npm run build` (outputs to `dist/`)
- **Preview**: `npm run preview` (local server for built files)
- **Lint**: `npm run lint` (ESLint, allows unused vars starting with uppercase or underscore)

## Animation & Interactive Patterns

### Tailwind Animations
Custom animations defined via `animate-*` classes (likely in Tailwind config or globals):
- `animate-bounce`: Pulse icon in timer
- `animate-float`: Floating emoji icons
- `animate-fall`: Confetti particles falling
- `animate-fade-in`: Modal entrance

### Event Handlers
- `onMouseEnter`/`onClick` on "No" button triggers position randomization for playful evasion
- Modal `onClose` triggers state update to hide overlay
- `setInterval` cleanup pattern: `useEffect` returns cleanup function to prevent memory leaks

## Testing Patterns
No existing test suite. If adding tests:
- Consider Jest + React Testing Library (common Vite setup)
- Mock `Date` for `LoveTimer` tests (deterministic time assertions)
- Test state transitions: popup → confetti → main content
- Test confetti cleanup on unmount

## Common Pitfalls to Avoid
1. **Breaking responsive design**: Tailwind breakpoints (`md:`) used heavily—preserve when modifying layouts
2. **Animation cleanup**: Ensure `setInterval` cleanup in `useEffect` return to prevent multiple timers
3. **Z-index collisions**: Use explicit `z-[N]` values; don't rely on declaration order with fixed/absolute positioning
4. **Hardcoded values**: Colors, dates, and text are literal—global refactors (CSS variables, config object) recommended for maintainability

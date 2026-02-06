/**
 * ❤️ Valentine's Day Interactive Website - Main Application Component
 * 
 * A personalized, fully responsive Valentine's Day website featuring:
 * - Interactive music player with waveform progress
 * - Dark/Light theme toggle with smooth transitions
 * - Polaroid photo gallery with handwritten captions
 * - Real-time anniversary timer with heartbeat counter
 * - Personalized love letter with Bengali support
 * - Movie ticket-style love coupon
 * - Supabase-powered digital wish jar
 * - Scratchable inside joke cards
 * - Playful Valentine's popup with confetti celebration
 * 
 * Architecture:
 * - Single-file component design (~1200 lines)
 * - React 19 with hooks (useState, useRef, useEffect)
 * - Tailwind CSS 4.1 for styling
 * - Mobile-first responsive design
 * - Event-driven state management
 * 
 * Key Components:
 * - ValentinePopup: Initial modal with evasive "No" button
 * - YayPopup/YayConfetti: Celebration with 320 animated particles
 * - LoveTimer: Anniversary countdown with concentric circles
 * - MusicPlayer: Modern player with waveform and volume control
 * - PhotoCard: Polaroid-style photo gallery
 * - JokeCard: Canvas-based scratchable reveals
 * - FloatingHearts/FairyLights: Decorative animations
 * 
 * Customization:
 * - All text content is in src/content.js
 * - Anniversary date: Line ~176 (LoveTimer component)
 * - Supabase config: Lines ~14-16
 * - Default theme: Line ~662 (isDarkMode state)
 * 
 * @author Rohit K Shaw
 * @version 2.0.0
 * @date February 2026
 */

import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Heart, ArrowRight, X, Play, Pause, Volume2 } from 'lucide-react';
import { content } from './content';

/**
 * Supabase client configuration
 * Used for storing and retrieving wishes in the Digital Wish Jar
 * 
 * Setup Instructions:
 * 1. Create a Supabase project at https://supabase.com
 * 2. Create a 'wishes' table with columns: id (uuid, primary key), text (text), created_at (timestamp)
 * 3. Replace the URL and key below with your project credentials
 */
const supabaseUrl = 'https://btaybuyzqtgbqvkwluwy.supabase.co';
const supabaseAnonKey = 'sb_publishable_syqfVzHNqwiQbGzmmFTf7w_aIKTN0lI';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const letterTypewriterParagraphs = [
  "\"Hey, I like you.\"",
  "\"I like you too, I wanna know so much about you.\"",
  "Our journey definitely didn't start with just those words, but they removed the last barrier between us. From that moment on, we could finally be whatever we wanted to be. And somewhere along the way, 'I like you' quietly turned into ভালো লাগার সেই সহজ মুহূর্তগুলো কখন যে গভীর ভালোবাসায় মিশে গেল, টেরও পাইনি।",
  "From those first texts and photos to voice notes, long calls, and finally our confessions, we have come so far yet grown so close. Every little step brought us nearer, and now I can truly say, তুমি এখন আমার সেই ঠিকানা, যেখানে আমি বারবার ফিরে আসতে চাই। You mean so much to me.",
  "I built this entire website just for you because a regular card wouldn't cut it. Every day with you feels like a new adventure. From the small moments we share to the big dreams we chase, you make everything brighter. তোমার উপস্থিতিতেই আমার পৃথিবীটা পূর্ণতা পায়।",
  "I am so incredibly grateful for you. You gave me everything I ever wanted and dreamt of. You make me feel things I never thought I could feel, and you make me do things I never thought I would do. Thank you for choosing me and accepting me for exactly who I am. আমার সব অপূর্ণতা নিয়ে আমাকে আপন করে নেওয়ার জন্য কৃতজ্ঞ।",
  "They say, 'Don't accept your lover as they are; instead, gradually change them to their best possible form.' You have truly made the best out of me, and I am so thankful for that growth. With you, I feel like a better version of myself. তোমার ছোঁয়ায় আমার অগোছালো জীবনটাও একটা সুন্দর গল্প মনে হয়।",
  "I love your smile. You are my favorite notification and my favorite person. হাজারো ভিড়েও আমার চোখ শুধু তোমাকেই খোঁজে। Here's to us, to more memories, and to forever.",
];

const graphemeSegmenter = typeof Intl !== 'undefined' && Intl.Segmenter
  ? new Intl.Segmenter('bn', { granularity: 'grapheme' })
  : null;

const getGraphemes = (text) => {
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (part) => part.segment);
  }

  return Array.from(text);
};

const getPauseDelay = (char) => {
  if (char === ',') {
    return 500;
  }

  if (char === '.' || char === '!' || char === '?' || char === '।') {
    return 1000;
  }

  return 0;
};

const SequentialTypewriter = ({ paragraphs, className, minHeightClassName }) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentGraphemeIndex, setCurrentGraphemeIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isFinished) {
      return;
    }

    const currentParagraph = paragraphs[currentIndex] || '';
    const graphemes = getGraphemes(currentParagraph);

    if (currentGraphemeIndex >= graphemes.length) {
      if (currentIndex >= paragraphs.length - 1) {
        setIsFinished(true);
        return;
      }

      const timeoutId = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setCurrentGraphemeIndex(0);
        setTypedText('');
      }, 350);

      return () => clearTimeout(timeoutId);
    }

    const nextChar = graphemes[currentGraphemeIndex];
    const delay = 32 + getPauseDelay(nextChar);
    const timeoutId = setTimeout(() => {
      setTypedText((prev) => prev + nextChar);
      setCurrentGraphemeIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [currentGraphemeIndex, currentIndex, isFinished, isVisible, paragraphs]);

  return (
    <div
      ref={containerRef}
      className={`${minHeightClassName || 'min-h-[360px] sm:min-h-[460px]'} ${className || ''}`}
    >
      {paragraphs.map((para, index) => {
        const isCurrent = index === currentIndex;
        const isComplete = index < currentIndex;
        const visibleText = isComplete ? para : isCurrent ? typedText : '';

        return (
          <p key={index} className="whitespace-pre-wrap">
            {visibleText}
            {isCurrent && !isFinished ? <span className="typewriter-cursor">|</span> : null}
          </p>
        );
      })}
    </div>
  );
};

/**
 * ValentinePopup Component
 * 
 * Initial interactive modal that greets the user with a playful question.
 * Features an "evasive No button" that moves to a random position when the user
 * tries to hover over it, making it nearly impossible to click.
 * 
 * @param {Function} onYes - Callback function invoked when user clicks "YES!" button
 * 
 * State:
 * - noBtnPos: Object containing CSS position properties (left, top) for the No button
 * 
 * Behavior:
 * - YES button: Full width on mobile, auto width on desktop, triggers confetti celebration
 * - NO button: Moves to random screen position on mouseEnter event using inline styles
 * - Mobile-optimized: Touch-friendly button sizes (py-3/py-4) with full-width layout
 */
const ValentinePopup = ({ onYes }) => {
  const [noBtnPos, setNoBtnPos] = useState({});
  
  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    setNoBtnPos({ position: 'fixed', left: x, top: y });
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFC2D1] p-4 text-center">
      <div className="bg-white p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-[0_20px_50px_rgba(208,0,0,0.3)] max-w-lg w-full border-4 border-white ring-4 ring-[#FF4D6D]/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-4 bg-stripes-red opacity-20"></div>
        
        <div className="text-5xl sm:text-6xl mb-4 sm:mb-6 animate-bounce">💌</div>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#D00000] mb-6 sm:mb-8 leading-tight">
          Will you be my <br/><span className="italic text-[#FF4D6D]">Valentine?</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center relative min-h-[80px] sm:h-20">
          <button 
            onClick={onYes}
            className="bg-[#D00000] text-white text-lg sm:text-xl font-bold px-8 sm:px-10 py-3 sm:py-4 rounded-full shadow-lg hover:bg-[#9B2226] hover:scale-110 transition-all transform active:scale-95 z-10 w-full sm:w-auto"
          >
            YES! 💖
          </button>
          
          <button
            onMouseEnter={moveButton}
            onClick={moveButton}
            style={noBtnPos}
            className="bg-[#FFE5EC] text-[#D00000] text-lg sm:text-xl font-bold px-8 sm:px-10 py-3 sm:py-4 rounded-full shadow-md hover:bg-[#FFB3C1] transition-colors z-20 w-full sm:w-auto"
          >
            No 😢
          </button>
        </div>
        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-[#D00000]/60 font-sans font-medium">
          (Warning: The 'No' button is very slippery)
        </p>
      </div>
    </div>
  );
};

/**
 * YayConfetti Component
 * 
 * Creates an immersive confetti burst animation with 320 particles.
 * Particles emerge from the left and right bottom edges of the screen
 * and burst outward in a fountain-like pattern.
 * 
 * Physics Simulation:
 * - 160 particles from each side (left/right)
 * - Random colors from Valentine's palette
 * - Randomized delay (0-0.4s) for staggered appearance
 * - Duration variance (2.0-3.8s) for natural feel
 * - Horizontal displacement: ±180-700px based on side
 * - Vertical displacement: -260 to -780px (always upward)
 * - Full 540° rotation during flight
 * - Size variance: 6-14px (width), aspect ratio 1:0.6
 * 
 * Performance:
 * - Uses CSS transforms and will-change for GPU acceleration
 * - Pointer-events disabled to maintain clickability of underlying elements
 * - Self-cleaning (opacity fades to 0 at animation end)
 */
const YayConfetti = () => (
  <div className="pointer-events-none fixed inset-0 z-[130] overflow-hidden">
    {[...Array(320)].map((_, i) => {
      const colors = ['#FF4D6D', '#FFC2D1', '#D00000', '#FFE5EC', '#FF8FA3', '#9B2226'];
      const side = i % 2 === 0 ? 'left' : 'right';
      const edgeOffset = side === 'left' ? -2 : 98;
      const left = edgeOffset + Math.random() * 10;
      const delay = Math.random() * 0.4;
      const duration = Math.random() * 1.8 + 2.0;
      const rotate = Math.random() * 360;
      const tx = side === 'left' ? Math.random() * 520 + 180 : -(Math.random() * 520 + 180);
      const ty = -(Math.random() * 520 + 260);
      const size = Math.random() * 8 + 6;
      const color = colors[Math.floor(Math.random() * colors.length)];

      return (
        <span
          key={i}
          className="absolute confetti-piece"
          style={{
            left: `${left}%`,
            bottom: '0',
            width: `${size}px`,
            height: `${size * 0.6}px`,
            backgroundColor: color,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            transform: `rotate(${rotate}deg)`,
            '--tx': `${tx}px`,
            '--ty': `${ty}px`,
          }}
        />
      );
    })}
  </div>
);

/**
 * YayPopup Component
 * Celebration modal displayed after user clicks "YES!"
 * Shows animated GIF with confetti burst effect
 * @param {Function} onClose - Callback to dismiss the modal
 */
const YayPopup = ({ onClose }) => (
  <div
    className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-4"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 text-center shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <style>{`
        .confetti-piece {
          border-radius: 2px;
          animation: yay-confetti-burst linear forwards;
          will-change: transform, opacity;
        }
        @keyframes yay-confetti-burst {
          0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(var(--ty, -320px)) translateX(var(--tx, 0)) rotate(540deg); opacity: 0; }
        }
      `}</style>
      <YayConfetti />
      <button
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-[#FFE5EC] p-2 text-[#D00000] hover:bg-[#FFB3C1]"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <img
        src="/images/yay-kitty.gif"
        alt="Celebration"
        className="mx-auto mb-4 sm:mb-6 h-[300px] sm:h-[391px] w-auto rounded-2xl object-contain"
      />
      <h2 className="font-serif text-3xl sm:text-4xl text-[#D00000]">Yayyyy!</h2>
      <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#590D22]">You made my day 💖</p>
      <button
        onClick={onClose}
        className="mt-4 sm:mt-6 rounded-full bg-[#D00000] px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base font-bold text-white shadow-lg hover:bg-[#9B2226]"
      >
        Continue
      </button>
    </div>
  </div>
);

/**
 * FloatingIcon Component
 * Animated emoji with floating animation
 * @param {String} emoji - Emoji character to display
 * @param {Number} delay - Animation delay in seconds
 * @param {String} className - Additional CSS classes
 */
const FloatingIcon = ({ emoji, delay = 0, className }) => (
  <div 
    className={`absolute animate-float text-4xl sm:text-6xl filter drop-shadow-xl ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {emoji}
  </div>
);

/**
 * LoveTimer Component
 * Displays time elapsed since a specific date with concentric circle background
 * Shows days, total hours, and estimated heartbeats
 */
const LoveTimer = ({ isDarkMode = true }) => {
  const [time, setTime] = useState({ days: 0, hours: 0, heartbeats: 0 });

  useEffect(() => {
    const startDate = new Date('2025-05-25T00:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - startDate;
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const beatsPerMinute = 72;
      const heartbeats = Math.floor((diff / 1000) * (beatsPerMinute / 60));

      setTime({ days, hours, heartbeats });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full py-12 sm:py-16 md:py-20 overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
        <div className="w-[1000px] h-[1000px] rounded-full border-[35px] border-[#FF4D6D] scale-175"></div>
        <div className="absolute w-[900px] h-[900px] rounded-full border-[35px] border-[#FFC2D1] scale-160"></div>
        <div className="absolute w-[800px] h-[800px] rounded-full border-[35px] border-[#FFE5EC] scale-150"></div>
        <div className="absolute w-[700px] h-[700px] rounded-full border-[35px] border-[#FF8FA3] scale-140"></div>
        <div className="absolute w-[600px] h-[600px] rounded-full border-[35px] border-[#FFB3C1] scale-125"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full border-[35px] border-[#FF4D6D] scale-115"></div>
        <div className="absolute w-[400px] h-[400px] rounded-full border-[35px] border-[#FFC2D1] scale-100"></div>
        <div className="absolute w-[300px] h-[300px] rounded-full border-[35px] border-[#FFE5EC] scale-85"></div>
        <div className="absolute w-[200px] h-[200px] rounded-full border-[35px] border-[#FF8FA3] scale-70"></div>
      </div>

      <div className="relative z-10 animate-pulse-slow">
        <div className="text-[110px] sm:text-[130px] md:text-[150px] leading-none filter drop-shadow-2xl">❤️</div>
      </div>
      
      <div className={`relative z-10 mt-8 font-serif ${
        isDarkMode ? 'text-[#FFE5EC]' : 'text-[#D00000]'
      }`}>
        <h2 className="text-3xl sm:text-4xl md:text-6xl mb-4">I Have Known You For</h2>
        <div className={`flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center ${
          isDarkMode ? 'text-[#FFC2D1]' : 'text-[#9B2226]'
        }`}>
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm md:text-base uppercase tracking-wide">Days</span>
            <span className="text-3xl sm:text-4xl md:text-6xl font-bold">{time.days}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm md:text-base uppercase tracking-wide">Hours</span>
            <span className="text-3xl sm:text-4xl md:text-6xl font-bold">{time.days * 24 + time.hours}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm md:text-base uppercase tracking-wide">Heartbeats</span>
            <span className="text-3xl sm:text-4xl md:text-6xl font-bold">{time.heartbeats.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * PhotoCard Component
 * Polaroid-style photo card with tape effect and caption
 * @param {String} src - Image source URL
 * @param {String} caption - Photo caption text
 * @param {Number} rotation - Rotation angle in degrees
 * @param {String} captionFont - Font class for caption
 */
const PhotoCard = ({ src, caption, rotation = 0, captionFont = 'font-handwriting' }) => (
  <div 
    className="relative group bg-white p-3 pb-12 shadow-xl transition-transform duration-300 hover:z-20 hover:scale-105"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <div className="w-64 h-64 bg-gray-200 overflow-hidden relative">
      <img src={src} alt={caption} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
    </div>
    <p className={`absolute bottom-1 left-0 right-0 text-center ${captionFont} text-2xl text-gray-700`}>
      {caption}
    </p>
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-sm shadow-sm rotate-2"></div>
  </div>
);

/**
 * MusicPlayer Component
 * 
 * Modern music player with album art, waveform progress, and volume control.
 * Features event-driven state management to sync UI with audio element.
 * Supports song navigation with preserved playback state.
 * 
 * Features:
 * - Rotating album cover (20s spin animation)
 * - SVG waveform progress bar with gradient
 * - Bobbing progress indicator (subtle 1px vertical movement)
 * - Volume control slider with visual feedback
 * - Previous/Next/Play/Pause controls
 * - Auto-play on mount and track change
 * - Touch-optimized button sizes (40px+)
 * 
 * State Management:
 * - isPlaying: Synced via audio element 'play'/'pause' events
 * - currentSong: Index of active song in playlist
 * - progress: Percentage (0-100) updated via 'timeupdate' event
 * - volume: Float (0-1) controlling audio.volume property
 * 
 * Audio Event Handling:
 * - 'play' event: Sets isPlaying to true
 * - 'pause' event: Sets isPlaying to false
 * - 'timeupdate' event: Updates progress percentage
 * - 'ended' event: Auto-advances to next song
 * - 'error' event: Logs error and skips to next track after 1s
 * 
 * Performance Optimizations:
 * - Album cover uses animationPlayState (pause/resume without restart)
 * - Event listeners properly cleaned up in useEffect return
 * - Debounced progress updates (fires on audio timeupdate, ~4Hz)
 * 
 * @component
 */
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSong, setCurrentSong] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);
  
  const songs = content.music.songs;
  
  const parseArtistAndSong = (nameStr) => {
    const [artist, song] = nameStr.split(';');
    return { artist: artist || 'Unknown', song: song || 'Unknown' };
  };
  
  const { artist, song } = parseArtistAndSong(songs[currentSong].name);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error('Play failed:', err));
      }
    }
  };
  
  const nextSong = () => {
    const next = (currentSong + 1) % songs.length;
    setCurrentSong(next);
  };
  
  const prevSong = () => {
    const prev = (currentSong - 1 + songs.length) % songs.length;
    setCurrentSong(prev);
  };
  
  const handleProgressChange = (e) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };
  
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };
  
  useEffect(() => {
    if (audioRef.current) {
      const wasPlaying = isPlaying;
      audioRef.current.load();
      if (wasPlaying) {
        audioRef.current.play().catch(err => console.error('Play failed:', err));
      }
    }
  }, [currentSong]);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    audio.volume = volume;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setProgress(progress || 0);
    };
    
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [volume]);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[240px] sm:w-[260px]">
      <div className="bg-gradient-to-br from-[#590D22] to-[#800F2F] rounded-2xl shadow-2xl p-3 backdrop-blur-lg border-2 border-[#9B2226]">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative flex-shrink-0 -ml+1">
            <div className="w-20 h-20 rounded-full bg-white shadow-xl overflow-hidden ring-2 ring-[#FF4D6D]">
              <img 
                src={songs[currentSong].cover} 
                alt="Album Cover"
                className="w-full h-full object-cover animate-spin-slow"
                style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                loading="eager"
                crossOrigin="anonymous"
                onError={(e) => {
                  if (!e.target.src.includes('placeholder')) {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"%3E%3Crect fill="%23D00000" width="1000" height="1000"/%3E%3Ctext fill="white" font-size="60" font-family="Arial" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Cover%3C/text%3E%3C/svg%3E';
                  }
                }}
              />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-base truncate">{song}</h3>
            <p className="text-[#FFC2D1] text-sm truncate">{artist}</p>
          </div>
        </div>
        
        <div className="mb-2 relative">
          <svg className="w-full h-6" viewBox="0 0 300 30" preserveAspectRatio="none">
            <path
              d="M 0,15 Q 10,8 20,15 T 40,15 T 60,15 T 80,15 T 100,15 T 120,15 T 140,15 T 160,15 T 180,15 T 200,15 T 220,15 T 240,15 T 260,15 T 280,15 T 300,15"
              stroke="#800F2F"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M 0,15 Q 10,8 20,15 T 40,15 T 60,15 T 80,15 T 100,15 T 120,15 T 140,15 T 160,15 T 180,15 T 200,15 T 220,15 T 240,15 T 260,15 T 280,15 T 300,15"
              stroke="url(#gradient)"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="300"
              strokeDashoffset={300 - (progress / 100) * 300}
              style={{ transition: 'stroke-dashoffset 0.05s linear' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF4D6D" />
                <stop offset="50%" stopColor="#FFC2D1" />
                <stop offset="100%" stopColor="#FF8FA3" />
              </linearGradient>
            </defs>
          </svg>
          <div 
            className="absolute top-1/2 w-2.5 h-2.5 bg-[#FFE5EC] rounded-full shadow-lg animate-bob transition-all duration-75 ease-linear"
            style={{ 
              left: `calc(${progress}% - 5px)`,
              transform: 'translateY(-50%)'
            }}
          />
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="0.01"
            value={progress}
            onChange={handleProgressChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-2">
          <button 
            onClick={prevSong}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9B2226] text-[#FFC2D1] hover:bg-[#800F2F] transition-all active:scale-95 shadow-md"
            title="Previous"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#D00000] text-white hover:bg-[#FF4D6D] transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          
          <button 
            onClick={nextSong}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9B2226] text-[#FFC2D1] hover:bg-[#800F2F] transition-all active:scale-95 shadow-md"
            title="Next"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[#FFC2D1] flex-shrink-0" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1 bg-[#800F2F] rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #FF4D6D 0%, #FF4D6D ${volume * 100}%, #800F2F ${volume * 100}%, #800F2F 100%)`
            }}
          />
          <span className="text-[#FFC2D1] text-xs font-bold w-8 text-right">{Math.round(volume * 100)}%</span>
        </div>
      </div>
      
      <audio 
        ref={audioRef} 
        src={songs[currentSong].url}
        onEnded={() => nextSong()}
        onError={(e) => {
          console.error('Audio error:', e);
          setTimeout(() => nextSong(), 1000);
        }}
        autoPlay
      />
    </div>
  );
};

/**
 * JokeCard Component
 * Scratchable card that reveals inside jokes/memories
 * Uses HTML canvas for scratch-off effect
 * @param {String} emoji - Emoji to display
 * @param {String} title - Card title
 * @param {String} description - Card description text
 */
const JokeCard = ({ emoji, title, description }) => {
  const [isScratched, setIsScratched] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const drawOverlay = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    canvas.width = Math.ceil(rect.width);
    canvas.height = Math.ceil(rect.height);

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFB3C1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FF4D6D';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch Me! 💕', canvas.width / 2, canvas.height / 2);
  };

  useEffect(() => {
    drawOverlay();

    const observer = new ResizeObserver(() => {
      if (!isScratched) drawOverlay();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isScratched]);
  
  const scratch = (e) => {
    if (isScratched) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    let x, y;
    if (e.type.includes('touch')) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }
    if (transparent / (pixels.length / 4) > 0.25) {
      setIsScratched(true);
    }
  };
  
  return (
    <div
      ref={containerRef}
      className="relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#FFE5EC] overflow-hidden"
    >
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-serif text-2xl text-[#D00000] mb-2">{title}</h3>
      <p className="text-[#590D22] font-medium">{description}</p>
      
      {!isScratched && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-pointer touch-none rounded-2xl"
          onMouseDown={() => setIsScratching(true)}
          onMouseUp={() => setIsScratching(false)}
          onMouseMove={(e) => isScratching && scratch(e)}
          onMouseLeave={() => setIsScratching(false)}
          onTouchStart={() => setIsScratching(true)}
          onTouchEnd={() => setIsScratching(false)}
          onTouchMove={(e) => scratch(e)}
        />
      )}
    </div>
  );
};

/**
 * FloatingHearts Component
 * Decorative floating heart emojis in background
 */
const FloatingHearts = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {[...Array(15)].map((_, i) => (
      <div 
        key={i}
        className="absolute text-2xl opacity-20 animate-float-heart"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 10}s`,
          animationDuration: `${8 + Math.random() * 4}s`
        }}
      >
        ❤️
      </div>
    ))}
  </div>
);

/**
 * FairyLights Component
 * Decorative string lights animation at the top of sections
 */
const FairyLights = () => (
  <div className="absolute top-0 left-0 right-0 h-20 pointer-events-none z-10">
    <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
      <path d="M0,50 Q150,30 300,50 T600,50 T900,50 T1200,50" stroke="#9B2226" strokeWidth="2" fill="none" opacity="0.3" />
      
      {[...Array(12)].map((_, i) => {
        const x = i * 100 + 50;
        const y = 50 + (i % 2 === 0 ? -20 : 20) * Math.sin(i);
        
        return (
          <g key={i}>
            <circle 
              cx={x} 
              cy={y} 
              r="12" 
              fill="#FFD700" 
              opacity="0.4"
              className="animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
            <circle 
              cx={x} 
              cy={y} 
              r="8" 
              fill="#FFEB3B" 
              opacity="0.6"
              className="animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
            <circle 
              cx={x} 
              cy={y} 
              r="5" 
              fill="#FFF9C4"
              className="animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          </g>
        );
      })}
    </svg>
  </div>
);

/**
 * Main App Component
 * Valentine's Day interactive website with multiple sections
 */
export default function App() {
  const [started, setStarted] = useState(false);
  const [showYay, setShowYay] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [wishInput, setWishInput] = useState('');
  const [wishes, setWishes] = useState([]);
  const [isWishLoading, setIsWishLoading] = useState(true);
  const [isWishSaving, setIsWishSaving] = useState(false);

  const addWish = async () => {
    const trimmed = wishInput.trim();
    if (!trimmed) return;
    setIsWishSaving(true);
    const { data, error } = await supabase
      .from('wishes')
      .insert({ text: trimmed })
      .select('id, text, created_at')
      .single();

    if (!error && data) {
      setWishes((prev) => [data, ...prev]);
      setWishInput('');
    } else {
      console.error('Failed to save wish:', error);
    }
    setIsWishSaving(false);
  };

  useEffect(() => {
    const loadWishes = async () => {
      const { data, error } = await supabase
        .from('wishes')
        .select('id, text, created_at')
        .order('created_at', { ascending: false })
        .limit(10);

      if (!error && data) {
        setWishes(data);
      } else {
        console.error('Failed to load wishes:', error);
      }
      setIsWishLoading(false);
    };

    loadWishes();
  }, []);

  const handleStart = () => {
    setStarted(true);
    setShowYay(true);
  };

  if (!started) return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=DM+Sans:wght@400;700&display=swap');
        .font-serif { font-family: 'Yeseva One', cursive; }
        .font-sans { font-family: 'DM Sans', sans-serif; }
        .bg-stripes-red { background-image: linear-gradient(135deg, #D00000 10%, transparent 10%, transparent 50%, #D00000 50%, #D00000 60%, transparent 60%, transparent 100%); background-size: 20px 20px; }
        
        @keyframes confetti-fall {
          0% { 
            transform: translateY(0) translateX(0) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% { 
            transform: translateY(100vh) translateX(var(--tx, 0)) rotate(720deg) scale(0);
            opacity: 0;
          }
        }
        .animate-confetti { 
          animation: confetti-fall linear forwards !important;
        }
      `}</style>
      <ValentinePopup onYes={handleStart} />
    </>
  );

  return (
    <div className={`min-h-screen overflow-x-hidden font-sans selection:bg-[#FF4D6D] selection:text-white transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-b from-[#590D22] to-[#800F2F]' 
        : 'bg-[#FFC2D1]'
    }`}>
      {/* Import Fonts & Styles (Merged V1 + Popup styles) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=DM+Sans:wght@400;700&family=Gloria+Hallelujah&family=The+Girl+Next+Door&display=swap');
        .font-serif { font-family: 'Yeseva One', cursive; }
        .font-sans { font-family: 'DM Sans', sans-serif; }
        .font-handwriting { font-family: 'The Girl Next Door', cursive; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        @keyframes bob {
          0%, 100% { transform: translateY(-50%) translateX(0); }
          50% { transform: translateY(-50%) translateX(0) translateY(-1px); }
        }
        .animate-bob { animation: bob 2s ease-in-out infinite; }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        
        @keyframes fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        .animate-fall { animation: fall linear forwards; }

        @keyframes confetti-fall {
          0% { 
            transform: translateY(0) translateX(0) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% { 
            transform: translateY(100vh) translateX(var(--tx, 0)) rotate(720deg) scale(0);
            opacity: 0;
          }
        }
        .animate-confetti { 
          animation: confetti-fall linear forwards !important;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        
        @keyframes float-heart {
          0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
          25% { transform: translateY(-30px) translateX(10px) scale(1.1); }
          50% { transform: translateY(-50px) translateX(-10px) scale(0.9); }
          75% { transform: translateY(-30px) translateX(15px) scale(1.05); }
        }
        .animate-float-heart { animation: float-heart ease-in-out infinite; }
      `}</style>

      {showYay && <YayPopup onClose={() => setShowYay(false)} />}
      <FloatingHearts />
      <MusicPlayer />
      
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed top-4 right-4 z-50 p-3 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 ${
          isDarkMode
            ? 'bg-[#FFE5EC] text-[#590D22]'
            : 'bg-[#590D22] text-[#FFE5EC]'
        }`}
        title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>

      {/* --- NAVBAR --- */}
      <nav className="px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0 mb-4 text-center md:text-left">
          <div className={`flex items-center gap-2 ${
            isDarkMode ? 'text-[#FFC2D1]' : 'text-[#D00000]'
          }`}>
            <span className="font-serif text-lg md:text-xl">for you,</span>
            <span className="font-serif text-lg md:text-xl">misti doi</span>
          </div>
          <button className={`font-serif text-sm sm:text-base md:text-xl transition-colors ${
            isDarkMode ? 'text-[#FFC2D1] hover:text-[#FFE5EC]' : 'text-[#D00000] hover:text-[#9B2226]'
          }`}>
            shaw's love letter to silve
          </button>
        </div>
        <div className={`h-[2px] w-full ${
          isDarkMode ? 'bg-[#FF4D6D]' : 'bg-[#D00000]'
        }`}></div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative max-w-7xl mx-auto px-4 md:px-6 pt-8 sm:pt-10 md:pt-16 pb-12 sm:pb-16 md:pb-24 text-center">
        <h1 className={`font-serif text-4xl sm:text-5xl md:text-8xl leading-tight mb-3 sm:mb-4 md:mb-6 ${
          isDarkMode ? 'text-[#FFE5EC]' : 'text-[#D00000]'
        }`}>
          {content.hero.heading.line1} <br/>
          <span className={isDarkMode ? 'text-[#FF4D6D] drop-shadow-[0_4px_0_rgba(255,77,109,0.5)]' : 'text-white drop-shadow-[0_4px_0_rgba(208,0,0,0.5)]'}>{content.hero.heading.line2}</span> <br/>
          {content.hero.heading.line3}
        </h1>
        <p className={`text-sm sm:text-base md:text-xl font-medium ${
          isDarkMode ? 'text-[#FFC2D1]' : 'text-[#D00000]'
        }`}>
          {content.hero.description}
        </p>

        {/* Floating "3D" Icons (Simulated with Emojis) */}
        <div className="hidden md:block absolute top-10 left-0 w-1/3 h-full pointer-events-none">
          <FloatingIcon emoji="💍" className="top-10 left-20 rotate-12" delay={0} />
          <FloatingIcon emoji="🧸" className="top-40 left-60 -rotate-12" delay={1} />
          <FloatingIcon emoji="💌" className="bottom-20 left-10 rotate-6" delay={2} />
          <FloatingIcon emoji="🔐" className="top-60 left-10 -rotate-6" delay={1.5} />
        </div>
        
        <div className="hidden md:block absolute top-10 right-0 w-1/3 h-full pointer-events-none">
          <FloatingIcon emoji="🔐" className="top-10 right-20 rotate-12" delay={0} />
          <FloatingIcon emoji="💌" className="top-40 right-60 -rotate-12" delay={1} />
          <FloatingIcon emoji="💍" className="bottom-20 right-10 rotate-6" delay={2} />
          <FloatingIcon emoji="🧸" className="top-60 right-10 -rotate-6" delay={1.5} />
        </div>
        
        {/* Mobile only icon */}
        <div className="md:hidden mt-12 flex justify-center gap-8">
           <span className="text-6xl animate-bounce">💌</span>
           <span className="text-6xl animate-bounce delay-100">🧸</span>
        </div>
      </header>

      {/* --- TIMER SECTION --- */}
      <section className={`py-16 md:py-24 relative overflow-hidden ${
        isDarkMode ? 'bg-[#800F2F]' : 'bg-[#FF8FA3]'
      }`}>
        <LoveTimer isDarkMode={isDarkMode} />
        <div className="absolute bottom-10 left-0 right-0 text-center text-white/80 font-serif text-xl">
        </div>
      </section>

      {/* --- CONTENT BLOCKS --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-20 md:space-y-32">
        
        {/* Block 1: Love Coupon Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="md:w-1/2 space-y-6">
            <h2 className={`font-serif text-4xl sm:text-5xl md:text-7xl leading-tight ${
              isDarkMode ? 'text-[#FFE5EC]' : 'text-[#A4161A]'
            }`}>
              {content.coupon.heading.line1} <br/>
              <span className={isDarkMode ? 'text-[#FF4D6D] drop-shadow-md' : 'text-white drop-shadow-md'}>{content.coupon.heading.line2}</span> {content.coupon.heading.line3}
            </h2>
            <p className={`text-base sm:text-lg font-medium leading-relaxed ${
              isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
            }`}>
              {content.coupon.description}
            </p>
          </div>
          
          <div className="md:w-1/2 flex justify-center relative mt-6 md:mt-0">
            {/* Love Coupon Card - Movie Ticket Style */}
            <div className="w-72 md:w-80 shadow-[0_20px_50px_rgba(208,0,0,0.4)] relative transform rotate-2 md:translate-x-20 hover:rotate-0 hover:scale-105 transition-all duration-500 flex rounded-lg">
              <div className="absolute -top-7 -right-7 w-24 h-24 rotate-[18deg] drop-shadow-lg">
                <img
                  src="/images/deal.png"
                  alt="Special deal"
                  className="w-full h-full animate-spin-slow"
                />
              </div>
              <div className="flex w-full overflow-hidden rounded-lg">
                {/* Left perforated edge stub */}
                <div className="w-12 bg-[#E8DCC8] relative flex-shrink-0">
                  {/* Perforated circles */}
                  {[...Array(28)].map((_, i) => (
                    <div key={i} className="absolute -left-1.5 w-3 h-3 bg-[#FFB3C1] rounded-full" style={{ top: `${i * 3.5}%` }}></div>
                  ))}
                </div>
                
                {/* Main ticket body */}
                <div className="flex-1 flex flex-col">
                {/* Cream top section - Admit One */}
                <div className="bg-[#F5E6D3] p-6 pb-8 text-center">
                  <div className="text-[10px] font-bold tracking-widest mb-3 text-[#DC143C]">
                    {content.coupon.header}
                  </div>
                  <div className="inline-block bg-white text-[#DC143C] px-6 py-2 text-xs font-bold tracking-wider mb-4 border-2 border-[#DC143C]">
                    {content.coupon.admitOne}
                  </div>
                  <h3 className="font-serif text-4xl leading-tight text-[#DC143C]">
                    {content.coupon.toMyHeart}
                  </h3>
                </div>
                
                {/* Red bottom section - Redeemable items */}
                <div className="bg-gradient-to-br from-[#DC143C] to-[#C41E3A] p-6 flex-1 text-white">
                  <p className="font-bold text-xs uppercase tracking-wider text-center mb-5 opacity-90">
                    {content.coupon.canBeRedeemedFor}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded p-3">
                      <span className="text-2xl">🫂</span>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{content.coupon.hugs.title}</p>
                        <p className="text-[10px] opacity-80">{content.coupon.hugs.subtitle}</p>
                      </div>
                      <span className="font-bold text-lg">∞</span>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded p-3">
                      <span className="text-2xl">💋</span>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{content.coupon.kisses.title}</p>
                        <p className="text-[10px] opacity-80">{content.coupon.kisses.subtitle}</p>
                      </div>
                      <span className="font-bold text-lg">∞</span>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded p-3">
                      <span className="text-2xl">💖</span>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{content.coupon.attention.title}</p>
                        <p className="text-[10px] opacity-80">{content.coupon.attention.subtitle}</p>
                      </div>
                      <span className="font-bold text-lg">∞</span>
                    </div>
                  </div>
                  
                  <div className="text-center text-[9px] border-t border-white/30 pt-3 opacity-80">
                    <p className="font-bold tracking-wide">{content.coupon.footer}</p>
                    <p className="mt-1">{content.coupon.footerNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Block 2: Polaroid Wall */}
        <div className="w-full">
          <div className="text-center mb-12">
            <h2 className={`font-serif text-4xl sm:text-5xl md:text-7xl leading-tight mb-6 ${
              isDarkMode ? 'text-[#FFE5EC]' : 'text-[#A4161A]'
            }`}>
              {content.photos.heading.line1} <br/>
              <span className={isDarkMode ? 'text-[#FF4D6D] drop-shadow-md' : 'text-white drop-shadow-md'}>{content.photos.heading.line2}</span>
            </h2>
            <p className={`text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-8 ${
              isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
            }`}>
              {content.photos.description}
            </p>

          </div>

          {/* Polaroid Wall Grid */}
          <div className="relative max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 place-items-center">
            {content.photos.items.map((photo, index) => {
              const rotations = [[-4, 0], [3, 8], [-2, 0], [5, 8], [2, 0], [-5, 8], [4, 0], [-3, 8]];
              const [rotation, marginTop] = rotations[index];
              return (
                <div key={photo.id} className={`transform rotate-[${rotation}deg] hover:rotate-0 transition-all ${marginTop > 0 ? 'mt-8' : ''}`}>
                  <PhotoCard 
                    src={`/images/photo${photo.id}.jpg`} 
                    caption={photo.caption} 
                    captionFont="font-handwriting"
                    rotation={0} 
                  />
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </div>

      {/* --- DIGITAL WISH JAR --- */}
      <section className={`py-16 md:py-24 ${
        isDarkMode ? 'bg-[#9B2226]' : 'bg-[#FFE5EC]'
      }`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className={`font-serif text-4xl sm:text-5xl md:text-7xl mb-4 ${
              isDarkMode ? 'text-[#FFE5EC]' : 'text-[#A4161A]'
            }`}>
              {content.wishJar.heading.line1} <span className={isDarkMode ? 'text-[#FF4D6D]' : 'text-[#D00000]'}>{content.wishJar.heading.line2}</span>
            </h2>
            <p className={`text-base sm:text-lg font-medium max-w-2xl mx-auto ${
              isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
            }`}>
              {content.wishJar.description}
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="relative w-full max-w-md">
              <div className="bg-white/70 backdrop-blur-sm rounded-[2.5rem] border-4 border-[#FF4D6D] shadow-[0_20px_50px_rgba(208,0,0,0.25)] p-8">
                <div className="text-center text-[#D00000] font-bold uppercase tracking-widest text-xs mb-3">
                  {content.wishJar.label}
                </div>
                <div className="bg-[#FFF0F3] border-2 border-dashed border-[#FF4D6D] rounded-2xl p-6 min-h-[120px]">
                  <label className="block text-[#590D22] text-sm font-semibold mb-2">
                    {content.wishJar.inputLabel}
                  </label>
                  <textarea
                    value={wishInput}
                    onChange={(e) => setWishInput(e.target.value)}
                    rows={3}
                    placeholder={content.wishJar.placeholder}
                    className="w-full rounded-xl border border-[#FFB3C1] bg-white/80 p-3 text-[#590D22] placeholder:text-[#9B2226]/60 focus:outline-none focus:ring-2 focus:ring-[#FF4D6D]"
                  />
                  <button
                    onClick={addWish}
                    disabled={isWishSaving || !wishInput.trim()}
                    className="mt-3 w-full bg-[#D00000] text-white py-2 rounded-full font-bold shadow-lg hover:bg-[#9B2226] transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isWishSaving ? content.wishJar.buttonLoading : content.wishJar.buttonText}
                  </button>
                </div>
                <div className="mt-4 space-y-2">
                  {isWishLoading ? (
                    <p className="text-center text-[#9B2226] text-sm">{content.wishJar.loading}</p>
                  ) : wishes.length === 0 ? (
                    <p className="text-center text-[#9B2226] text-sm">{content.wishJar.noWishes}</p>
                  ) : (
                    wishes.slice(0, 3).map((wish) => (
                      <div
                        key={wish.id}
                        className="bg-white/80 rounded-xl p-3 text-[#590D22] text-sm shadow-sm border border-[#FFE5EC]"
                      >
                        {wish.text}
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D00000] text-white px-5 py-2 rounded-full text-xs font-bold shadow-lg">
                {content.wishJar.jarLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- INSIDE JOKES SECTION --- */}
      <section className={`py-16 md:py-24 ${
        isDarkMode ? 'bg-gradient-to-b from-[#800F2F] to-[#9B2226]' : 'bg-gradient-to-b from-[#FFC2D1] to-[#FFE5EC]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className={`font-serif text-4xl sm:text-5xl md:text-7xl mb-4 ${
              isDarkMode ? 'text-[#FFE5EC]' : 'text-[#A4161A]'
            }`}>
              {content.jokes.heading.line1} <span className={isDarkMode ? 'text-[#FF4D6D]' : 'text-[#D00000]'}>{content.jokes.heading.line2}</span>
            </h2>
            <p className={`text-base sm:text-lg font-medium max-w-2xl mx-auto ${
              isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
            }`}>
              {content.jokes.description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {content.jokes.items.map((joke, index) => (
              <JokeCard
                key={index}
                emoji={joke.emoji}
                title={joke.title}
                description={joke.description}
              />
            ))}
          </div>
        </div>
      </section>


      {/* --- INTIMATE LETTER SECTION --- */}
      <section className={`py-16 md:py-24 ${
        isDarkMode ? 'bg-gradient-to-b from-[#9B2226] to-[#800F2F]' : 'bg-gradient-to-b from-[#FFE5EC] to-[#FFC2D1]'
      }`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className={`rounded-lg shadow-2xl p-6 sm:p-8 md:p-16 relative ${
            isDarkMode 
              ? 'bg-gradient-to-b from-[#3D0814] to-[#590D22] border-2 border-[#FF4D6D]/30' 
              : 'bg-gradient-to-b from-[#FFF9F7] to-[#FFFAF8] border border-[#FFB3C1]/30'
          }`}>
            {/* Paper texture overlay */}
            <div className="absolute inset-0 rounded-lg opacity-5 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect fill=%22%23D00000%22 width=%22100%22 height=%22100%22/><circle cx=%2250%22 cy=%2250%22 r=%221%22 fill=%22%23ffffff%22/></svg>')] pointer-events-none"></div>
            
            <div className={`relative z-10 font-serif ${
              isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
            }`}>
              <h2 className={`font-serif text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-center leading-tight ${
                isDarkMode ? 'text-[#FFE5EC]' : 'text-[#D00000]'
              }`}>
                {content.letter.heading}
              </h2>
              
              <div className={`space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl leading-relaxed font-bengali text-justify ${
                isDarkMode ? 'text-[#FFC2D1]' : 'text-[#590D22]'
              }`}>
                <SequentialTypewriter
                  paragraphs={letterTypewriterParagraphs}
                  className="space-y-4 sm:space-y-6"
                />
                
                <div className={`pt-8 text-right ${
                  isDarkMode ? 'text-[#FFE5EC]' : 'text-[#D00000]'
                }`}>
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl italic mb-4">{content.letter.closing}</p>
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold">{content.letter.signature}</p>
                  <p className={`text-sm mt-4 ${
                    isDarkMode ? 'text-[#FF8FA3]' : 'text-[#9B2226]'
                  }`}>{content.letter.date}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#590D22] text-[#FFC2D1] py-10 md:py-12 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="font-serif text-2xl md:text-3xl mb-4">{content.footer.heading}</h2>
          <p className="font-sans mb-8">{content.footer.credits}</p>
          <div className="flex justify-center gap-6">
            <span className="text-xl sm:text-2xl hover:scale-125 transition-transform cursor-default">💌</span>
            <span className="text-xl sm:text-2xl hover:scale-125 transition-transform cursor-default">💏</span>
            <span className="text-xl sm:text-2xl hover:scale-125 transition-transform cursor-default">🌹</span>
          </div>
        </div>
        
        {/* Decorative background circle */}
        <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#800F2F] rounded-b-full opacity-50 pointer-events-none"></div>
      </footer>
    </div>
  );
}
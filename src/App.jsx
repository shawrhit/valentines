import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Heart, ArrowRight, X, Play, Pause, Volume2 } from 'lucide-react';
import { content } from './content';

const supabaseUrl = 'https://btaybuyzqtgbqvkwluwy.supabase.co';
const supabaseAnonKey = 'sb_publishable_syqfVzHNqwiQbGzmmFTf7w_aIKTN0lI';
const supabase = createClient(supabaseUrl, supabaseAnonKey);


// --- NEW COMPONENTS (From V2) ---

// 1. The "Will You Be My Valentine" Popup
const ValentinePopup = ({ onYes }) => {
  const [noBtnPos, setNoBtnPos] = useState({});
  
  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    setNoBtnPos({ position: 'fixed', left: x, top: y });
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFC2D1] p-4 text-center">
      <div className="bg-white p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(208,0,0,0.3)] max-w-lg w-full border-4 border-white ring-4 ring-[#FF4D6D]/30 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-4 bg-stripes-red opacity-20"></div>
        
        <div className="text-6xl mb-6 animate-bounce">💌</div>
        <h1 className="font-serif text-5xl text-[#D00000] mb-8 leading-tight">
          Will you be my <br/><span className="italic text-[#FF4D6D]">Valentine?</span>
        </h1>
        
        <div className="flex gap-8 justify-center items-center relative h-20">
          <button 
            onClick={onYes}
            className="bg-[#D00000] text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg hover:bg-[#9B2226] hover:scale-110 transition-all transform active:scale-95 z-10"
          >
            YES! 💖
          </button>
          
          <button
            onMouseEnter={moveButton}
            onClick={moveButton} // For mobile touch
            style={noBtnPos}
            className="bg-[#FFE5EC] text-[#D00000] text-xl font-bold px-10 py-4 rounded-full shadow-md hover:bg-[#FFB3C1] transition-colors z-20"
          >
            No 😢
          </button>
        </div>
        <p className="mt-8 text-sm text-[#D00000]/60 font-sans font-medium">
          (Warning: The 'No' button is very slippery)
        </p>
      </div>
    </div>
  );
};

// 2. Yay Popup After Yes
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
      const ty = -(Math.random() * 520 + 260); // shoot upward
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

const YayPopup = ({ onClose }) => (
  <div
    className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-4"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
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
        alt="Yay"
        className="mx-auto mb-6 h-[391px] w-[220px] rounded-2xl object-contain"
      />
      <h2 className="font-serif text-4xl text-[#D00000]">Yayyyy!</h2>
      <p className="mt-3 text-[#590D22]">You made my day 💖</p>
      <button
        onClick={onClose}
        className="mt-6 rounded-full bg-[#D00000] px-8 py-3 font-bold text-white shadow-lg hover:bg-[#9B2226]"
      >
        Continue
      </button>
    </div>
  </div>
);

// 3. Confetti Effect (removed)

// --- ORIGINAL COMPONENTS (From V1) ---

// 3. The "Floating 3D-ish" Icon Component
const FloatingIcon = ({ emoji, delay = 0, className }) => (
  <div 
    className={`absolute animate-float text-6xl filter drop-shadow-xl ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {emoji}
  </div>
);

// 4. The Concentric Heart Timer
const LoveTimer = () => {
  const [time, setTime] = useState({ days: 0, hours: 0, heartbeats: 0 });

  useEffect(() => {
    // START DATES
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
      {/* Concentric Circles Background */}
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
      
      <div className="relative z-10 mt-8 font-serif text-[#D00000]">
        <h2 className="text-3xl sm:text-4xl md:text-6xl mb-4">I Have Known You For</h2>
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center text-[#9B2226]">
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

// 5. Photo Card
const PhotoCard = ({ src, caption, rotation = 0, captionFont = 'font-handwriting' }) => (
  <div 
    className="relative group bg-white p-3 pb-12 shadow-xl transition-transform duration-300 hover:z-20 hover:scale-105"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <div className="w-64 h-64 bg-gray-200 overflow-hidden relative">
      <img src={src} alt={caption} className="w-full h-full object-cover" />
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
    </div>
    <p className={`absolute bottom-1 left-0 right-0 text-center ${captionFont} text-2xl text-gray-700`}>
      {caption}
    </p>
    {/* Tape effect */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-sm shadow-sm rotate-2"></div>
  </div>
);

// 6. Enhanced Record Player Music Component
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSong, setCurrentSong] = useState(0);
  const audioRef = useRef(null);
  const diskRef = useRef(null);
  
  const songs = content.music.songs;
  
  // Parse "Artist;Song" format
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
    console.log(`Advancing from song ${currentSong + 1} to ${next + 1}`);
    setCurrentSong(next);
  };
  
  const prevSong = () => {
    const prev = (currentSong - 1 + songs.length) % songs.length;
    console.log(`Going back from song ${currentSong + 1} to ${prev + 1}`);
    setCurrentSong(prev);
  };
  
  // Handle audio source when song changes
  useEffect(() => {
    if (audioRef.current) {
      const wasPlaying = isPlaying;
      audioRef.current.load();
      if (wasPlaying) {
        audioRef.current.play().catch(err => console.error('Play failed:', err));
      }
    }
  }, [currentSong]);
  
  // Sync isPlaying state with actual audio state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-gradient-to-br from-[#590D22] to-[#800F2F] rounded-3xl shadow-2xl border-4 border-[#FF4D6D] p-3 md:p-6 md:max-w-xs">
        {/* Record Player */}
        <div className="relative mb-2 md:mb-4 flex justify-center">
          <div 
            ref={diskRef}
            className="w-16 h-16 md:w-32 md:h-32 rounded-full bg-black border-4 md:border-8 border-[#D00000] shadow-xl relative overflow-hidden animate-spin-slow"
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
          >
            {/* Album Cover Image */}
            <img 
              src={songs[currentSong].cover} 
              alt="Album Cover"
              className="absolute inset-0 w-full h-full object-cover object-center z-0"
              loading="eager"
              crossOrigin="anonymous"
              onLoad={(e) => {
                console.log('Cover loaded successfully:', songs[currentSong].cover);
                e.target.style.opacity = '1';
              }}
              onError={(e) => {
                console.error('Cover failed to load:', songs[currentSong].cover);
                console.error('Full path attempted:', e.target.src);
                // Only set placeholder once to prevent infinite loop
                if (!e.target.src.includes('placeholder')) {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"%3E%3Crect fill="%23D00000" width="1000" height="1000"/%3E%3Ctext fill="white" font-size="60" font-family="Arial" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Cover%3C/text%3E%3C/svg%3E';
                }
              }}
              style={{ opacity: 1 }}
            />
            {/* Center hole */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="w-4 h-4 md:w-8 md:h-8 rounded-full bg-[#FFE5EC] border-2 border-[#FF4D6D]"></div>
            </div>
          </div>
          {/* Needle */}
          <div className={`absolute right-2 md:right-4 top-0 w-1 h-8 md:h-16 bg-[#FFE5EC] origin-bottom transition-transform duration-500 ${
            isPlaying ? 'rotate-[-45deg]' : 'rotate-[-25deg]'
          }`}>
            <div className="w-2 h-2 md:w-3 md:h-3 bg-[#FF4D6D] rounded-full -ml-0.5 md:-ml-1 -mt-1"></div>
          </div>
        </div>
        
        {/* Song Info - Hidden on mobile */}
        <div className="hidden md:block text-center mb-4">
          <p className="text-[#FFE5EC] font-bold text-sm truncate">{song}</p>
          <p className="text-[#FFC2D1] text-xs truncate">{artist}</p>
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-center gap-2 md:gap-3">
          {songs.length > 1 && (
            <>
              <button 
                onClick={prevSong}
                className="bg-white/20 text-[#FFE5EC] p-2 rounded-full hover:bg-white/30 transition-all active:scale-95"
                title="Previous Song"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
              <button 
                onClick={togglePlay}
                className="bg-[#FF4D6D] text-white p-2 md:p-4 rounded-full hover:bg-[#D00000] transition-all hover:scale-110 active:scale-95 shadow-lg"
              >
                {isPlaying ? <Pause className="w-4 h-4 md:w-6 md:h-6" /> : <Play className="w-4 h-4 md:w-6 md:h-6 ml-0.5" />}
              </button>
              <button 
                onClick={nextSong}
                className="bg-white/20 text-[#FFE5EC] p-2 rounded-full hover:bg-white/30 transition-all active:scale-95"
                title="Next Song"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
          {songs.length === 1 && (
            <button 
              onClick={togglePlay}
              className="bg-[#FF4D6D] text-white p-2 md:p-4 rounded-full hover:bg-[#D00000] transition-all hover:scale-110 active:scale-95 shadow-lg"
            >
              {isPlaying ? <Pause className="w-4 h-4 md:w-6 md:h-6" /> : <Play className="w-4 h-4 md:w-6 md:h-6 ml-0.5" />}
            </button>
          )}
        </div>
      </div>
      
      <audio 
        ref={audioRef} 
        src={songs[currentSong].url}
        onEnded={() => {
          console.log('Song ended, playing next...');
          nextSong();
        }}
        onError={(e) => {
          console.error('Audio error:', e);
          console.error('Failed to load:', songs[currentSong].url);
          // Skip to next song if current fails
          setTimeout(() => nextSong(), 1000);
        }}
        onLoadedData={() => console.log('Audio loaded:', songs[currentSong].url)}
        autoPlay
      />
    </div>
  );
};

// 8. Scratchable Inside Jokes Card Component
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
    
    // Check if scratched enough (more sensitive - reveal after 3-4 scratches)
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

// 9. Floating Hearts Background Effect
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

// 10. Fairy Lights Component
const FairyLights = () => (
  <div className="absolute top-0 left-0 right-0 h-20 pointer-events-none z-10">
    <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
      {/* Wire */}
      <path d="M0,50 Q150,30 300,50 T600,50 T900,50 T1200,50" stroke="#9B2226" strokeWidth="2" fill="none" opacity="0.3" />
      
      {/* Lights */}
      {[...Array(12)].map((_, i) => {
        const x = i * 100 + 50;
        const y = 50 + (i % 2 === 0 ? -20 : 20) * Math.sin(i);
        
        return (
          <g key={i}>
            {/* Warm Glow */}
            <circle 
              cx={x} 
              cy={y} 
              r="12" 
              fill="#FFD700" 
              opacity="0.le4"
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
            {/* Bulb */}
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

export default function App() {
  const [started, setStarted] = useState(false);
  const [showYay, setShowYay] = useState(false);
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
    <div className="min-h-screen bg-[#FFC2D1] overflow-x-hidden font-sans selection:bg-[#FF4D6D] selection:text-white">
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

      {/* --- NAVBAR --- */}
      <nav className="px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0 mb-4 text-center md:text-left">
          <div className="flex items-center gap-2 text-[#D00000]">
            <span className="font-serif text-lg md:text-xl">for you,</span>
            <span className="font-serif text-lg md:text-xl">misti doi</span>
          </div>
          <button className="font-serif text-sm sm:text-base md:text-xl text-[#D00000] hover:text-[#9B2226]">
            shaws love leter to silve
          </button>
        </div>
        <div className="h-[2px] w-full bg-[#D00000]"></div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative max-w-7xl mx-auto px-4 md:px-6 pt-8 sm:pt-10 md:pt-16 pb-12 sm:pb-16 md:pb-24 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-8xl text-[#D00000] leading-tight mb-3 sm:mb-4 md:mb-6">
          {content.hero.heading.line1} <br/>
          <span className="text-white drop-shadow-[0_4px_0_rgba(208,0,0,0.5)]">{content.hero.heading.line2}</span> <br/>
          {content.hero.heading.line3}
        </h1>
        <p className="text-sm sm:text-base md:text-xl text-[#D00000] font-medium">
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
      <section className="bg-[#FF8FA3] py-16 md:py-24 relative overflow-hidden">
        <LoveTimer />
        <div className="absolute bottom-10 left-0 right-0 text-center text-white/80 font-serif text-xl">
        </div>
      </section>

      {/* --- CONTENT BLOCKS --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-20 md:space-y-32">
        
        {/* Block 1: Love Coupon Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="md:w-1/2 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#A4161A] leading-tight">
              {content.coupon.heading.line1} <br/>
              <span className="text-white drop-shadow-md">{content.coupon.heading.line2}</span> {content.coupon.heading.line3}
            </h2>
            <p className="text-[#590D22] text-base sm:text-lg font-medium leading-relaxed">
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
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#A4161A] leading-tight mb-6">
              {content.photos.heading.line1} <br/>
              <span className="text-white drop-shadow-md">{content.photos.heading.line2}</span>
            </h2>
            <p className="text-[#590D22] text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-8">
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
      <section className="bg-[#FFE5EC] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#A4161A] mb-4">
              {content.wishJar.heading.line1} <span className="text-[#D00000]">{content.wishJar.heading.line2}</span>
            </h2>
            <p className="text-[#590D22] text-base sm:text-lg font-medium max-w-2xl mx-auto">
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
      <section className="bg-gradient-to-b from-[#FFC2D1] to-[#FFE5EC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#A4161A] mb-4">
              {content.jokes.heading.line1} <span className="text-[#D00000]">{content.jokes.heading.line2}</span>
            </h2>
            <p className="text-[#590D22] text-base sm:text-lg font-medium max-w-2xl mx-auto">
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
      <section className="bg-gradient-to-b from-[#FFE5EC] to-[#FFC2D1] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-b from-[#FFF9F7] to-[#FFFAF8] rounded-lg shadow-2xl p-6 sm:p-8 md:p-16 border border-[#FFB3C1]/30 relative">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 rounded-lg opacity-5 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect fill=%22%23D00000%22 width=%22100%22 height=%22100%22/><circle cx=%2250%22 cy=%2250%22 r=%221%22 fill=%22%23ffffff%22/></svg>')] pointer-events-none"></div>
            
            <div className="relative z-10 font-serif text-[#590D22]">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#D00000] mb-6 sm:mb-8 text-center leading-tight">
                {content.letter.heading}
              </h2>
              
              <div className="space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-[#590D22] text-justify">
                {content.letter.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
                
                <div className="pt-8 text-right text-[#D00000]">
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl italic mb-4">{content.letter.closing}</p>
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold">{content.letter.signature}</p>
                  <p className="text-sm text-[#9B2226] mt-4">{content.letter.date}</p>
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
import { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { content } from '../content';

const songs = content.music.songs;

const parseSong = (name) => {
  const [artist, song] = name.split(';');
  return { artist: artist || 'Unknown', song: song || 'Unknown' };
};

const mmss = (s) => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

/**
 * The J-card label strip along the bottom edge is the tape deck: side label,
 * reels, cover, controls and progress. It flips to side B at the wish jar.
 */
export function Deck({ side = 'A' }) {
  return (
    <div className="deck deck--live" role="region" aria-label="Tape deck">
      <div className="deck__side" aria-live="polite"><span key={side}>SIDE {side}</span></div>
      <Player side={side} />
    </div>
  );
}

function Reel({ playing }) {
  return (
    <svg className={`reel ${playing ? 'reel--play' : ''}`} viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="15.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="17" r="4.5" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x="16" y="5" width="2" height="7" fill="currentColor" transform={`rotate(${a} 17 17)`} />
      ))}
    </svg>
  );
}

function Player({ side }) {
  const audioRef = useRef(null);
  const wantPlay = useRef(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const { artist, song } = parseSong(songs[index].name);
  const next = () => setIndex((i) => (i + 1) % songs.length);
  const prev = () => setIndex((i) => (i - 1 + songs.length) % songs.length);

  // Browsers block sound until the first tap or key press, so the tape
  // starts on her first interaction anywhere on the page.
  useEffect(() => {
    const kick = () => {
      const audio = audioRef.current;
      if (wantPlay.current && audio?.paused) audio.play().catch(() => {});
    };
    const opts = { once: true, capture: true };
    window.addEventListener('pointerdown', kick, opts);
    window.addEventListener('keydown', kick, opts);
    return () => {
      window.removeEventListener('pointerdown', kick, opts);
      window.removeEventListener('keydown', kick, opts);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;
    if (wantPlay.current) audio.play().catch(() => setPlaying(false));
    // volume is applied by its own handler afterwards
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) {
      wantPlay.current = true;
      audio.play().catch(() => {});
    } else {
      wantPlay.current = false;
      audio.pause();
    }
  };

  const seek = (e) => {
    const audio = audioRef.current;
    const v = parseFloat(e.target.value);
    if (Number.isFinite(audio.duration)) audio.currentTime = (v / 100) * audio.duration;
  };

  const changeVolume = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    audioRef.current.volume = v;
  };

  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <>
      <div className="player">
        <span className="deck__mside" aria-hidden="true" key={side}>{side}</span>
        <div className="player__reels"><Reel playing={playing} /><Reel playing={playing} /></div>
        <img className="player__cover" src={songs[index].cover} alt="" width="58" height="58" />
        <div className="player__meta" aria-live="polite">
          <p className="player__song">{song}</p>
          <p className="player__artist typed">{artist}</p>
        </div>
        <div className="player__controls">
          <button className="icon-btn player__prev" onClick={prev} aria-label="Previous song">
            <SkipBack size={18} strokeWidth={2} />
          </button>
          <button className="icon-btn icon-btn--main" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause size={22} strokeWidth={2} /> : <Play size={22} strokeWidth={2} />}
          </button>
          <button className="icon-btn" onClick={next} aria-label="Next song">
            <SkipForward size={18} strokeWidth={2} />
          </button>
        </div>
        <div className="player__progress">
          <input
            className="rail"
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={pct}
            onChange={seek}
            style={{ '--fill': `${pct}%` }}
            aria-label="Song position"
          />
        </div>
        <label className="player__volume">
          <Volume2 size={18} strokeWidth={2} aria-hidden="true" />
          <span className="visually-hidden">Volume</span>
          <input
            className="rail rail--vol"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={changeVolume}
            style={{ '--fill': `${volume * 100}%` }}
          />
        </label>
      </div>
      <div className="deck__right">
        <span className="deck__counter" aria-label={`${mmss(time)} played`}>{mmss(time)}</span>
      </div>
      <div className="deck__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
      <audio
        ref={audioRef}
        src={songs[index].url}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { setDuration(e.currentTarget.duration); setTime(0); }}
        onEnded={next}
        onError={() => setTimeout(next, 1000)}
      />
    </>
  );
}

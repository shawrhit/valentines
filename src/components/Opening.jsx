import { useEffect, useImperativeHandle, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { startLilies } from '../lilies/lilies';
import { content } from '../content';
import { Spine } from './Track';

// The bouquet sits on a pale pastel ground, so its light glyph colours are
// deepened (hue kept) until they read: whites turn rose, greens go leafy.
function deepen(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  const d = max - min;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  if (s < 0.22) { h = 338; s = 0.5; }
  const L = 0.3 + 0.28 * l;
  const S = Math.min(0.7, s * 0.9);
  const C = (1 - Math.abs(2 * L - 1)) * S;
  const X = C * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - C / 2;
  const [a, bb, cc] = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
  return [(a + m) * 255, (bb + m) * 255, (cc + m) * 255];
}

/**
 * Track 01, the hero: the ASCII lilies grow full-screen beside the
 * dedication sticker, which points down to track 02.
 */
export function Opening({ ref }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // Phones: the canvas hugs a full-width bouquet and the sticker follows below.
    // Wide screens: the bouquet steps left so the sticker never covers a lily.
    const small = window.matchMedia('(max-width: 767px)').matches;
    const wide = window.matchMedia('(min-width: 1100px)').matches;
    const engine = startLilies(canvas, {
      background: '#ece6fb',
      quantize: deepen,
      starColor: (a) => `rgba(87, 83, 176, ${(a * 0.45).toFixed(3)})`,
      baseline: small ? 0.985 : 0.98,
      scale: small ? 1.16 : 1.1,
      fitWidth: small,
      centerX: wide ? 0.4 : 0.5,
    });
    engineRef.current = engine;

    // Stop painting while the opening is off screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) engine.resume();
      else engine.pause();
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      engine.stop();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    skip: () => engineRef.current?.skip(),
    replay: () => engineRef.current?.replay(),
    time: () => engineRef.current?.time() ?? 0,
  }));

  return (
    <section className="opening" id="track-01" aria-label="Lilies">
      <Spine no="01" title={content.navbar.title.toLowerCase()} />
      <div className="opening__stage">
        <canvas
          ref={canvasRef}
          className="opening__canvas"
          role="img"
          aria-label="A bouquet of pink lilies drawn in typed characters, growing and opening one by one."
        />
        <Dedication />
      </div>
    </section>
  );
}

function Dedication() {
  return (
    <div className="sticker">
      <h1 className="sticker__q">{content.hero.tagline}</h1>
      <p className="sticker__lede">{content.hero.description}</p>
      <div className="sticker__row">
        <a className="next-cue" href="#track-02">
          Track 02 <ArrowDown size={18} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';

// Grapheme-aware so Bengali conjuncts type as whole characters.
const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
  ? new Intl.Segmenter('bn', { granularity: 'grapheme' })
  : null;
const graphemes = (text) => (segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : Array.from(text));

const pauseAfter = (ch) => (ch === ',' ? 500 : '.!?।'.includes(ch) ? 1000 : 0);

/**
 * Types the letter paragraph by paragraph once it scrolls into view.
 * With reduced motion the whole letter is shown at once. The full text is
 * always available to screen readers.
 */
export function Typewriter({ paragraphs, className }) {
  const ref = useRef(null);
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [visible, setVisible] = useState(false);
  const [para, setPara] = useState(reduced ? paragraphs.length : 0);
  const [pos, setPos] = useState(0);
  const done = para >= paragraphs.length;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const chars = useMemo(() => (done ? [] : graphemes(paragraphs[para])), [done, para, paragraphs]);

  useEffect(() => {
    if (!visible || done) return;
    if (pos >= chars.length) {
      const id = setTimeout(() => { setPara((p) => p + 1); setPos(0); }, 350);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setPos((p) => p + 1), 32 + pauseAfter(chars[pos]));
    return () => clearTimeout(id);
  }, [visible, done, pos, chars]);

  return (
    <div ref={ref} className={className} style={{ minHeight: done ? undefined : '60vh' }}>
      <div className="visually-hidden">
        {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div aria-hidden="true">
        {paragraphs.map((p, i) => {
          if (i > para) return null;
          const text = i < para ? p : chars.slice(0, pos).join('');
          return (
            <p key={i}>
              {text}
              {i === para && !done ? <span className="typewriter-cursor">|</span> : null}
            </p>
          );
        })}
      </div>
    </div>
  );
}

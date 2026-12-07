/**
 * Side A, for Silve: the whole site is a mixtape Rohit made for her.
 *
 * It opens on track 01, the ASCII lilies bouquet, with the dedication
 * sticker. The rest of the tracks play down the page, the J-card strip along
 * the bottom is the tape deck, and it flips to side B at the wish jar.
 *
 * All words live in src/content.js. The relationship start date is in
 * src/components/Sections.jsx (START). The wish jar's Supabase keys are in
 * src/lib/supabase.js.
 */
import { useEffect, useRef, useState } from 'react';
import { Opening } from './components/Opening';
import { Deck } from './components/Deck';
import { Track } from './components/Track';
import { Coupon, Fin, Letter, Photos, Secrets, Timer, WishJar } from './components/Sections';

export default function App() {
  const liliesRef = useRef(null);
  const [side, setSide] = useState('A');

  // The tape flips to side B when she reaches the wish jar.
  useEffect(() => {
    const el = document.getElementById('side-b');
    const io = new IntersectionObserver(
      ([e]) => setSide(e.isIntersecting || e.boundingClientRect.top < 0 ? 'B' : 'A'),
      { rootMargin: '0px 0px -60% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rewind = () => {
    window.scrollTo({ top: 0 });
    liliesRef.current?.replay();
  };

  return (
    <div style={{ paddingBottom: 'var(--deck)' }}>
      <Opening ref={liliesRef} />

      <main>
        <Track id="track-02" no="02" title="known you for" tone="mint">
          <Timer />
        </Track>
        <Track id="track-03" no="03" title="to my heart" tone="butter">
          <Coupon />
        </Track>
        <Track id="track-04" no="04" title="à mes yeux" tone="sky">
          <Photos />
        </Track>
        <Track id="track-05" no="05" title="our secrets" tone="peach">
          <Secrets />
        </Track>
        <Track id="track-06" no="06" title="the letter" tone="blush">
          <Letter />
        </Track>
        <Track id="side-b" no="B1" title="wish jar" tone="lilac" label="Side B: wish jar">
          <WishJar />
        </Track>
        <Track id="fin" no="B2" title="fin" tone="lavender" label="End of the tape">
          <Fin onRewind={rewind} />
        </Track>
      </main>

      <Deck side={side} />
    </div>
  );
}

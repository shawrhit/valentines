import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { content } from '../content';
import { supabase } from '../lib/supabase';
import { Typewriter } from './Typewriter';

const START = new Date('2025-05-25T00:00:00');

/* ----------------------------------------------------------- 02 the timer */
function Digits({ value }) {
  const chars = value.toLocaleString('en-US').split('');
  return (
    <span className="counter-digits" aria-hidden="true">
      {chars.map((c, i) => (
        <span key={i} className={`counter-digit ${c === ',' ? 'counter-digit--sep' : ''}`}>{c}</span>
      ))}
    </span>
  );
}

export function Timer() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = now - START;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000);
  const beats = Math.floor((diff / 1000) * 1.2);

  return (
    <>
      <h2 className="print display">{content.timer.heading}</h2>
      <p className="lede" style={{ marginTop: '1rem', color: 'var(--ink-soft)' }}>{content.timer.since}</p>
      <div style={{ marginTop: '3rem' }}>
        {[
          ['days', days],
          ['hours', hours],
          ['heartbeats', beats, true],
        ].map(([label, v, live]) => (
          <div key={label} className={`counter-row ${live ? 'counter-row--live' : ''}`}>
            <Digits value={v} />
            <span className="counter-label">{label}</span>
            <span className="visually-hidden">{v.toLocaleString()} {label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* --------------------------------------------------------- 03 the coupon */
export function Coupon() {
  const c = content.coupon;
  const items = [c.hugs, c.kisses, c.attention];
  return (
    <div className="coupon">
      <div>
        <h2 className="print display" style={{ color: 'var(--ink)' }}>
          {c.heading.line1} {c.heading.line2}<br />
          <span className="marker" style={{ color: 'var(--pink-ink)' }}>{c.heading.line3}</span>
        </h2>
        <p className="lede" style={{ marginTop: '1.5rem' }}>{c.description}</p>
      </div>
      <div className="ticket">
        <div className="ticket__stub" aria-hidden="true" />
        <div className="ticket__body">
          <p className="ticket__admit">{c.admitOne}</p>
          <h3 className="ticket__title">{c.toMyHeart}</h3>
          <p className="ticket__for">{c.canBeRedeemedFor}</p>
          <ul className="ticket__list">
            {items.map((it) => (
              <li key={it.title} className="ticket__item">
                <span>{it.title}<small>{it.subtitle}</small></span>
                <span className="ticket__dots" aria-hidden="true" />
                <span className="ticket__inf" aria-label="unlimited">∞</span>
              </li>
            ))}
          </ul>
          <div className="ticket__foot">
            <p>{c.footer}</p>
            <p>{c.footerNote}</p>
          </div>
        </div>
        <div className="ticket__stamp" aria-hidden="true">
          <span>no</span><span>expiry</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- 04 the photos */
export function Photos() {
  const p = content.photos;
  return (
    <>
      <h2 className="print display">
        {p.heading.line1}<br />
        <span className="marker" style={{ color: 'var(--pink-ink)' }}>{p.heading.line2}</span>
      </h2>
      <p className="lede" style={{ marginTop: '1.5rem', color: 'var(--ink-soft)' }}>{p.description}</p>
      <div className="photo-strip">
        {p.items.map((photo, i) => (
          <figure key={photo.id} className="photo fold">
            <img src={`/images/photo${photo.id}.jpg`} alt={photo.caption} loading="lazy" />
            <figcaption><b>A{i + 1}</b>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------- 05 the wish jar */
export function WishJar() {
  const w = content.wishJar;
  const [input, setInput] = useState('');
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [newId, setNewId] = useState(null);

  useEffect(() => {
    supabase
      .from('wishes')
      .select('id, text, created_at')
      .order('created_at', { ascending: false })
      .limit(10)
      .then(({ data, error: err }) => {
        if (err) setError("The jar didn't open. Check your connection and reload.");
        else setWishes(data ?? []);
        setLoading(false);
      });
  }, []);

  const add = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setSaving(true);
    setError('');
    const { data, error: err } = await supabase
      .from('wishes')
      .insert({ text })
      .select('id, text, created_at')
      .single();
    if (err || !data) {
      setError("That wish didn't save. Check your connection and try again; your words are still here.");
    } else {
      setWishes((prev) => [data, ...prev]);
      setNewId(data.id);
      setInput('');
    }
    setSaving(false);
  };

  return (
    <>
      <h2 className="print display" style={{ color: 'var(--ink)' }}>
        {w.heading.line1} <span className="marker" style={{ color: 'var(--pink-ink)' }}>{w.heading.line2}</span>
      </h2>
      <p className="lede" style={{ marginTop: '1.5rem' }}>{w.description}</p>
      <div className="jar">
        <form className="jar__write" onSubmit={add}>
          <label className="field-label" htmlFor="wish">{w.inputLabel}</label>
          <textarea
            id="wish"
            className="lined"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={w.placeholder}
            maxLength={280}
          />
          <div style={{ marginTop: '1.25rem' }}>
            <button className="btn btn--solid" disabled={saving || !input.trim()}>
              {saving ? w.buttonLoading : w.buttonText}
            </button>
          </div>
          <p className={`form-msg ${error ? 'form-msg--err' : ''}`} role="status">{error}</p>
        </form>
        <div className="jar__list">
          <h3 className="side-b__title">{w.jarLabel}</h3>
          {loading ? (
            <p className="side-b__empty">{w.loading}</p>
          ) : error && wishes.length === 0 ? null : wishes.length === 0 ? (
            <p className="side-b__empty">{w.noWishes}</p>
          ) : (
            <ol className="side-b">
              {wishes.map((wish, i) => (
                <li key={wish.id} className={wish.id === newId ? 'is-new' : ''}>
                  <b>B{i + 1}</b>
                  <span>{wish.text}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------- 06 the secrets */
function Secret({ title, description }) {
  const canvasRef = useRef(null);
  const boxRef = useRef(null);
  const drawing = useRef(false);
  const [clearing, setClearing] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;
    const paint = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(r.width * dpr);
      canvas.height = Math.ceil(r.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#f6c4d6';
      ctx.fillRect(0, 0, r.width, r.height);
      // marker scribbles
      ctx.strokeStyle = 'rgba(59,49,82,0.14)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (let y = 18; y < r.height; y += 16) {
        ctx.beginPath();
        ctx.moveTo(10, y);
        for (let x = 10; x < r.width - 10; x += 22) ctx.lineTo(x + 11, y + (x % 44 ? 6 : -6));
        ctx.stroke();
      }
      ctx.fillStyle = '#3b3152';
      ctx.font = '22px "Rock Salt", cursive';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('scratch me', r.width / 2, r.height / 2);
    };
    document.fonts?.ready.then(paint);
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const reveal = () => {
    setClearing(true);
    setTimeout(() => setGone(true), 520);
  };

  const scratch = (e) => {
    if (!drawing.current || clearing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const r = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2);
    ctx.fill();
    const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < px.length; i += 16) if (px[i] === 0) clear++;
    if (clear / (px.length / 16) > 0.35) reveal();
  };

  return (
    <div ref={boxRef} className="secret">
      <h3 className="secret__title">{title}</h3>
      <p className="secret__text">{description}</p>
      {!gone && (
        <canvas
          ref={canvasRef}
          className={`secret__cover ${clearing ? 'is-clearing' : ''}`}
          tabIndex={0}
          role="button"
          aria-label="Scratch to reveal a secret. Press Enter to reveal it."
          onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
          onPointerMove={scratch}
          onPointerUp={() => { drawing.current = false; }}
          onPointerCancel={() => { drawing.current = false; }}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } }}
        />
      )}
    </div>
  );
}

export function Secrets() {
  const j = content.jokes;
  return (
    <>
      <h2 className="print display">
        {j.heading.line1} <span className="marker" style={{ color: 'var(--pink-ink)' }}>{j.heading.line2}</span>
      </h2>
      <p className="lede" style={{ marginTop: '1.5rem', color: 'var(--ink-soft)' }}>{j.description}</p>
      <div className="secrets">
        {j.items.map((it) => <Secret key={it.title} title={it.title} description={it.description} />)}
      </div>
    </>
  );
}

/* --------------------------------------------------------- 06 the letter */
export function Letter() {
  const l = content.letter;
  return (
    <article className="letter">
      <h2 className="letter__hello">{l.heading}</h2>
      <Typewriter paragraphs={l.paragraphs} className="letter__body" />
      <div className="letter__sign">
        <p>{l.closing}</p>
        <p className="marker">{l.signature}</p>
        <p className="letter__date">{l.date}</p>
      </div>
    </article>
  );
}

/* ----------------------------------------------------------------- fin */
export function Fin({ onRewind }) {
  const f = content.footer;
  return (
    <div className="fin">
      <h2 className="print display">{f.heading}</h2>
      <p className="lede" style={{ marginTop: '1.25rem', color: 'var(--ink-soft)' }}>{f.note}</p>
      <div style={{ marginTop: '2rem' }}>
        <button className="btn btn--pink" onClick={onRewind}>
          <RotateCcw size={20} strokeWidth={2.25} aria-hidden="true" /> {f.rewind}
        </button>
      </div>
      <p className="fin__credits">{f.credits}</p>
    </div>
  );
}

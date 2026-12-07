---
name: Shaw's Love Letter to Silve
description: A handmade mixtape on the web, in pastels. A soft ground per track, cream paper, plum ink, rose marker, periwinkle print.
colors:
  ink: "#3b3152"
  ink-soft: "#675e7f"
  stock: "#fffbf6"
  stock-2: "#f1e9f4"
  pink: "#f6c4d6"
  pink-ink: "#9e3f68"
  ultra: "#5753b0"
  ultra-soft: "#cdc5f1"
  green: "#3d7a4d"
  lavender: "#ece6fb"
  lavender-spine: "#f6c4d6"
  mint: "#ddf2e6"
  mint-spine: "#b2e0c5"
  butter: "#fcf3d4"
  butter-spine: "#f1d98c"
  sky: "#dfeafa"
  sky-spine: "#b7cef1"
  peach: "#fde5da"
  peach-spine: "#f5c1ab"
  blush: "#fce3ec"
  blush-spine: "#f3bdd1"
  lilac: "#ebe3f8"
  lilac-spine: "#ccbdef"
typography:
  display:
    fontFamily: "Archivo Narrow, Hind Siliguri, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Rock Salt, Hind Siliguri, cursive"
    fontSize: "clamp(1.6rem, 3vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: "Archivo Narrow, Hind Siliguri, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: "Special Elite, Hind Siliguri, Courier New, monospace"
    fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.65
  letter:
    fontFamily: "Special Elite, Hind Siliguri, Courier New, monospace"
    fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Special Elite, Hind Siliguri, Courier New, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.4
  numeral:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6.4vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  bengali:
    fontFamily: "Hind Siliguri, Noto Sans Bengali, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
rounded:
  none: "0px"
  stamp: "50%"
spacing:
  spine: "88px"
  deck: "88px"
  deck-mobile: "72px"
  track-y: "clamp(4rem, 10vw, 8rem)"
  track-x: "clamp(1.25rem, 6vw, 6rem)"
  block: "3.5rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.6rem"
  button-solid-hover:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.stock}"
  button-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.6rem"
  button-pink-hover:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "44px"
  icon-button-main:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.none}"
    size: "52px"
  track:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.ink}"
    padding: "clamp(4rem, 10vw, 8rem) clamp(1.25rem, 6vw, 6rem)"
  spine:
    backgroundColor: "{colors.lavender-spine}"
    textColor: "{colors.ink}"
    width: "{spacing.spine}"
  deck:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    height: "{spacing.deck}"
  deck-counter:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    padding: "0.2rem 0.4rem 0.2rem 0.6rem"
  sticker:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.75rem 2rem 1.6rem"
    width: "min(440px, calc(100% - 2rem))"
  ticket:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ultra}"
    rounded: "{rounded.none}"
  ticket-stamp:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ultra}"
    rounded: "{rounded.stamp}"
    size: "96px"
  scratch-coating:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
  counter-digit:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
  counter-digit-live:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.green}"
  lined-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
---

# Design System: Shaw's Love Letter to Silve

## Overview

**Creative North Star: "The Handmade Mixtape"**

The whole site is a cassette Rohit made for Silve, labelled in pastels. Every section is a track that plays in order, each on its own soft ground with a deeper pastel spine written in marker down its left edge. The page opens on track 01, the ASCII lilies, with the dedication sticker already on its way in. The bottom of the screen is the tape's label strip, and it is a working tape deck from the first screen. Nothing is a web template: depth comes from cream paper objects (a label sticker, a coupon ticket, scratch cards, photo prints) laid on the ground at slight angles, and structure comes from the J-card's own folds and creases.

The page is quiet and dense with her content: ASCII lilies Rohit coded himself, their photos, their songs, a letter typed out in front of her. The interface recedes into the tape's own furniture. Three voices carry all text: typed liner notes, marker handwriting, and printed J-card capitals, all in plum ink. Bengali sits inside all three as a first-class script.

The world refuses the generic love page: no floating hearts, no gradient washes, no rows of equal rounded cards. Its softness comes from flat pastel grounds, never from blends.

**Key Characteristics:**
- Every track has its own flat pastel ground and a deeper spine of the same hue: lavender, mint, butter, sky, peach, blush, lilac.
- A full-height spine at the left edge of every track, sticky while the track scrolls.
- A fixed cream label strip (the deck) with a soft periwinkle top edge, carrying the side, the player and a printed counter.
- Square corners everywhere. Paper objects tilt between -2.5 and 1.5 degrees instead of rounding.
- Plum ink for all type; rose for marker; periwinkle for printing; leaf green only for what is live.
- Three type voices: typed (Special Elite), marker (Rock Salt), printed (Archivo Narrow bold caps).

## Colors

A pastel cassette: soft grounds that change track by track, cream paper, one plum ink, one rose marker, one periwinkle printing ink, and a leaf green kept for things that are live.

### Primary
- **Rose Marker** (pink-ink): the marker. Every marker heading phrase, the sticker dedication, ticket title, photo captions, secret titles, letter greeting and signature, wish numbers, the song title in the deck, the typewriter cursor and the wish field's caret.
- **Lily Pink** (pink): the soft rose. The scratch-card coating, the rewind button, text selection, and the spine of the lilies track.

### Secondary
- **Periwinkle Print** (ultra): J-card printing ink. SIDE A / SIDE B, the coupon ticket's ink, dashed stub and "No expiry" stamp, the filled part of progress rails, the wish list title, solid-button hover, the next-track link cue, and the ruled lines of the wish field.
- **Soft Periwinkle** (ultra-soft): the deck's 5px top edge and the scrollbar thumb.

### Tertiary
- **Leaf Green** (green): live states only. The running seconds row of the timer, and the focus ring on every focusable element.

### Neutral
- **Plum Ink** (ink): all text on every ground, solid buttons, icon-button strokes, slider thumbs, the reels. Its RGB (59, 49, 82) is also the base of every shadow and crease.
- **Faded Plum** (ink-soft): secondary text (ledes on some tracks, artist names, notes, dates, counter labels, credits).
- **Cream Paper** (stock): stickers, the ticket, scratch cards, the deck, timer digit tiles; text on solid buttons.
- **Paper Crease** (stock-2): unfilled rail track, plain button hover fill, ticket stub punches.

### Grounds and spines
Each pair is one track's ground and its spine. The spine is the same hue, deeper.
- **Lavender** (lavender, spine lavender-spine): 01 Lilies, B2 Fin, the page background and the lilies canvas. Its spine is Lily Pink.
- **Mint** (mint, mint-spine): 02 Known you for.
- **Butter** (butter, butter-spine): 03 To my heart.
- **Sky** (sky, sky-spine): 04 À mes yeux.
- **Peach** (peach, peach-spine): 05 Our secrets.
- **Blush** (blush, blush-spine): 06 The letter.
- **Lilac** (lilac, lilac-spine): B1 Wish jar; lilac also fills the deck counter block.

### Named Rules
**The One Ground Per Track Rule.** A track takes exactly one pastel pair, ground and spine, through its tone. Grounds are flat; no track blends into the next.

**The Plum Ink Rule.** Every ground and every paper takes the same plum ink. Colour never changes the text colour; only the voice changes it (marker is rose, printing on the ticket and deck is periwinkle).

**The Green Is Live Rule.** Leaf green marks something happening now (a ticking value, the focused control). It never decorates a static element.

## Typography

**Display Font:** Archivo Narrow 700 (with Arial Narrow)
**Body Font:** Special Elite (with Courier New)
**Marker Font:** Rock Salt (with cursive)
**Bengali:** Hind Siliguri 400/500/600, also the per-glyph fallback in every stack

**Character:** The three faces are the three ways a mixtape gets labelled: typed liner notes, a marker title scrawled on the spine, and the printed capitals of the J-card. All faces are self-hosted.

### Hierarchy
- **Display** (Archivo Narrow 700, clamp(3rem, 8vw, 6rem), line-height 0.92, uppercase, balanced): track headings. A marker phrase may finish the heading inline at 0.62em in Rose Marker.
- **Headline** (Rock Salt 400, clamp(1.6rem, 3vw, 2.2rem), line-height 1.45 to 1.5): the sticker dedication, the letter's greeting (up to 2.8rem), the ticket title. Rock Salt needs line-height 1.4 or more or its ascenders collide.
- **Title** (Archivo Narrow 700, 2rem, uppercase): small printed headings such as the wish list title, the spine number and the SIDE marker in the deck.
- **Body** (Special Elite 400, clamp(1.05rem, 1.6vw, 1.25rem), line-height 1.65, max 52ch): ledes and running text. The letter runs at line-height 1.85 within 68ch.
- **Label** (Special Elite 400, 0.85rem): notes, artist names, form messages.
- **Numeral** (Archivo Narrow 700, tabular figures): timer digits and the deck counter.

### Named Rules
**The Three Voices Rule.** Every piece of text is typed, marker or printed. Printed is always bold uppercase Archivo Narrow; marker is always Rock Salt; everything else is typed.

**The Bengali Is Native Rule.** Hind Siliguri sits second in every font stack so Bengali runs render with proper ligatures inside any voice. Mark Bengali passages with `lang="bn"`.

## Layout

Every section is a track: a two-column grid of the spine (88px) and a body. The body pads by clamp(4rem, 10vw, 8rem) vertically and clamp(1.25rem, 6vw, 6rem) horizontally, capped at 1320px. Content blocks inside a track sit 3.5rem below the lede. The deck is fixed to the bottom at 88px (72px on phones), and the opening fills the viewport above it, with the bouquet shifted left on wide screens so the sticker never covers a lily.

Track order is fixed: 01 Lilies, 02 Known you for, 03 To my heart, 04 À mes yeux, 05 Our secrets, 06 The letter, then side B: B1 Wish jar, B2 Fin. The deck's SIDE label flips from A to B when the wish jar arrives.

At 767px and below the spine collapses into a horizontal sticky label bar at the top of each track, and the opening stacks the spine above a full-width bouquet with the sticker in flow below it, overlapping its base. The deck drops the side panel, cover, previous button and progress rail, shows the side letter in print, loses its top edge, and moves progress to a 4px bar along its top. Grids (photos 4 to 2 columns, coupon and wish jar 2 to 1, secrets 3 to 1) step down at 900px. Player volume hides below 1100px.

## Elevation & Depth

The grounds are flat. Depth belongs only to paper objects resting on them, which cast soft, long, low plum shadows (always rgba(59, 49, 82, alpha)) and sit at a slight rotation, like a sticker or ticket dropped on a desk. The timer digits are the one recessed element: soft inset shadows sink each digit into a cream tile.

### Shadow Vocabulary
- **Sticker** (`box-shadow: 0 22px 44px -16px rgba(59,49,82,0.35), 0 2px 4px rgba(59,49,82,0.12)`): the dedication sticker over the lilies.
- **Ticket** (`box-shadow: 0 28px 50px -18px rgba(59,49,82,0.45), 0 2px 6px rgba(59,49,82,0.15)`): the coupon ticket.
- **Card** (`box-shadow: 0 20px 36px -18px rgba(59,49,82,0.4)`): scratch cards.
- **Print** (`box-shadow: 0 10px 20px -12px rgba(59,49,82,0.45)`): photo prints; the deck cover uses a smaller version.
- **Stamp** (`box-shadow: 0 8px 16px -8px rgba(59,49,82,0.45)`): the "No expiry" stamp on the ticket.
- **Digit tile** (`box-shadow: inset 0 8px 10px -8px rgba(59,49,82,0.35), inset 0 -8px 10px -8px rgba(59,49,82,0.35), 0 1px 0 rgba(59,49,82,0.08)`): timer digits.

### Named Rules
**The Paper Only Rule.** Shadows belong to paper objects that sit on the ground (sticker, ticket, stamp, scratch card, photo print). Buttons, the deck and spines never cast shadows.

**The Plum Shadow Rule.** Shadows and creases are tinted plum, never black, so they sit softly on every pastel.

## Shapes

Corners are square throughout (0px). Form comes from cassette and print artefacts instead: rotated paper (-2.5deg sticker, 1.5deg ticket, -2/1.5/-1deg scratch cards, a 14deg stamp), the J-card fold (a 1px plum crease at 16% on a panel's right edge), dashed and dotted rules borrowed from tickets and tracklists, and the ticket stub's punched edge. The only circles are the ticket's double-ruled stamp, the slider thumbs and the reels.

## Components

### Buttons
Printed and tactile: bold uppercase Archivo Narrow on a 3px square plum border.
- **Shape:** square corners, 3px border.
- **Solid:** plum fill, cream text; hover turns periwinkle. Used for dropping a wish.
- **Pink:** Lily Pink fill, plum border and text; hover goes to cream. Used for rewind.
- **Press:** every button nudges down 2px on active. Disabled drops to 50% opacity.

### Icon Buttons
Deck controls. 44px square, 2px plum border, Lucide line icons; hover inverts to plum fill. The main play/pause is 52px and solid plum, turning periwinkle on hover.

### Spine
The track label. Full height, 88px wide, sticky; the label reads bottom to top: track number in printed bold beside the title in marker, both in plum on the track's deeper pastel. On phones it becomes a sticky horizontal bar in the same colour.

### Deck (signature)
The tape's label strip: cream, fixed to the bottom, with a 5px soft periwinkle top edge. It is the player from the first screen: two spinning plum reels (paused when the music pauses), cover, song in rose marker and artist in typed, controls, a periwinkle progress rail, and the elapsed time in a lilac counter block. The SIDE label flips in on change.

### Sticker
The label sticker over the lilies: cream paper, -2.5deg, sticker shadow, slides and unblurs in over 900ms as the lilies open (on phones it sits in flow below the bouquet). Carries the dedication in rose marker and a periwinkle link cue to track 02.

### Coupon Ticket
Cream paper printed in periwinkle: dashed stub with punched holes, ADMIT ONE in a bordered printed box, marker title, items with dotted leaders, ruled foot. A round double-ruled "No expiry" stamp sits over its top-right corner at 14deg. The ticket rests at 1.5deg and straightens on hover.

### Scratch Card
Cream card with a Lily Pink coating, scribbled with plum marker lines and "scratch me" in plum marker, which clears to the secret beneath.

### Timer Digits
Printed plum numerals in recessed cream tiles; the seconds row turns leaf green.

### Inputs / Fields
A lined field: no box, periwinkle ruled lines at 2.1rem, typed text, rose caret. Focus lifts the field with a 60% cream wash instead of an outline.

### The Lilies
The ASCII bouquet renders on the lavender ground. Its glyph colours keep their hue but are deepened until they read on the pale ground (near-whites become rose, greens go leafy), and the faint background stars are periwinkle at low alpha.

## Do's and Don'ts

### Do:
- **Do** make every new section a track with a spine and its own pastel pair, ground and deeper spine of the same hue.
- **Do** write headings in printed bold caps, finishing with a rose marker phrase when the line wants a hand-written voice.
- **Do** set all type in plum ink, marker in Rose Marker, and printed ticket and deck furniture in periwinkle.
- **Do** keep corners square and give paper objects a small rotation (within plus or minus 2.5deg) and a soft long plum shadow.
- **Do** reserve leaf green for live values and the focus ring.
- **Do** deepen any colour drawn on a pastel ground until it reads, keeping its hue.
- **Do** include Hind Siliguri in every stack and mark Bengali with `lang="bn"`.
- **Do** honour reduced motion: reels, stickers, flips and typing all settle immediately.

### Don't:
- **Don't** use gradient washes, floating hearts, or rows of equal rounded cards.
- **Don't** round corners on buttons, panels or paper.
- **Don't** add dividers that are not J-card folds, ticket rules or tracklist rules.
- **Don't** set marker text below line-height 1.4.
- **Don't** put shadows on buttons, the deck or spines, and don't use black in a shadow.
- **Don't** use green as decoration.

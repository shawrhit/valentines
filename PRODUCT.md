# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One reader: Silve ("misti doi", "Shona"), Rohit's partner. She opens the link on her own phone or laptop, usually alone, at a quiet moment. The job is to feel loved and to linger: listen, read, scratch, leave a wish, come back later.

## Product Purpose

A personal, hand-built gift website from Rohit to Silve. Originally made for Valentine's Day 2026; it is now a timeless "just because" site she can return to on any day. Success is her staying through to the letter, adding wishes to the jar, and opening it again.

## Positioning

Everything on it is theirs: their photos, their songs, their inside jokes in Bengali and English, a letter typed out in front of her, and a bouquet of ASCII lilies Rohit coded himself. No template could copy that content.

## Operating Context

- Lands straight on the hero: a full-screen ASCII lilies bouquet that grows and blooms on a canvas, with the dedication beside it (below it on phones). No question gate.
- Music starts on her first tap or key press (4 tracks).
- Mixed English and Bengali text; Bengali needs proper ligature rendering.
- Mostly mobile, sometimes desktop.

## Capabilities and Constraints

- React 19 + Vite + Tailwind 4; deployed on Vercel/Netlify as a static build.
- Kept features: ASCII lilies hero, relationship timer (since 2025-05-25), 8-photo gallery with captions, love coupon ticket, scratch-to-reveal inside-joke cards, Supabase wish jar (`wishes` table), typewriter love letter, music player.
- All text lives in `src/content.js`.

## Brand Commitments

- Names and nicknames: Silve, misti doi (মিষ্টি দই), Shona, Rohit / Shaw.
- The ASCII lilies animation (`src/lilies` port of Rohit's original) is his own artwork and is shown as he made it.
- Holiday framing is retired: no "Valentine's Day" headline copy. The letter keeps its original date as a fact.

## Evidence on Hand

- Photos: `public/images/photo1-8.jpg`, `IMG_20251229_013143_300.jpg`, `deal.png`, `yay-kitty.gif`.
- Music and covers: `public/music/`.
- Letter, captions, jokes: `src/content.js`.

## Product Principles

1. Her content leads; the interface recedes.
2. Every interaction is a small gift (grow, scratch, type, drop a wish), never a chore.
3. Bengali is a first-class language on the page.
4. It must feel handmade by him, not like a template.

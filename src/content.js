/**
 * Content Configuration File
 * 
 * Centralized content management for the Valentine's Day website.
 * All text, captions, music playlist, and customizable strings are defined here.
 * 
 * Purpose:
 * - Separate content from code for easy customization
 * - Support for Unicode characters (Bengali, emojis, special characters)
 * - Single source of truth for all user-facing text
 * 
 * Sections:
 * - navbar: Navigation bar text
 * - hero: Landing section heading and description
 * - coupon: Love coupon card text and redeemable items
 * - photos: Photo gallery captions (8 photos)
 * - wishJar: Digital wish jar labels and placeholders
 * - jokes: Inside jokes/memories cards (3 cards)
 * - letter: Personalized love letter with Bengali phrases
 * - music: Song playlist with artist names, file paths, and covers
 * - footer: Footer text and credits
 * 
 * Usage:
 * Import in App.jsx: import { content } from './content';
 * Access values: content.hero.heading.line1
 * 
 * Notes:
 * - Keep photo captions short (2-4 words) for polaroid aesthetic
 * - Music song names use format: "Artist;Song Title" (semicolon separator)
 * - Bengali text is fully supported in letter paragraphs
 * - Use \n for line breaks in longer text if needed
 * 
 * @version 3.0.0
 * @date December 2026
 */

// All text content for the Valentine's website
// Modify these values to customize the website without touching the code

export const content = {
  navbar: {
    title: "Shaw's Love Letter to Silve",
  },

  hero: {
    tagline: "For You, My Misti Doi",
    description:
      "I created this digital space just to remind you how much you mean to me.",
  },

  coupon: {
    heading: {
      line1: "Special",
      line2: "Coupon",
      line3: "for You",
    },
    description:
      "Redeem anytime, anywhere. No expiration date. Unlimited uses. Your exclusive VIP pass to my heart.",
    header: "LOVE COUPON",
    admitOne: "ADMIT ONE",
    toMyHeart: "To My Heart",
    canBeRedeemedFor: "Can Be Redeemed For",
    hugs: {
      title: "Unlimited Hugs",
      subtitle: "Warm & Tight",
    },
    kisses: {
      title: "Unlimited Kisses",
      subtitle: "Sweet & Spontaneous",
    },
    attention: {
      title: "Unlimited Attention",
      subtitle: "24/7 Support",
    },
    footer: "VALID FOREVER • NO EXPIRY",
    footerNote: "Must be claimed with love",
  },

  photos: {
    heading: {
      line1: "À mes yeux",
      line2: "Tu es la plus belle",
    },
    description: "There is nothing like an ugly photo of my beautiful baby.",
    items: [
      { id: 1, caption: "Stole My Heart" },
      { id: 2, caption: "A Literal Doll" },
      { id: 3, caption: "Favourite Photo" },
      { id: 4, caption: "Moon" },
      { id: 5, caption: "Her Eyes" },
      { id: 6, caption: "Mon Amour" },
      { id: 7, caption: "<3" },
      { id: 8, caption: "My Queen" },
    ],
  },

  wishJar: {
    heading: {
      line1: "Digital",
      line2: "Wish Jar",
    },
    description:
      "Add a wish for something you want us to do or a little dream you want us to share.",
    label: "Love Wish",
    placeholder: "e.g., A cozy movie night with popcorn...",
    inputLabel: "Write your wish",
    buttonText: "Drop in the Jar",
    buttonLoading: "Saving...",
    noWishes: "No wishes yet. Add the first one.",
    loading: "Loading wishes...",
    jarLabel: "Jar of Dreams",
  },

  jokes: {
    heading: {
      line1: "Our Little",
      line2: "Secrets",
    },
    description:
      "The inside jokes only we understand. These moments make us... us.",
    items: [
      {
        emoji: "❓",
        title: "করলে না?",
        description:
          "কিছু তো করলে না!",
      },
      {
        emoji: "💻",
        title: "She works in Delhi",
        description:
          "And takes metro to work ;)",
      },
      {
        emoji: "🍧",
        title: "Goody Goody Gum",
        description:
          "There are good pepul, there are bad pepul...there are goody goody pepul",
      },
    ],
  },

  letter: {
    heading: "My Shona,",
    paragraphs: [
      "\"Hey, I like you.\"",
      "\"I like you too, I wanna know so much about you.\"",
      "Our journey definitely didn't start with just those words, but they removed the last barrier between us. From that moment on, we could finally be whatever we wanted to be. And somewhere along the way, 'I like you' quietly turned into ভালো লাগার সেই সহজ মুহূর্তগুলো কখন যে গভীর ভালোবাসায় মিশে গেল, টেরও পাইনি।",
      "From those first texts and photos to voice notes, long calls, and finally our confessions, we have come so far yet grown so close. Every little step brought us nearer, and now I can truly say, তুমি এখন আমার সেই ঠিকানা, যেখানে আমি বারবার ফিরে আসতে চাই। You mean so much to me.",
      "I built this entire website just for you because a regular card wouldn't cut it. Every day with you feels like a new adventure. From the small moments we share to the big dreams we chase, you make everything brighter. তোমার উপস্থিতিতেই আমার পৃথিবীটা পূর্ণতা পায়।",
      "I am so incredibly grateful for you. You gave me everything I ever wanted and dreamt of. You make me feel things I never thought I could feel, and you make me do things I never thought I would do. Thank you for choosing me and accepting me for exactly who I am. আমার সব অপূর্ণতা নিয়ে আমাকে আপন করে নেওয়ার জন্য কৃতজ্ঞ।",
      "They say, 'Don't accept your lover as they are; instead, gradually change them to their best possible form.' You have truly made the best out of me, and I am so thankful for that growth. With you, I feel like a better version of myself. তোমার ছোঁয়ায় আমার অগোছালো জীবনটাও একটা সুন্দর গল্প মনে হয়।",
      "I love your smile. You are my favorite notification and my favorite person. হাজারো ভিড়েও আমার চোখ শুধু তোমাকেই খোঁজে। Here's to us, to more memories, and to forever.",
    ],
    closing: "With all my love,",
    signature: "Rohit",
    date: "February 14, 2026",
  },

  timer: {
    heading: "I Have Known You For",
    since: "since 25 May 2025",
  },

  footer: {
    heading: "End of the tape",
    note: "Rewind it whenever you miss me.",
    rewind: "Rewind",
    credits: "Made by hand, with love and code",
  },

  music: {
    songs: [
      { name: "Cigarettes After Sex;Tejano Blue", url: "/music/Cigarettes After Sex-Tejano Blue.mp3", cover: "/music/Cigarettes After Sex-Tejano Blue.jpg" },
      { name: "The 1975;About You", url: "/music/The 1975-About You.mp3", cover: "/music/The 1975-About You.jpg" },
      { name: "Taylor Swift;Daylight", url: "/music/Taylor Swift-Daylight.mp3", cover: "/music/Taylor Swift-Daylight.jpg" },
      { name: "Cigarettes After Sex;Sunsetz", url: "/music/Cigarettes After Sex-Sunsetz.mp3", cover: "/music/Cigarettes After Sex-Sunsetz.jpg" },
    ],
  },
};

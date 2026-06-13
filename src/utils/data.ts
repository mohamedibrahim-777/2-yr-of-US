/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LoveMemory, LoveQuote, QuoteCategory, QuizQuestion, LoveMilestone } from "../types";

export const MEMORIES_DATA: LoveMemory[] = [
  {
    id: "scene-1",
    title: "The Rainy Bouquet",
    date: "July 2024",
    category: "rainy",
    visualDescription: "Boyfriend holding a vibrant red and pink bouquet, girlfriend in a marbled blue-green hijab, smiling on a rainy day.",
    caption: "The day I got to see you holding those beautiful red and pink flowers, your smile shining brighter than any bouquet ever could. Even the overcast sky felt absolutely perfect.",
    quote: "In your smile, I see something more beautiful than stars.",
    quoteAuthor: "Beth Revis"
  },
  {
    id: "scene-2",
    title: "Our Matching Footsteps",
    date: "August 2024",
    category: "aesthetic",
    visualDescription: "Top-down shot of our feet on wet pavement, girlfriend in dark abaya/sandals, boyfriend in dark trousers.",
    caption: "Every single step we take, no matter where the road leads, we take it side by side. Our footprints marking the quiet start of forever.",
    quote: "If I know what love is, it is because of you.",
    quoteAuthor: "Hermann Hesse"
  },
  {
    id: "scene-3",
    title: "Warm Solace Indoors",
    date: "October 2024",
    category: "home",
    visualDescription: "Boyfriend in brown shirt and girlfriend in floral gold patterns sitting close under soft home lights.",
    caption: "There is a deep, cozy peace that washes over me whenever we sit together like this. You are my home, my safety, and my happiest shelter.",
    quote: "You have a place in my heart no one else could ever have.",
    quoteAuthor: "F. Scott Fitzgerald"
  },
  {
    id: "scene-4",
    title: "Shy Mehendi Smiles",
    date: "November 2024",
    category: "playful",
    visualDescription: "Inside near bookshelves, boyfriend covers eyes shyly, girlfriend shows elegant henna patterns.",
    caption: "You proudly showing off your intricate mehendi while I put my hand over my face laughing. You always find a way to make me blush, and I cherish every second!",
    quote: "You hold my hand for a while, but you hold my heart forever.",
    quoteAuthor: "Unknown"
  },
  {
    id: "scene-5",
    title: "Cozy Shelves & Secret Glances",
    date: "December 2024",
    category: "home",
    visualDescription: "Sitting close in front of bookshelves, girlfriend resting hand on cheek with black hijab, boyfriend looking happy.",
    caption: "An afternoon spent with rooms of books, but all my focus was on you. You're the only story I want to read, memorize, and live with every single day.",
    quote: "I am who I am because of you. You are every reason, every hope, and every dream I've ever had.",
    quoteAuthor: "Nicholas Sparks"
  },
  {
    id: "scene-6",
    title: "The Candid Bliss",
    date: "January 2025",
    category: "playful",
    visualDescription: "A beautiful blur of candid laughter, boyfriend looking happy, girlfriend turning to look at him.",
    caption: "A gorgeous blur of sheer laughter. They say some moments pass too quickly, but with you, even the briefest candid clicks are etched in my memory forever.",
    quote: "We loved with a love that was more than love.",
    quoteAuthor: "Edgar Allan Poe"
  },
  {
    id: "scene-7",
    title: "Our Quiet Sanctuary",
    date: "February 2025",
    category: "home",
    visualDescription: "Boyfriend and girlfriend sitting closely, girlfriend's head resting near him as she smiles.",
    caption: "The perfect blend of silence, comfort, and reassurance. Every single photograph of us tells a story of gentle trust and endless warmth.",
    quote: "Love is not about looking at each other, but looking in the same direction.",
    quoteAuthor: "Antoine de Saint-Exupéry"
  },
  {
    id: "scene-8",
    title: "The Henna Ring",
    date: "March 2025",
    category: "special",
    visualDescription: "Girlfriend showing a beautiful silver flower ring on her hand adorned with elegant henna patterns.",
    caption: "The beautiful henna patterns tracing your hands, and that delicate flower ring catching the light. Every detail of you is my favorite work of art.",
    quote: "I’ve fallen in love many times... and it is always with you.",
    quoteAuthor: "Unknown"
  },
  {
    id: "scene-9",
    title: "Cool Tech Vibes",
    date: "April 2025",
    category: "playful",
    visualDescription: "Playful selfie with black sunglasses overlays, both looking cool and full of life.",
    caption: "Trying out our funky black shades filters because life is too short to be serious! Every normal day turns into a full studio comedy show with you.",
    quote: "We are all a little weird, and when we find someone whose weirdness is compatible with ours, we join together.",
    quoteAuthor: "Robert Fulghum"
  },
  {
    id: "scene-10",
    title: "A Vintage Cinematic Love",
    date: "May 2025",
    category: "aesthetic",
    visualDescription: "Romantic retro film border, both looking happy and pointing, styled like an old classic movie clip.",
    caption: "Like a timeless scene straight out of an old romance movie. These past 2 years have been the most beautiful cinematic journey, and you're my leading star.",
    quote: "I swear I couldn't love you more than I do right now, and yet I know I will tomorrow.",
    quoteAuthor: "Leo Christopher"
  },
  {
    id: "scene-11",
    title: "Pink Bow Shenanigans",
    date: "June 2025",
    category: "playful",
    visualDescription: "High contrast black and white selfie with neon pink bow filters on our heads.",
    caption: "Our true colors! Rocking matches of funny pink bow filters. You're the only person I can act completely silly with while feeling entirely safe and loved.",
    quote: "Love is being stupid together.",
    quoteAuthor: "Paul Valéry"
  },
  {
    id: "scene-12",
    title: "My Whole Day",
    date: "July 2025",
    category: "home",
    visualDescription: "A sweet portrait holding the 'my day' label, capturing girlfriend's beautiful soft smile.",
    caption: "Literally 'my day, my week, and my entire forever'. Seeing your soft smile in this picture is a direct cure for any cold day I will ever face.",
    quote: "You are my today and all of my tomorrows.",
    quoteAuthor: "Leo Christopher"
  },
  {
    id: "scene-13",
    title: "The Sidelong Glance",
    date: "August 2025",
    category: "aesthetic",
    visualDescription: "Vintage filtered couch picture, looking sideways at each other with soft grins.",
    caption: "The way our eyes find each other across the room. That silent, comfortable language we speak that belongs only to the two of us.",
    quote: "The real lover is the one who can thrill you by just smiling into your eyes.",
    quoteAuthor: "Marilyn Monroe"
  },
  {
    id: "scene-14",
    title: "Sweet Thursday Throwback",
    date: "September 2025",
    category: "special",
    visualDescription: "A polaroid style portrait saying 'Thursday' in scripted text, vintage coloring.",
    caption: "Throwback to a simple Thursday that you walked into and transformed into a grand memory. Thank you for making ordinary moments feel like poetry.",
    quote: "Grow old along with me! The best is yet to be.",
    quoteAuthor: "Robert Browning"
  },
  {
    id: "scene-15",
    title: "Winds of the Green Hills",
    date: "October 2025",
    category: "adventure",
    visualDescription: "Outdoors on a high green mountain under cloudy skies, boyfriend in hoodie, girlfriend in sunglasses.",
    caption: "Standing high on the green hills, facing a beautiful windy sky. No matter which way the wind blows, having you beside me makes me feel completely invincible.",
    quote: "Love is like the wind, you can't see it but you can feel it.",
    quoteAuthor: "Nicholas Sparks"
  },
  {
    id: "scene-16",
    title: "Basking in Sunbeams",
    date: "November 2025",
    category: "adventure",
    visualDescription: "Close hilltop selfie, sun rays shining on our faces as we smile together.",
    caption: "Soaking up the beautiful sunshine and refreshing breeze. Looking back at these past 24 months, we have climbed mountains, and we did it laughing.",
    quote: "You make my soul blossom.",
    quoteAuthor: "Unknown"
  },
  {
    id: "scene-17",
    title: "Sassy sunglass peek",
    date: "December 2025",
    category: "adventure",
    visualDescription: "Girlfriend peeking coyly over her dark sunglasses, smiling warmly with her ring glowing on her finger.",
    caption: "That charming, sassy look you give me over your sunglasses! Your playful warmth is my absolute favorite spark in this whole world. Happy 2 years, love!",
    quote: "You are the finest, loveliest, tenderest, and most beautiful person I have ever known.",
    quoteAuthor: "F. Scott Fitzgerald"
  },
  {
    id: "scene-18",
    title: "That Adorable Gaze",
    date: "January 2026",
    category: "special",
    visualDescription: "Close portrait of girlfriend in a elegant black scarf, looking exceptionally lovely and happy.",
    caption: "A quiet moment with you looking straight at me with that absolutely adorable, pure-hearted smile. I swear my heart skips a beat every single time.",
    quote: "My heart is and always will be yours.",
    quoteAuthor: "Jane Austen"
  },
  {
    id: "scene-19",
    title: "The Dreamy Latte Escape",
    date: "February 2026",
    category: "special",
    visualDescription: "Sharing warm beverages, steaming mugs of hot lattes on a cozy coffee table.",
    caption: "Warm cups of tea, endless conversations, and your laughter echoing across the table. It's the simple hours we spend doing nothing that mean the most.",
    quote: "I love you because the entire universe conspired to help me find you.",
    quoteAuthor: "Paulo Coelho"
  },
  {
    id: "scene-20",
    title: "Into Our Third Year!",
    date: "Today & Beyond",
    category: "special",
    visualDescription: "An artistic visualization of two hands held tight together, forming an infinite heart loop.",
    caption: "Two years of golden memories behind us, and a lifetime of adventures ahead. Here's to step one, step two, and all the steps into our beautiful future.",
    quote: "Whatever our souls are made of, his and mine are the same.",
    quoteAuthor: "Emily Brontë"
  }
];

export const LOVELY_QUOTES: LoveQuote[] = [
  {
    text: "I love you not only for what you are, but for what I am when I am with you.",
    author: "Elizabeth Barrett Browning",
    category: QuoteCategory.ROMANTIC
  },
  {
    text: "You are the best thing that's ever been mine.",
    author: "Taylor Swift",
    category: QuoteCategory.ROMANTIC
  },
  {
    text: "My love for you is a journey; starting at forever, and ending at never.",
    author: "Anonymous",
    category: QuoteCategory.ROMANTIC
  },
  {
    text: "If I had a flower for every time I thought of you... I could walk through my garden forever.",
    author: "Alfred Tennyson",
    category: QuoteCategory.ROMANTIC
  },
  {
    text: "I love you more than biryani—and you know how seriously I take my meals!",
    author: "Your Boyfriend",
    category: QuoteCategory.FUNNY
  },
  {
    text: "I want to be the reason you look down at your phone and smile, then walk into a pole.",
    author: "Anonymous",
    category: QuoteCategory.FUNNY
  },
  {
    text: "Love is sharing your dessert, even when you explicitly said you didn't want any and then ate half of mine.",
    author: "Boyfriend Rules",
    category: QuoteCategory.FUNNY
  },
  {
    text: "You are the cream to my coffee, the cheese to my pizza, and the absolute weird to my crazy.",
    author: "Happy Couple",
    category: QuoteCategory.FUNNY
  },
  {
    text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    author: "Lao Tzu",
    category: QuoteCategory.INSPIRATIONAL
  },
  {
    text: "Love doesn't make the world go 'round. Love is what makes the ride worthwhile.",
    author: "Franklin P. Jones",
    category: QuoteCategory.INSPIRATIONAL
  },
  {
    text: "The best and most beautiful things in this world cannot be seen or even heard, but must be felt with the heart.",
    author: "Helen Keller",
    category: QuoteCategory.INSPIRATIONAL
  },
  {
    text: "Two years of building a foundation of support, mutual respect, and infinite giggles.",
    author: "Our Journey",
    category: QuoteCategory.INSPIRATIONAL
  }
];

export const LOVE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Where did we go where the heavy mountain winds blew our hair and we had to hold our sunglasses tightly?",
    options: ["The sandy beach shores", "The windy green hilltops", "The bustling city center", "A cozy indoor mall"],
    correctAnswer: "The windy green hilltops",
    hint: "Think about the pictures where we wore black sunglasses and had standard beautiful clouds in the sky!",
    successMessage: "Correct! That beautiful green peak felt so free, and your sunglasses peek was purely iconic! ❤️"
  },
  {
    id: 2,
    question: "What color/pattern did you wear on the day we sat indoors with soft lights and had that cozy portrait of us?",
    options: ["Solid royal blue", "Soft pastel purple", "Beautiful gold & floral pattern headscarf", "A plain grey hoodie"],
    correctAnswer: "Beautiful gold & floral pattern headscarf",
    hint: "It matches the warm, vintage lighting inside our cozy home room!",
    successMessage: "Yes, exactly! You looked stunning and so serene in that gold and floral framing. I kept staring! ✨"
  },
  {
    id: 3,
    question: "What color was the gorgeous flower bouquet I got to see you holding on that overcast morning?",
    options: ["Yellow and white daisies", "Blue Hydrangeas", "Vibrant red and pink roses/flowers", "Purple lavenders"],
    correctAnswer: "Vibrant red and pink roses/flowers",
    hint: "It has a bright red outer wrap and looks incredibly rich next to your blue-green marbled hijab!",
    successMessage: "Perfect! You held that red and pink bouquet, and it matched the beautiful blush on your cheeks. 🌸"
  },
  {
    id: 4,
    question: "Which hilarious photo filter made us look B&W with bright pink matching items on our heads?",
    options: ["Cool round retro glasses", "Bunny ears and whiskers", "Silly pink bows on both of our heads", "Cute kitty face paint"],
    correctAnswer: "Silly pink bows on both of our heads",
    hint: "Black and white photo but with bright neon-pink accessories that make us look super fashionable!",
    successMessage: "Haha yes! We rocked those pink bows like absolute runway models. I love our silly side so much! 🎀"
  },
  {
    id: 5,
    question: "How long have we officially been traveling on this beautiful road of love together?",
    options: ["1 Year", "2 Whole Years (730 Days)", "6 Months", "5 Golden Years"],
    correctAnswer: "2 Whole Years (730 Days)",
    hint: "This is our big milestone celebration today!",
    successMessage: "THAT'S RIGHT! 2 amazing, unforgettable, laughter-filled years. Here's to eternity together, my world! 💖"
  }
];

// Default photos bundled with the site (served from /public/photos).
// These show in every gallery slot automatically — no upload needed.
// A user-uploaded photo (stored in IndexedDB) overrides the default for that slot.
export const DEFAULT_PHOTOS: Record<string, string> = Object.fromEntries(
  MEMORIES_DATA.map((m, i) => [m.id, `/photos/scene-${i + 1}.jpeg`])
);

export const MILESTONES_DATA: LoveMilestone[] = [
  {
    id: "miles-1",
    title: "The First Hello",
    dateString: "June 13, 2024",
    description: "The spark that started it all. The day my life changed in the most unexpected, beautiful way.",
    isCompleted: true,
    category: "milestone"
  },
  {
    id: "miles-2",
    title: "The Rainy Bouquet Ceremony",
    dateString: "July 2024",
    description: "Meeting up, holding gorgeous fresh flowers, and smiling under the quiet rainy sky.",
    isCompleted: true,
    category: "milestone"
  },
  {
    id: "miles-3",
    title: "Climbing Our First Mountain",
    dateString: "October 2025",
    description: "Standing on top of the green peaks together, watching the clouds and holding hands against the wind.",
    isCompleted: true,
    category: "milestone"
  },
  {
    id: "miles-4",
    title: "Celebrating 2 Golden Years",
    dateString: "June 13, 2026 (Today)",
    description: "Looking back at our 20 unforgettable scenes, completely in love, and ready for more.",
    isCompleted: true,
    category: "milestone"
  },
  {
    id: "promise-1",
    title: "Always Make You Smile",
    dateString: "Always & Forever",
    description: "Even on the rainy, overcast days, I promise to be your personal sunshine and make you laugh till your cheeks hurt.",
    isCompleted: false,
    category: "promise"
  },
  {
    id: "promise-2",
    title: "More Travels to Green Hills",
    dateString: "Upcoming Future",
    description: "To take you to even more breathtaking hills, and capture even more sunglass-peeking photos together.",
    isCompleted: false,
    category: "promise"
  },
  {
    id: "promise-3",
    title: "Growing Old & Buying Bookstands",
    dateString: "Forever Goal",
    description: "To sit next to you in our home library, enjoying a warm cup of cardamom chai while arguing about who gets the last cookie.",
    isCompleted: false,
    category: "promise"
  }
];

/**
 * ============================================================================
 * 10TH ANNIVERSARY SCRAPBOOK CONFIGURATION (2016 – 2026)
 * ============================================================================
 * HOW TO ADD YOUR OWN LOCAL PHOTOS & MUSIC:
 * 1. Drop your photos inside:  /public/photos/
 *    Example: /public/photos/first-date.jpg
 * 2. Replace any `image` URL below with '/photos/your-filename.jpg'
 * 3. Drop an MP3 track in /public/audio/our-song.mp3 and set `backgroundMusicUrl`
 *    below (leave it as `null` to use the built-in gentle Web Audio music box).
 * ============================================================================
 */

const BASE_URL = import.meta.env.BASE_URL;

const withBase = (value) =>
  typeof value === 'string' && value.startsWith('/') ? `${BASE_URL}${value.slice(1)}` : value;

const normalizeAssets = (value) => {
  if (Array.isArray(value)) return value.map(normalizeAssets);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, normalizeAssets(item)]),
    );
  }
  return withBase(value);
};

const localPhoto = (n) => `/photos/moment-${String(n).padStart(2, '0')}.jpeg`;

const extraGalleryCaptions = [
  'Just us, Jana',
  'Everyday magic with Jana',
  'My favorite view, Jana',
  'Caught in the moment with Jana',
  'Little adventures with Jana',
  'Jana & me, always',
  'Golden days, Jana',
  'Forever begins here, Jana',
  'Side by side with Jana',
  'My happy place, Jana',
  'Moments like this, Jana',
  'Here is to us, Jana',
  'Still my favorite, Jana',
  'Made of memories, Jana',
  'Together, always, Jana',
  'The best kind of day, Jana',
  'Us being us, Jana',
  'One more forever, Jana',
];

const extraGalleryLocations = [
  'Somewhere Together',
  'Cozy Corner',
  'Weekend Wanderings',
  'Our Happy Place',
  'Everyday Wonder',
  'Making Memories',
  'A Little Slice of Us',
  'Just the Two of Us',
];

const extraGalleryNotes = [
  'Every ordinary day with you, Jana, turns into a memory worth keeping forever.',
  'Somehow you make even the quietest moments feel like the best part of my life, Jana.',
  'Ten years of laughter, and I still laugh hardest when it is with you, Jana.',
  'The camera never quite catches how happy you make me feel, Jana.',
  'If I could live this moment on repeat, Jana, I would choose it every single time.',
  'You are my favorite place to be, Jana, in every version of my life.',
];

const extraGalleryPhotos = Array.from({ length: 36 }, (_, i) => 41 + i).filter(
  (n) => n !== 67 && n !== 68
);

const extraGalleryMemories = extraGalleryPhotos.map((photoNumber, i) => ({
  id: `gal-${i + 8}`,
  era: ['The Beginning', 'Our Adventures', 'Little Everyday Moments'][i % 3],
  frameStyle: i % 2 === 0 ? 'kraft-flower' : 'parchment-tape',
  image: localPhoto(photoNumber),
  caption: `${extraGalleryCaptions[i % extraGalleryCaptions.length]} ♡`,
  date: `${['Spring', 'Summer', 'Autumn', 'Winter'][i % 4]} ${2017 + (i % 10)}`,
  location: extraGalleryLocations[i % extraGalleryLocations.length],
  rotation: ((i * 7) % 9) / 2 - 2,
  backNote: extraGalleryNotes[i % extraGalleryNotes.length],
}));

const data = {
  // Couple & Dates
  coupleNames: 'Jana & Me',
  partnerPetName: 'Jana',
  senderSignature: 'Yours, Always & Forever, Jana',
  relationshipStartDate: '2016-12-13T00:00:00',
  anniversaryDateLabel: 'December 13, 2026',
  anniversaryYearCount: 10,

  // Optional custom MP3 path (e.g., '/audio/our-song.mp3').
  // When null, a warm generative ambient music-box melody plays instead.
  backgroundMusicUrl: null,
  vinylTrackTitle: "Jana's 10-Year Melody",
  vinylTrackArtist: 'Side A • 2016–2026',

  // Opening Sealed Envelope & Playful Gate
  opening: {
    envelopeAddressee: 'For My Jana — 10 Years in the Making',
    postmarkLocation: 'DEC 13 2026',
    postmarkSubtext: '10 YEARS OF US',
    sealHint: 'Tap the wax seal to break it open, Jana',
    modalQuestion:
      'Before you open 10 years of us... quick question, Jana: Do you still choose me for the next 10?',
    confirmButtonText: 'Always & Forever, Jana ❤️',
    dodgeButtonText: 'Let me think...',
    dodgeToasts: [
      'Error 404: Option not available after 3,652 days with you, Jana!',
      'Nice try, Jana! That button expired sometime around Year 2 ❤️',
      'System alert, Jana: You already stole my heart in 2016 — no refunds!',
      'Still thinking, Jana? Look at the other button, it misses you ✨',
    ],
  },

  // Hero Spread (Framed Keepsake Poster inspired by Reference 6)
  hero: {
    topStudioLabel: 'A DECADE OF US • FOR MY JANA • 2016 – 2026',
    headline: '10th Anniversary',
    calendarMonthLabel: 'DECEMBER 2026',
    highlightDay: 13,
    dedicationParagraph:
      'Ten luminous years of choosing you, Jana, in quiet mornings, wild adventures, and every ordinary Tuesday in between. I am still completely, madly, and endlessly captivated by your kind heart, tender soul, and the warmth you bring to every single day.',
    // 12 Polaroids framing the Hero Keepsake Poster (matching Reference 6)
    // Swap these URLs with '/photos/hero-1.jpg' ... '/photos/hero-12.jpg'
    posterPolaroids: [
      {
        id: 'hero-1',
        image:
          '/photos/moment-01.jpeg',
        caption: 'Under one umbrella, Jana',
        date: 'Dec 2016',
        location: 'Monsoon Afternoon',
        rotation: -3,
        backNote:
          'Our first monsoon together, squeezed under one plaid umbrella, laughing so hard we forgot all about the rain.',
      },
      {
        id: 'hero-2',
        image:
          '/photos/moment-02.jpeg',
        caption: 'That smile of yours, Jana',
        date: 'Jul 2017',
        location: 'Sunlit Garden',
        rotation: 2,
        backNote:
          'You looked at me with that smile, the sun caught your face, and the whole afternoon turned golden.',
      },
      {
        id: 'hero-3',
        image:
          '/photos/moment-03.jpeg',
        caption: 'Temple day with you, Jana',
        date: 'Oct 2018',
        location: 'Old Temple Courtyard',
        rotation: -2,
        backNote:
          'You in that pink dress, me in my best shirt, both pretending we were not nervous in front of the camera.',
      },
      {
        id: 'hero-4',
        image:
          '/photos/moment-04.jpeg',
        caption: 'Cheek to cheek, Jana',
        date: 'May 2019',
        location: 'Botanical Gardens',
        rotation: 3,
        backNote:
          'You leaned in close, I forgot what I was going to say, and the camera caught the happiest version of me.',
      },
      {
        id: 'hero-5',
        image:
          '/photos/moment-05.jpeg',
        caption: 'Our little daydream, Jana',
        date: 'Sep 2020',
        location: 'Tree-lined Lane',
        rotation: -4,
        backNote:
          'A quiet road, your hand in mine, your blue dress catching the breeze, and nowhere else I would rather be.',
      },
      {
        id: 'hero-6',
        image:
          '/photos/moment-06.jpeg',
        caption: 'My safe harbor, Jana',
        date: 'Feb 2021',
        location: 'Stone Steps',
        rotation: 4,
        backNote:
          'You sat on those old stone steps in your blue dress, and somehow the whole world felt calm around us.',
      },
      {
        id: 'hero-7',
        image:
          '/photos/moment-07.jpeg',
        caption: 'Eyes only for you, Jana',
        date: 'Aug 2022',
        location: 'Under the Old Tree',
        rotation: -3,
        backNote:
          'You in green, that huge tree behind you, and me forgetting to breathe for a second when you looked my way.',
      },
      {
        id: 'hero-8',
        image:
          '/photos/moment-08.jpeg',
        caption: 'Dancing in the dark, Jana',
        date: 'Nov 2023',
        location: 'Midnight Vinyl',
        rotation: 2,
        backNote:
          'A dark room, a close selfie, and your laugh echoing in what became my favorite memory of that winter.',
      },
      {
        id: 'hero-9',
        image:
          '/photos/moment-09.jpeg',
        caption: 'Sunset promises, Jana',
        date: 'Apr 2024',
        location: 'Garden Bench',
        rotation: -2,
        backNote:
          'You in that green sari, the evening light softening around you, promising me a thousand more sunsets like this one.',
      },
      {
        id: 'hero-10',
        image:
          '/photos/moment-10.jpeg',
        caption: 'Sunday mornings, Jana',
        date: 'Jan 2025',
        location: 'Warm Afternoon',
        rotation: 3,
        backNote:
          'A phone call, a quiet garden, and you looking beautiful without even trying. My favorite kind of Sunday.',
      },
      {
        id: 'hero-11',
        image:
          '/photos/moment-11.jpeg',
        caption: 'Still getting butterflies, Jana',
        date: 'Sep 2025',
        location: 'By the Railing',
        rotation: -4,
        backNote:
          'You held the railing, I held my breath, and ten years later you still give me butterflies.',
      },
      {
        id: 'hero-12',
        image:
          '/photos/moment-12.jpeg',
        caption: 'Ten years & counting, Jana',
        date: 'Dec 2026',
        location: 'Where We Are Now',
        rotation: 3,
        backNote:
          'Standing side by side after all this time, still choosing each other, still home, still us, Jana.',
      },
    ],
  },

  // Signature Showcase Containers (Faithfully reproducing Refs 1, 2, 3, 4, 5, 7, 8, 9, 10)
  signatureFeatures: {
    // Reference 1: Deckle-Edge Cotton Card + Blue Plumeria
    deckleFeatured: {
      image:
        '/photos/moment-13.jpeg',
      caption: 'Fvrt One 🤍🖤',
      backStory:
        'Even under the widest open sky, my eyes always find you first, Jana. Every frame with you feels like my favorite photograph.',
      date: 'Summer 2024',
      location: 'Under Open Skies',
    },
    // Reference 2: Dark Moss Botanical Frame + Gold Hibiscus
    botanicalFeatured: {
      scriptTitle: 'Jana & Me',
      subScriptTitle: 'Always Home',
      image:
        '/photos/moment-14.jpeg',
      quote:
        'Found peace in your presence, Jana. Like home I never knew I needed. Every glance tells a story, and I am loving every chapter.',
      date: 'Autumn 2025',
      location: 'Quiet Moments',
    },
    // Reference 3: Vintage Paris Postmark + Audio Memory Kraft Card
    parisAudioCard: {
      image:
        '/photos/moment-15.jpeg',
      caption: 'Ticket To Anywhere With You, Jana',
      songTitle: 'La Vie En Rose (Our Song)',
      durationLabel: '3:11',
      backStory:
        'I still remember humming this softly, Jana, while watching the city lights blur past the train window. Anywhere with you is my favorite destination.',
      date: 'Oct 2022',
      location: 'Ticket To Anywhere',
    },
    // Reference 5: Happy Anniversary Red Ribbon + Film Strip + Retro Digicam
    anniversaryFilmCard: {
      bannerTitle: 'HAPPY ANNIVERSARY',
      mainImage:
        '/photos/moment-16.jpeg',
      filmFrames: [
        '/photos/moment-17.jpeg',
        '/photos/moment-18.jpeg',
        '/photos/moment-19.jpeg',
      ],
      caption: '10 Years Captured Frame by Frame, Jana',
      date: 'Dec 13, 2026',
      location: 'Our Keepsake Roll',
      backNote:
        'Ten years of us, frame by frame, Jana. Every single frame on this roll is still my favorite picture of home.',
    },
    // Reference 8: HAPPY Anniversary TO US Deckle Sheet
    happyUsSheet: {
      image:
        '/photos/moment-20.jpeg',
      stickyNote: 'every moment with you, Jana, is my favorite part of our story ♡',
      bottomQuote: 'thank you, Jana, for being my today and all of my tomorrows',
      date: 'Dec 13, 2026',
      location: 'Ten Years Strong',
    },
  },

  // Interactive Polaroid Gallery ("Collect Beautiful Moments")
  galleryEras: [
    'All 10 Years',
    'The Beginning',
    'Our Adventures',
    'Little Everyday Moments',
  ],
  galleryMemories: [
    {
      id: 'gal-1',
      era: 'The Beginning',
      frameStyle: 'parchment-tape', // Ref 10 style
      image:
        '/photos/moment-21.jpeg',
      caption: 'Our story, Jana ♡',
      date: 'December 13, 2016',
      location: 'Where Everything Started',
      rotation: -2.5,
      backNote:
        'I remember, Jana, how nervous my hands were and how effortlessly your smile dissolved every bit of doubt. That night changed the trajectory of my entire life.',
    },
    {
      id: 'gal-2',
      era: 'Our Adventures',
      frameStyle: 'kraft-flower', // Ref 7 style
      image:
        '/photos/moment-22.jpeg',
      caption: 'Collect beautiful moments, Jana ♡',
      date: 'June 18, 2018',
      location: 'Road Trip Up North',
      rotation: 2,
      backNote:
        'Two coffees, a wrong turn on the coastal highway, and the best three hours of laughter we ever had. Even getting lost with you, Jana, feels like arriving.',
    },
    {
      id: 'gal-3',
      era: 'Little Everyday Moments',
      frameStyle: 'parchment-tape', // Ref 10 style
      image:
        '/photos/moment-23.jpeg',
      caption: 'Together ♡',
      date: 'November 4, 2019',
      location: 'Sunday Pancakes',
      rotation: -3,
      backNote:
        'Burned the first pancake, nailed the second, and danced in fuzzy socks while the kettle whistled. Ordinary mornings with you, Jana, are pure magic.',
    },
    {
      id: 'gal-4',
      era: 'Our Adventures',
      frameStyle: 'kraft-flower', // Ref 7 style
      image:
        '/photos/moment-24.jpeg',
      caption: 'Be you. Do you. For you. ♡',
      date: 'August 22, 2021',
      location: 'Misty Mountain Cabin',
      rotation: 3.5,
      backNote:
        'Watching the fog roll across the pine trees from the porch, wrapped in the same oversized sweater. I realized right then that home is a person, and that person is you, Jana.',
    },
    {
      id: 'gal-5',
      era: 'Little Everyday Moments',
      frameStyle: 'parchment-tape', // Ref 10 style
      image:
        '/photos/moment-25.jpeg',
      caption: 'Always & Forever, Jana ♡',
      date: 'February 14, 2023',
      location: 'Living Room Fort',
      rotation: -1.8,
      backNote:
        'Fairy lights strung over dining chairs, takeout boxes, and our favorite playlist on repeat. Still the finest five-star restaurant in the world to me, Jana.',
    },
    {
      id: 'gal-6',
      era: 'The Beginning',
      frameStyle: 'kraft-flower', // Ref 7 style
      image:
        '/photos/moment-68.jpeg',
      caption: 'Today is your day, Jana ♡',
      date: 'October 9, 2024',
      location: 'Golden Hour Fields',
      rotation: 2.5,
      backNote:
        'The sun dipped behind the ridge and lit up your hair like spun gold. Eight years in, Jana, and my heart still skips a beat every single time you look at me.',
    },
    {
      id: 'gal-7',
      era: 'Little Everyday Moments',
      frameStyle: 'parchment-tape', // Ref 10 style
      image:
        '/photos/moment-27.jpeg',
      caption: 'Us, always, Jana ♡',
      date: 'December 13, 2025',
      location: 'Our Little Home',
      rotation: -2.2,
      backNote:
        'Ten years later and it is still the small things — your laugh across the kitchen, your hand finding mine without looking. Here is to a thousand more ordinary, extraordinary days with you, Jana.',
    },
    ...extraGalleryMemories.slice(0, 3),
  ],

  // "10 Years, 10 Chapters" Interactive Timeline
  timelineChapters: [
    {
      year: 1,
      calendarYear: '2016 – 2017',
      title: 'The First Spark',
      date: 'December 13, 2016',
      summary:
        'Late-night conversations with you, Jana, that stretched past sunrise, nervous smiles, and realizing we never wanted to say goodnight.',
      image:
        '/photos/moment-28.jpeg',
      secretNote:
        'Secret Confession: After our very first date, Jana, I wrote your name in the margin of my notebook and smiled at it for a week.',
    },
    {
      year: 2,
      calendarYear: '2017 – 2018',
      title: 'Learning Each Other’s Rhythm',
      date: 'Autumn 2017',
      summary:
        'Discovering, Jana, how you take your coffee, the songs you hum when focused, and how easily our silences felt comfortable.',
      image:
        '/photos/moment-29.jpeg',
      secretNote:
        'Secret Confession: I still keep the movie ticket stub from that rainy Friday tucked inside my wallet, Jana.',
    },
    {
      year: 3,
      calendarYear: '2018 – 2019',
      title: 'First Big Adventure',
      date: 'Summer 2018',
      summary:
        'Packed bags, windows rolled down, singing off-key to old road-trip anthems with you, Jana, and watching stars far away from city lights.',
      image:
        '/photos/moment-30.jpeg',
      secretNote:
        'Secret Confession: Seeing you asleep in the passenger seat while the sunrise hit your face, Jana, is still one of my core memories.',
    },
    {
      year: 4,
      calendarYear: '2019 – 2020',
      title: 'Weathering Storms Together',
      date: 'Spring 2020',
      summary:
        'When the whole world slowed down, Jana, you became my anchor, my calm, and the brightest light inside four walls.',
      image:
        '/photos/moment-31.jpeg',
      secretNote:
        'Secret Confession: Those quiet evenings cooking together taught me, Jana, that we could survive anything as long as we had each other.',
    },
    {
      year: 5,
      calendarYear: '2020 – 2021',
      title: 'Half a Decade of Us',
      date: 'December 13, 2021',
      summary:
        'Five years with you, Jana, celebrated with handwritten vows on café napkins and a promise that our best chapters were still unwritten.',
      image:
        '/photos/moment-32.jpeg',
      secretNote:
        'Secret Confession: I knew at Year 5, Jana, that "forever" wasn’t long enough with you.',
    },
    {
      year: 6,
      calendarYear: '2021 – 2022',
      title: 'Building Our Little Sanctuary',
      date: 'July 2022',
      summary:
        'Mismatched mugs, tangled fairy lights, shelves full of shared books, and turning empty rooms into our warmest memories with you, Jana.',
      image:
        '/photos/moment-33.jpeg',
      secretNote:
        'Secret Confession: Even an empty floor felt like a palace, Jana, the first night we ate pizza surrounded by moving boxes.',
    },
    {
      year: 7,
      calendarYear: '2022 – 2023',
      title: 'Chasing Sunsets & Dreams',
      date: 'Spring 2023',
      summary:
        'Cheering the loudest for each other’s milestones, Jana, wiping away tired tears, and celebrating every small victory.',
      image:
        '/photos/moment-34.jpeg',
      secretNote:
        'Secret Confession: Watching you shine, Jana, when you achieve something you worked hard for makes me prouder than anything of my own.',
    },
    {
      year: 8,
      calendarYear: '2023 – 2024',
      title: 'Kitchen Slow Dances',
      date: 'Winter 2023',
      summary:
        'Finding romance, Jana, not just on grand anniversaries, but in grocery aisles, forehead kisses, and shared midnight snacks.',
      image:
        '/photos/moment-35.jpeg',
      secretNote:
        'Secret Confession: You still give me butterflies, Jana, when you laugh with your whole heart.',
    },
    {
      year: 9,
      calendarYear: '2024 – 2025',
      title: 'Deeper Roots, Higher Skies',
      date: 'Autumn 2025',
      summary:
        'Nine years of knowing each other’s flaws, dreams, and quiet prayers—and choosing each other, Jana, more tenderly than ever.',
      image:
        '/photos/moment-36.jpeg',
      secretNote:
        'Secret Confession: Every year, Jana, I fall in love with a new version of you—wiser, kinder, and somehow even more radiant.',
    },
    {
      year: 10,
      calendarYear: '2025 – 2026',
      title: 'A Decade of Forever',
      date: 'December 13, 2026',
      summary:
        '3,652 days of love, grace, inside jokes, and unshakeable partnership with you, Jana. Here is to the next ten—and every lifetime after.',
      image:
        '/photos/moment-37.jpeg',
      secretNote:
        'Secret Confession: If I had to live every single day of the last 10 years over again, Jana, I would find you even sooner.',
    },
  ],

  // Midnight Ink Section (Refs 4 & 9): Interactive "Reasons I Love You" Deck + Moody Polaroids
  midnightSection: {
    headingTop: 'Collect',
    headingScript: 'beautiful',
    headingBottom: 'moments.',
    tapeQuote: 'memories over everything, Jana',
    centerQuoteTop: 'Every picture with you, Jana, has a story',
    centerQuoteScript: 'to tell.',
    spiralNoteTitle: 'memories',
    spiralNoteBody: 'keep the good moments close, Jana.',
    bottomWhisper: 'good days made of this, Jana ♡.',
    // 3 Midnight Polaroids (matching Reference 9 layout)
    midnightPolaroids: [
      {
        id: 'mid-1',
        image:
          '/photos/moment-38.jpeg',
        caption: 'play your own kind of story, Jana. ♡',
        date: 'Midnight Walk • 2022',
        location: 'Under City Lights',
        tapeType: 'kraft',
        hasButterfly: true,
        backNote:
          'You make even the darkest midnight feel like a warm summer afternoon, Jana.',
      },
      {
        id: 'mid-2',
        image:
          '/photos/moment-39.jpeg',
        caption: 'lost in thoughts, found in us, Jana. ☆',
        date: 'Stargazing • 2024',
        location: 'Rooftop Blanket',
        hasThumbtack: true,
        hasPaperHeart: true,
        backNote:
          'Counting constellations with you, Jana, while your head rested on my shoulder—my favorite kind of quiet.',
      },
      {
        id: 'mid-3',
        image:
          '/photos/moment-40.jpeg',
        caption: 'good things take time, Jana ♡',
        date: 'Dec 2025',
        location: 'Winter Lights',
        tapeType: 'dark-grid',
        backNote:
          'Ten years proved, Jana, that the finest love story is written slowly, tenderly, one day at a time.',
      },
    ],
    // Interactive Deck: "10 Things I Adore About You"
    reasonsDeckTitle: '10 things I adore about you, Jana',
    reasons: [
      {
        number: '01',
        title: 'Your Radiant Laugh',
        note: 'The way your whole face lights up, Jana—and how it instantly melts away my hardest days.',
      },
      {
        number: '02',
        title: 'The Way You Care',
        note: 'You remember, Jana, the smallest details people mention once and turn them into gentle surprises.',
      },
      {
        number: '03',
        title: 'Your Quiet Courage',
        note: 'Even when storms roll in, Jana, you stand tall with grace and remind me we are a team.',
      },
      {
        number: '04',
        title: 'Your Hand in Mine',
        note: 'After ten whole years, Jana, the moment our fingers lace together I still get butterflies.',
      },
      {
        number: '05',
        title: 'Our Inside Jokes',
        note: 'One glance across a crowded room, Jana, and we both know the exact punchline without a word.',
      },
      {
        number: '06',
        title: 'Your Morning Voice',
        note: 'Half-asleep, warm, and soft, Jana—my favorite sound to wake up to in the entire universe.',
      },
      {
        number: '07',
        title: 'How You Dream Big',
        note: 'Watching your eyes spark, Jana, when you talk about what excites you makes me fall for you all over again.',
      },
      {
        number: '08',
        title: 'Your Endless Patience',
        note: 'Thank you, Jana, for loving me gently on my clumsy days and celebrating me wildly on my best ones.',
      },
      {
        number: '09',
        title: 'Your Spontaneous Joy',
        note: 'Turning random errands into road trips, Jana, and rainy nights into living-room dance floors.',
      },
      {
        number: '10',
        title: 'Simply Being You',
        note: 'You do not have to try to be extraordinary, Jana—just being beside you makes life a work of art.',
      },
    ],
  },

  // Final Love Letter (Reference 11: Deckle-edge cotton sheet + kraft corner note)
  loveLetter: {
    salutation: 'My Dearest Jana,',
    paragraphs: [
      'Ten years ago today, on December 13, 2016, we stepped into a story neither of us could have imagined would become so wonderfully, deeply ours, Jana.',
      'Across 3,652 sunrises, countless cups of coffee, shared playlists, late-night talks, quiet tears, and unstoppable laughter, you have been my truest companion, Jana, and my sweetest home.',
      'People talk about butterflies as something that only happens at the beginning—but ten years later, Jana, watching you smile across the room still sends a flutter straight to my chest.',
      'Thank you, Jana, for choosing me in every season, for growing beside me with such patience and grace, and for turning ordinary days into keepsakes I will treasure forever.',
      'Today is only the end of our first chapter, Jana. I cannot wait to write Year 11, Year 20, and a lifetime of small, golden moments with you.',
    ],
    closing: 'Forever & Always Yours,',
    signature: 'With All My Love, Jana ❤️',
    kraftCornerNote: 'there is beauty in small things, Jana. ♡',
    finaleButtonText: 'Make a Wish for Year 11, Jana ✨',
  },

  // Surprise Gift / Date-Night Voucher Pop-Up Modal
  surpriseVoucher: {
    headerLabel: 'OFFICIAL KEEPSAKE VOUCHER • NO. 101226',
    title: "Jana's 10th Anniversary Surprise",
    redeemableFor:
      'Redeemable for Jana: Our 10th Anniversary Candlelight Dinner & Surprise Weekend Getaway',
    details:
      'Pack something cozy, Jana, bring your brightest smile, and leave the itinerary to me. Valid immediately—and forever.',
    dateIssued: 'Issued: December 13, 2026',
    wishPrompt: 'Close your eyes, Jana, blow out the candle, and make a wish for our 11th year...',
    wishConfirmedMessage:
      'Wish sealed in starlight, Jana ✨ Your anniversary surprise voucher is officially unlocked!',
  },
};

export const anniversaryData = normalizeAssets(data);

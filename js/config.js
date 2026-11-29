/* ==========================================================================
   Mansi'S MIDNIGHT UNIVERSE — PERSONALISATION FILE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to personalise the website.
   Change any text inside the quotes. Keep the commas and brackets as they are.

   PHOTOS:  put your pictures in  assets/images/gallery/
            then change the "src" values below (e.g. "assets/images/gallery/goa-trip.jpg")
   MUSIC:   put a song in  assets/music/  and change music.src below.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---------- Who is this for ---------- */
  name: "Mansi",
  fromName: "Your favourite headache",          // shown in the letter & footer
  nicknames: ["Lady Gaga", "Billi o ki Mata", "BilliGami Devi"],

  /* ---------- Section 1 · Opening ---------- */
  opening: {
    text: "A year ago, you were just a stranger. Today, you're one of my favourite people.",
    button: "Open Your Little Surprise ♡",
  },

  /* ---------- Section 2 · Landing ---------- */
  landing: {
    eyebrow: "Tonight the stars are celebrating",
    headline: "Happy Birthday,",
    subline: "To my closest friend cum bestie cum unofficial sister 🥰",
    greeting:
      "Another trip around the sun for the girl who turns ordinary campus walks into cat-spotting expeditions and ordinary days into stories worth keeping.",
    button: "Explore Our Memories",
  },

  /* ---------- Section 2½ · Then & Now ---------- */
  thenNow: {
    chapter: "Prologue · The Girl Behind the Madness",
    titleStart: "Meet",
    titleHighlight: "Mansi ♡",
    lead: "From a little angel to our campus Lady Gaga...",
    then: {
      src: "assets/images/gallery/mansi-baby.jpeg",
      label: "Then · The Little Mansi",
      caption: "Already planning the chaos",
      alt: "Mansi as a baby",
      position: "50% 35%",
    },
    now: {
      src: "assets/images/gallery/mansi-now.jpeg",
      label: "Now · Her Highness",
      caption: "Same spark, bigger crown",
      alt: "Mansi today",
      position: "50% 25%",
    },
    quote: "Some things change, but that little spark stays forever.",
    tapMessages: [
      "Same smile, more chaos 😄",
      "Cuteness level: unchanged since birth ✨",
      "Even then, the cats knew. 🐈",
      "Lady Gaga energy detected at age 1 👑",
    ],
  },
  /* ---------- Section 3 · Photo gallery ----------
     src     → path to your photo (jpg / png / webp / svg all work)
     caption → the short title under the polaroid
     story   → the longer memory shown when the photo is opened
     date    → any text, e.g. "Diwali 2025" (or leave "")
     Add or remove entries freely — the gallery adjusts automatically.     */
   photos: [
    { src: "assets/images/gallery/memory-1.jpeg", caption: "Where it all began", date: "Chapter one",
      story: "The day a stranger became a friend, and the friend started becoming family." },
    { src: "assets/images/gallery/memory-2.jpeg", caption: "Campus wanderings", date: "Somewhere on campus",
      story: "Endless walks, endless talks, and at least one emergency stop because a cat appeared." },
    { src: "assets/images/gallery/memory-3.jpeg", caption: "Festival lights", date: "Festival season",
      story: "This is the time when you make me feel how important am I to you ,Navratri mai sblog thee but tuu hamesha mere liye wait kiya mujhe call kiya make me feel so emotional yaar ,you made sure I was never celebrating alone 🥺" },
    { src: "assets/images/gallery/memory-4.jpeg", caption: "Laughing for no reason", date: "Any random day",
      story: "Nobody remembers what was funny. Everybody remembers how hard we laughed." },
    { src: "assets/images/gallery/memory-5.jpeg", caption: "Chai & chaos", date: "Late evening",
      story: "Deep conversations, terrible jokes and one cup of chai too many." },
    { src: "assets/images/gallery/memory-6.jpeg", caption: "The cat sighting", date: "Field report",
      story: "Exhibit A of BilliGami Devi abandoning all conversation the moment a billi walked past." },
    { src: "assets/images/gallery/memory-7.jpeg", caption: "Through the tough days", date: "When it mattered",
      story: "The days that were hard, and the person who made them bearable." },
    { src: "assets/images/gallery/memory-8.jpeg", caption: "Many more to come", date: "To be continued",
      story: "To all the memories we haven't made yet." },
  ],
  /* ---------- Section 4 · The many personalities ---------- */
  personalities: [
    {
      id: "bestie", title: "Bestie Mode",
      activation: "Bestie Mode activated. Unlimited listening unlocked.",
      tagline: "Always there when I need someone.",
      description:
        "Activated automatically by bad days, long rants and 'I need to tell you something' texts. Listens patiently, judges silently, supports loudly.",
      stats: [["Loyalty", 100], ["Patience", 92], ["Gossip recall", 97]],
    },
    {
      id: "sister", title: "Sister Mode",
      activation: "Sister Mode activated. Prepare to be irritated (lovingly).",
      tagline: "Annoying each other is our love language.",
      description:
        "Can start an argument over absolutely nothing and end it by sharing snacks. Will roast you in public and defend you in private.",
      stats: [["Irritation skills", 99], ["Arguments won", 51], ["Secret caring", 100]],
    },
    {
      id: "gaga", title: "Lady Gaga Mode",
      activation: "Lady Gaga Mode activated. Normal behaviour has left the chat.",
      tagline: "Because ordinary behaviour is simply not her thing.",
      description:
        "Dramatic entrances, unexpected expressions, main-character energy at all times. Normal is a setting she has never once turned on.",
      stats: [["Drama", 98], ["Unpredictability", 100], ["Stage presence", 95]],
    },
    {
      id: "billi", title: "BilliGami Devi Mode",
      activation: "BilliGami Devi Mode activated. All campus cats, report immediately.",
      tagline: "The supreme protector of every campus cat.",
      description:
        "Triggered by any 'meow' within a 2-kilometre radius. Will stop mid-sentence, mid-walk or mid-exam to greet a cat. The cats have accepted her as their queen.",
      stats: [["Cat radar", 100], ["Billi devotion", 100], ["Focus near cats", 3]],
    },
  ],

  /* ---------- Section 5 · Royal Cat Kingdom ---------- */
  catKingdom: {
    title: "Welcome to the Kingdom of BilliGami Devi",
    decree: "Campus ki har billi ki ek hi rakshak hai... Her Highness BilliGami Devi!",
    button: "Summon the Cats 🐈",
    announcements: [
      "By royal order, every campus cat shall receive one (1) extra head pat today.",
      "Hear ye! Interrupting Her Highness during a cat sighting is now a punishable offence.",
      "The Royal Treasury confirms: 87% of her phone gallery is cats. The remaining 13% is also cats.",
      "All billis are hereby informed that their queen has a birthday. Attendance is compulsory.",
      "The Ministry of Meows reports record-breaking levels of happiness whenever she walks by.",
      "Royal reminder: a cat ignoring her is not rejection. It is 'royal mystery'.",
    ],
    summonMessages: [
      "The cats have answered the call of their queen!",
      "Meow-jesty, your loyal subjects have arrived!",
      "Every billi on campus has reported for birthday duty!",
      "Royal parade complete. The kingdom is pleased. 👑",
    ],
  },

  /* ---------- Section 6 · Our little chaos ----------
     Edit these to your real inside jokes. "image" is optional — delete the
     line (or set it to "") if you don't want a photo on that card.          */
  chaos: {
    items: [
      { tag: "Case #001", title: "The Great Argument", caption: "Started over who said what. Ended with neither of us remembering. Both of us still think we won." },
      { tag: "Case #002", title: "Mutual Irritation Society", caption: "Founding members: us. Monthly meetings: daily. Membership fee: your sanity." },
      { tag: "Case #003", title: "Random Nonsense Hour", caption: "Conversations that made zero sense to anyone else and complete sense to us." },
      { tag: "Case #004", title: "Unexpected Laughter", caption: "That moment we tried to stay serious and failed spectacularly. In public. Again." },
      { tag: "Case #005", title: "The 'I'm Not Talking To You' Incident", caption: "Lasted approximately 11 minutes. A personal record." },
      { tag: "Case #006", title: "Unforgettable Moments", caption: "Too many to list, too good to forget. Edit this card with your favourite one." },
    ],
    randomNonsense: [
      "\"I'm not angry.\" — Mansi, visibly angry",
      "\"Wait, wait, wait... BILLI!\" — every conversation, ever",
      "\"You're so annoying.\" — translation: I love you",
      "\"Okay last photo.\" — 47 photos ago",
      "\"Let's just sit for 5 minutes.\" — 3 hours later",
      "\"I'll be there in 2 minutes.\" — Lady Gaga time zone",
      "\"Main tujhse baat nahi kar rahi.\" — says while continuing to talk",
    ],
  },

  /* ---------- Section 7 · Always there ---------- */
  alwaysThere: {
    headline: "Some people don't need years to become family.",
    message:
      "Maybe our friendship is just a year old, but the bond we've built feels much older. Thank you for showing up, for caring, for tolerating my nonsense, and for making ordinary days special.",
    moments: [
      { title: "On the difficult days", text: "When things felt heavy, you didn't need to be asked. You just showed up — and somehow that was enough." },
      { title: "Through every festival", text: "You made sure no celebration ever felt lonely. Far from home, you made it feel like home." },
      { title: "In the happy moments", text: "Every good news felt twice as good because you were the first person I wanted to tell." },
      { title: "On the random everyday", text: "Ordinary walks, ordinary chai, ordinary days — made extraordinary just by having you around." },
    ],
  },
   /* ---------- Slow-motion video ---------- */
  video: {
    src: "assets/images/gallery/mansi-slowmo.mp4",
    eyebrow: "A moment, slowed down",
    caption: "Some moments deserve to last a little longer ♡",
  },
  /* ---------- Section 8 · The letter ----------
     Each item in "paragraphs" becomes a new paragraph.                      */
  letter: {
    greeting: "Dear Mansi,",
    paragraphs: [
      "Who knew that someone entering my life just a year ago would become such an important part of it?",
      "Sometimes you're my best friend, sometimes my sister, sometimes the biggest headache, and sometimes the person who makes everything feel a little easier.",
      "Thank you for staying beside me through the happy days, the difficult moments, the festivals, and all the random madness.",
      "Never stop being the crazy, caring, cat-loving person you are.",
      "And yes, please continue your important national duty of protecting every billi on your surroundings.",
      "Just keep in mind always if there is any problem in your life in your future and you feel helpless , teri iss bhai ko yaad krna , I will be there for you 🤗  ", 
      "Happy Birthday, BilliGami Devi!",
    ],
    signoff: "With lots of love,",
    signature: "Your friend / Brother Kunal ❤️",
  },

  /* ---------- Section 9 · Finale ---------- */
  finale: {
    candles: 5,
    wishPrompt: "Close your eyes, make a wish, and blow out the candles (tap each flame).",
    title: "Happy Birthday, Mansi! ❤️",
    message: "One year of friendship, countless memories, unlimited madness.",
    toast: "Here's to many more chapters together!",
    closing: "Made with love, just for you.",
  },

  /* ---------- Music ----------
     Replace with your own file, e.g. "assets/music/our-song.mp3".
     Music only starts when the play button is pressed.                      */
  music: {
    src: "assets/music/birthday-music-box.mp3",
    title: "Happy Birthday · music box",
    volume: 0.6,
  },
};

import { BirthdayConfig } from "@/types/birthday";

export const birthdayConfig: BirthdayConfig = {
  // ============================================
  // PERSONAL INFORMATION
  // ============================================
  recipientName: "Alex Morgan",
  recipientNickname: "Lex",
  senderName: "Jordan",
  birthdayDate: "2026-09-15", // Format: YYYY-MM-DD
  
  // ============================================
  // HERO SECTION
  // ============================================
  heroMessage: "Welcome to Your Universe",
  heroSubtitle: "A constellation of moments celebrating you",
  
  // ============================================
  // THEME COLORS
  // ============================================
  theme: {
    primaryColor: "#8B5CF6", // Deep violet
    accentColor: "#F59E0B", // Champagne gold
  },
  
  // ============================================
  // MUSIC SETTINGS
  // ============================================
  music: {
    enabled: true,
    audioPath: "/audio/birthday-song.mp3", // Place your audio file in public/audio/
    title: "Birthday Melody",
    artist: "Your Favorite Song",
  },
  
  // ============================================
  // NAVIGATION
  // ============================================
  navigation: [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/story" },
    { label: "Memories", href: "/memories" },
    { label: "Wishes", href: "/wishes" },
    { label: "Birthday Quest", href: "/quest" },
    { label: "Surprise", href: "/surprise" },
  ],
  
  // ============================================
  // REASONS THIS UNIVERSE IS BETTER WITH YOU
  // ============================================
  reasons: [
    { id: 1, text: "Your laugh lights up every room you enter" },
    { id: 2, text: "You turn ordinary moments into unforgettable memories" },
    { id: 3, text: "Your kindness creates ripples that touch everyone around you" },
    { id: 4, text: "You see the beauty in things others overlook" },
    { id: 5, text: "Your courage inspires others to be brave too" },
    { id: 6, text: "You make the world a little more magical every day" },
    { id: 7, text: "Your creativity knows no bounds" },
    { id: 8, text: "You have an incredible way of making people feel seen" },
    { id: 9, text: "Your dreams remind us all to reach for the stars" },
    { id: 10, text: "You are authentically, beautifully you" },
  ],
  
  // ============================================
  // OUR STORY - TIMELINE EVENTS
  // ============================================
  timeline: [
    {
      id: 1,
      date: "2018-06-12",
      period: "Summer 2018",
      title: "The First Hello",
      story: "I still remember that afternoon at the coffee shop. You were reading a book I loved, and I couldn't help but start a conversation. Little did I know that simple hello would lead to years of incredible friendship.",
      mood: "Curious",
      decorativeIcon: "☕",
    },
    {
      id: 2,
      date: "2019-03-20",
      period: "Spring 2019",
      title: "The Road Trip Adventure",
      story: "Five hours in a car, one flat tire, three wrong turns, and endless laughter. We got lost but found so many stories along the way. That trip taught me that the best adventures are the unplanned ones.",
      mood: "Adventurous",
      decorativeIcon: "🚗",
    },
    {
      id: 3,
      date: "2020-11-08",
      period: "Late 2020",
      title: "Through the Tough Times",
      story: "When everything felt heavy, you were there. Late-night calls, comfort food, and your unwavering belief that things would get better. You showed me what true friendship means.",
      mood: "Grateful",
      decorativeIcon: "💫",
    },
    {
      id: 4,
      date: "2021-07-15",
      period: "Summer 2021",
      title: "The Birthday Surprise",
      story: "You planned the most incredible scavenger hunt for my birthday. Each clue was a memory we shared, each stop a place that meant something to us. It was the most thoughtful gift I've ever received.",
      mood: "Joyful",
      decorativeIcon: "🎁",
    },
    {
      id: 5,
      date: "2023-04-22",
      period: "Spring 2023",
      title: "Chasing Dreams Together",
      story: "We promised we'd support each other's wildest dreams. Watching you pursue yours with such passion and determination has been one of the greatest privileges of my life.",
      mood: "Inspired",
      decorativeIcon: "✨",
    },
    {
      id: 6,
      date: "2026-01-01",
      period: "This Year",
      title: "New Beginnings",
      story: "Here we are, still creating memories, still laughing until our sides hurt, still believing in magic. I can't wait to see what adventures this new chapter brings.",
      mood: "Hopeful",
      decorativeIcon: "🌟",
    },
  ],
  
  // ============================================
  // MEMORIES - PHOTO GALLERY
  // ============================================
  memories: [
    {
      id: 1,
      image: "/images/memories/memory-1.jpg",
      caption: "That spontaneous beach sunset",
      date: "2022-08-14",
      category: "Adventures",
      isFavorite: true,
    },
    {
      id: 2,
      image: "/images/memories/memory-2.jpg",
      caption: "Coffee shop philosophers",
      date: "2021-05-20",
      category: "Random Days",
      isFavorite: false,
    },
    {
      id: 3,
      image: "/images/memories/memory-3.jpg",
      caption: "The camping trip where we forgot the tent",
      date: "2020-07-10",
      category: "Funniest Moments",
      isFavorite: true,
    },
    {
      id: 4,
      image: "/images/memories/memory-4.jpg",
      caption: "Your graduation day",
      date: "2019-06-15",
      category: "Celebrations",
      isFavorite: true,
    },
    {
      id: 5,
      image: "/images/memories/memory-5.jpg",
      caption: "Baking fails and flour fights",
      date: "2023-12-20",
      category: "Funniest Moments",
      isFavorite: false,
    },
    {
      id: 6,
      image: "/images/memories/memory-6.jpg",
      caption: "Mountain top victory",
      date: "2022-09-03",
      category: "Adventures",
      isFavorite: true,
    },
    {
      id: 7,
      image: "/images/memories/memory-7.jpg",
      caption: "New Year's countdown",
      date: "2024-12-31",
      category: "Celebrations",
      isFavorite: false,
    },
    {
      id: 8,
      image: "/images/memories/memory-8.jpg",
      caption: "Art museum afternoon",
      date: "2021-10-12",
      category: "Random Days",
      isFavorite: false,
    },
    {
      id: 9,
      image: "/images/memories/memory-9.jpg",
      caption: "Concert night magic",
      date: "2023-05-18",
      category: "Favorites",
      isFavorite: true,
    },
    {
      id: 10,
      image: "/images/memories/memory-10.jpg",
      caption: "Rainy day board games",
      date: "2022-11-27",
      category: "Random Days",
      isFavorite: false,
    },
    {
      id: 11,
      image: "/images/memories/memory-11.jpg",
      caption: "Halloween costume champions",
      date: "2021-10-31",
      category: "Funniest Moments",
      isFavorite: true,
    },
    {
      id: 12,
      image: "/images/memories/memory-12.jpg",
      caption: "First snowfall dance",
      date: "2023-12-15",
      category: "Favorites",
      isFavorite: true,
    },
  ],
  
  memoryCategories: [
    "All",
    "Adventures",
    "Funniest Moments",
    "Celebrations",
    "Random Days",
    "Favorites",
  ],
  
  // ============================================
  // WISHES - MAIN LETTER
  // ============================================
  mainLetter: {
    title: "A Letter For Your Birthday",
    content: `Dear Alex,

I've been trying to find the perfect words to capture what your friendship means to me, but I'm realizing that some things are too big for words alone. So instead, I created this little universe—a collection of memories, moments, and reasons why the world is infinitely better with you in it.

You've taught me so much about being brave, about finding joy in small things, about showing up for the people you love even when it's hard. You've been there for my highest highs and my lowest lows, and somehow you always know exactly what I need—whether that's a pep talk, a terrible joke, or just comfortable silence.

Watching you grow, chase your dreams, and become more yourself with each passing year has been one of the greatest gifts of my life. You inspire me to be braver, kinder, and more authentic.

As you step into this new year of your life, I hope you know how loved you are. I hope you chase every dream that sets your soul on fire. I hope you laugh until your cheeks hurt and dance like nobody's watching. I hope you remember that on the hard days, you're never alone.

Thank you for being you—for your kindness, your creativity, your terrible puns, your midnight texts, your unwavering support, and your beautiful heart.

Here's to another year of adventures, inside jokes, and making memories that we'll laugh about when we're old.

Happy Birthday, Lex. This universe is so much brighter with you in it.

With all my love and admiration,`,
    signature: "Jordan",
    date: "September 15, 2026",
  },
  
  // ============================================
  // WISHES - ADDITIONAL MESSAGES
  // ============================================
  wishes: [
    {
      id: 1,
      senderName: "Sam",
      relationship: "Best Friend",
      message: "Happy Birthday to the person who makes every ordinary day extraordinary! Your energy is contagious and your heart is pure gold. Can't wait for more adventures together!",
      favoriteMemory: "That time we got lost in the city and discovered the best pizza place ever",
    },
    {
      id: 2,
      senderName: "Riley",
      relationship: "Colleague",
      message: "Wishing you a birthday as amazing as you are! Working with you has been such a joy. Your creativity and positive attitude inspire everyone around you.",
      favoriteMemory: "The team project where your idea saved the day",
    },
    {
      id: 3,
      senderName: "Casey",
      relationship: "Childhood Friend",
      message: "From playground adventures to adulting together—you've been a constant source of laughter and support. Happy Birthday to someone who never outgrew their sense of wonder!",
      favoriteMemory: "Building blanket forts and telling ghost stories",
    },
    {
      id: 4,
      senderName: "Morgan",
      relationship: "Sibling",
      message: "Happy Birthday to my favorite person! Thanks for always having my back, sharing your snacks, and being the coolest sibling anyone could ask for. Love you to the moon and back!",
    },
    {
      id: 5,
      senderName: "Taylor",
      relationship: "Friend",
      message: "Another year of being absolutely incredible! Your kindness, humor, and authenticity make you one of a kind. Here's to celebrating YOU today!",
      favoriteMemory: "Late night talks under the stars",
    },
  ],
  
  // ============================================
  // BIRTHDAY QUEST SETTINGS
  // ============================================
  questSettings: {
    enabled: true,
    unlockSurprise: true, // When true, completing quest unlocks the Surprise page
    devModeUnlocked: true, // Set to true during development to bypass quest lock
    totalStars: 5,
  },
  
  // ============================================
  // TRIVIA QUESTIONS FOR QUEST
  // ============================================
  triviaQuestions: [
    {
      id: 1,
      question: "Where did we first meet?",
      options: ["Coffee Shop", "Library", "Concert", "Park"],
      correctAnswer: 0,
      hint: "It involved caffeine and a good book",
    },
    {
      id: 2,
      question: "What was the theme of your most memorable birthday?",
      options: ["Beach Party", "Scavenger Hunt", "Costume Party", "Movie Marathon"],
      correctAnswer: 1,
      hint: "Think clues and memories",
    },
    {
      id: 3,
      question: "What's your go-to comfort food?",
      options: ["Pizza", "Ice Cream", "Tacos", "Pasta"],
      correctAnswer: 0,
      hint: "We discovered it when we got lost",
    },
    {
      id: 4,
      question: "Which season holds our best adventure memories?",
      options: ["Spring", "Summer", "Fall", "Winter"],
      correctAnswer: 1,
      hint: "Beach sunsets and mountain peaks",
    },
    {
      id: 5,
      question: "What's your favorite type of weather?",
      options: ["Sunny", "Rainy", "Snowy", "Cloudy"],
      correctAnswer: 2,
      hint: "Think of dancing and first snowfall",
    },
  ],
  
  // ============================================
  // SURPRISE PAGE - FINAL GIFT
  // ============================================
  finalMessage: "Make a wish and watch the magic unfold",
  finalLetter: `You did it! You've journeyed through our memories, read the words of those who love you, and completed every challenge.

This website is more than just a birthday gift—it's a reminder that you are celebrated, cherished, and loved beyond measure.

As you blow out these virtual candles, know that every wish you make is supported by everyone who cares about you. You deserve all the happiness, success, and magic that life has to offer.

May this year bring you:
✨ Adventures that take your breath away
✨ Moments that make you laugh until you cry
✨ Dreams that come true in unexpected ways
✨ Love that lifts you higher
✨ Joy in the smallest of things

Thank you for being the incredible person you are. Thank you for your friendship, your light, and your beautiful soul.

This page ends here, but your story? It's just beginning its most exciting chapter yet.

Happy Birthday, Alex. Here's to you, to us, and to infinite more memories ahead.`,
  
  finalGift: {
    type: "experience",
    title: "A Year of Adventures",
    description: "52 adventure cards—one for each week of your new year. Each card contains a surprise activity, memory prompt, or reason to celebrate. Your next adventure awaits!",
  },
};

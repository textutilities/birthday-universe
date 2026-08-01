export interface BirthdayConfig {
  // Personal Information
  recipientName: string;
  recipientNickname: string;
  senderName: string;
  birthdayDate: string; // ISO date format: YYYY-MM-DD
  
  // Hero Section
  heroMessage: string;
  heroSubtitle: string;
  
  // Theme
  theme: {
    primaryColor: string;
    accentColor: string;
  };
  
  // Audio
  music: {
    enabled: boolean;
    audioPath: string;
    title: string;
    artist: string;
  };
  
  // Navigation
  navigation: NavigationItem[];
  
  // Home Page - Reasons
  reasons: Reason[];
  
  // Our Story - Timeline
  timeline: TimelineEvent[];
  
  // Memories Page
  memories: Memory[];
  memoryCategories: string[];
  
  // Wishes Page
  mainLetter: Letter;
  wishes: Wish[];
  
  // Birthday Quest
  questSettings: QuestSettings;
  triviaQuestions: TriviaQuestion[];
  
  // Surprise Page
  finalMessage: string;
  finalLetter: string;
  finalGift: {
    type: string;
    title: string;
    description: string;
    image?: string;
  };
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface Reason {
  id: number;
  text: string;
  icon?: string;
}

export interface TimelineEvent {
  id: number;
  date: string;
  period?: string;
  title: string;
  story: string;
  mood: string;
  image?: string;
  decorativeIcon?: string;
}

export interface Memory {
  id: number;
  image: string;
  caption: string;
  date: string;
  category: string;
  isFavorite: boolean;
}

export interface Letter {
  title: string;
  content: string;
  signature: string;
  date: string;
}

export interface Wish {
  id: number;
  senderName: string;
  relationship: string;
  message: string;
  favoriteMemory?: string;
  avatar?: string;
}

export interface QuestSettings {
  enabled: boolean;
  unlockSurprise: boolean;
  devModeUnlocked: boolean;
  totalStars: number;
}

export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  hint?: string;
}

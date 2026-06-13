/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum QuoteCategory {
  ROMANTIC = "Romantic",
  FUNNY = "Funny & Playful",
  INSPIRATIONAL = "Inspirational",
}

export interface LoveQuote {
  text: string;
  author?: string;
  category: QuoteCategory;
}

export interface LoveMemory {
  id: string; // scene-1 to scene-20
  title: string;
  date: string;
  category: "rainy" | "aesthetic" | "adventure" | "home" | "playful" | "special";
  visualDescription: string; // To guide the fallback illustration
  caption: string;
  quote: string;
  quoteAuthor?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
}

export interface LoveMilestone {
  id: string;
  title: string;
  dateString: string;
  description: string;
  isCompleted: boolean;
  category: "milestone" | "promise";
}

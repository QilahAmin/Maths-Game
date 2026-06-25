/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MathTopic = 
  | "addition_subtraction"
  | "multiplication_division"
  | "fractions_decimals"
  | "word_problems"
  | "geometry_measurement";

export type QuestTheme =
  | "fantasy_realm"
  | "outer_space"
  | "secret_agent"
  | "dinosaur_expedition";

export interface QuestChallenge {
  id: string;
  levelNumber: number;
  title: string;
  narrativeBefore: string; // Engaging story snippet leading to the math problem
  question: string;         // The math word problem
  options: string[];       // 4 choices for multiple choice
  correctOptionIndex: number; 
  hintText: string;        // An initial hint
  narrativeSuccess: string; // Story progression after correct answer
  narrativeFailure: string; // Helpful explanation and narrative reaction if they missed it
  xpReward: number;
  goldReward: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  topic: MathTopic;
  categoryLabel: string; // e.g. "Fractions Master"
  grade: number;        // e.g. 1 to 5
  theme: QuestTheme;
  totalXp: number;
  totalGold: number;
  challenges: QuestChallenge[];
  isCustom?: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatarId: string; // "wizard" | "tech_knight" | "beast_tamer" | "cyber_scout"
  level: number;
  xp: number;
  gold: number;
  completedQuests: { [questId: string]: boolean };
  questAttemptsDetails: { [questId: string]: { completed: boolean; score: number; completedAt: string } };
  inventory: string[]; // List of itemIds
  badges: string[];    // List of badgeIds
  skillsMastery: { [topic in MathTopic]: number }; // Proficiency raw score (0 to 100)
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string; // Lucide icon alias
  effectType: "shield" | "double_gold" | "magic_hint" | "xp_boost";
  usageTip: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon
  color: string; // Tailwind color class
}

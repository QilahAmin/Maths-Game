/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { StudentProfile } from "../types";
import { Sparkles, Trophy, Shield, Zap, Search } from "lucide-react";
import { motion } from "motion/react";
import { sounds } from "./SoundEffects";

interface AvatarSelectProps {
  onProfileCreated: (profile: StudentProfile) => void;
}

export const AVATAR_OPTIONS = [
  {
    id: "wizard",
    name: "Alistair instructions-weaver",
    title: "Celestial Mage",
    description: "Channels starry constellations, magical equations, and spell-bound pastries to solve math puzzles.",
    icon: Sparkles,
    color: "from-violet-500 to-indigo-600",
    bgPattern: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)",
    startingWeapon: "Chronos Wand",
    accentColor: "indigo"
  },
  {
    id: "tech_knight",
    name: "Circuit Knight Leo",
    title: "Cyber Warrior",
    description: "Uses logic grids, energy shield counters, and structural armor to charge through mathematical blockades.",
    icon: Shield,
    color: "from-cyan-500 to-blue-600",
    bgPattern: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)",
    startingWeapon: "Geometric Aegis",
    accentColor: "cyan"
  },
  {
    id: "beast_tamer",
    name: "Tamer Willow",
    title: "Nature Guardian",
    description: "Communicates with giant prehistoric dinosaurs and tiny glowing sky jellies to measure and compute jungles.",
    icon: Trophy,
    color: "from-emerald-500 to-teal-600",
    bgPattern: "radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%)",
    startingWeapon: "Sonic Whistle",
    accentColor: "emerald"
  },
  {
    id: "cyber_scout",
    name: "Agent Helix",
    title: "Stealth Operative",
    description: "Infiltrates high-security database grids, decodes fractional security cameras, and deploys smart gadgets.",
    icon: Search,
    color: "from-amber-500 to-orange-600",
    bgPattern: "radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)",
    startingWeapon: "Decryption Scope",
    accentColor: "amber"
  }
];

export const AvatarSelect: React.FC<AvatarSelectProps> = ({ onProfileCreated }) => {
  const [userName, setUserName] = useState("");
  const [grade, setGrade] = useState<number>(3);
  const [selectedAvatarId, setSelectedAvatarId] = useState("wizard");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    sounds.playLevelUp();

    const newProfile: StudentProfile = {
      id: `student-${Date.now()}`,
      name: userName.trim(),
      avatarId: selectedAvatarId,
      level: 1,
      xp: 0,
      gold: 100, // starting gold
      completedQuests: {},
      questAttemptsDetails: {},
      inventory: [],
      badges: [],
      skillsMastery: {
        addition_subtraction: 10,
        multiplication_division: 10,
        fractions_decimals: 10,
        word_problems: 10,
        geometry_measurement: 10,
      },
    };

    onProfileCreated(newProfile);
  };

  return (
    <div id="avatar-selector-screen" className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          🌌 Begin Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">MathQuest</span>
        </h1>
        <p className="mt-3 text-lg text-slate-600 max-w-xl mx-auto">
          Create your custom mathematical champion, choose your guild, and initiate live tactical adventure lessons!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 sm:p-8 space-y-8">
        {/* Name & Grade Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col space-y-2">
            <label htmlFor="student-name" className="text-sm font-semibold text-slate-700">
              Hero's Legendary Name
            </label>
            <input
              id="student-name"
              type="text"
              required
              maxLength={20}
              placeholder="e.g., Emily Quick-Sum"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all font-medium text-slate-800"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="student-grade" className="text-sm font-semibold text-slate-700">
              School Grade Level
            </label>
            <div className="grid grid-cols-5 gap-2" id="student-grade">
              {[1, 2, 3, 4, 5].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGrade(g);
                    sounds.playCoin();
                  }}
                  className={`py-3 text-center font-bold rounded-xl border transition-all ${
                    grade === g
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm"
                      : "border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50"
                  }`}
                >
                  G{g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Role Selection */}
        <div className="space-y-4">
          <label className="text-sm font-semibold text-slate-700 block">
            Choose Your Adventurer Class
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AVATAR_OPTIONS.map((avatar) => {
              const Icon = avatar.icon;
              const isSelected = selectedAvatarId === avatar.id;

              return (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => {
                    setSelectedAvatarId(avatar.id);
                    sounds.playCoin();
                  }}
                  style={{
                    backgroundImage: isSelected ? avatar.bgPattern : undefined,
                  }}
                  className={`relative flex flex-col text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? "border-transparent ring-2 ring-indigo-500 shadow-lg scale-[1.02] bg-white"
                      : "border-slate-100 bg-slate-50 hover:bg-white hover:scale-[1.01] hover:shadow-md"
                  }`}
                >
                  {/* Color Banner */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${avatar.color} flex items-center justify-center text-white mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-bold text-slate-900 leading-tight">
                    {avatar.name}
                  </h3>
                  <span className="text-xs font-semibold text-indigo-600 mt-0.5 uppercase tracking-wider">
                    {avatar.title}
                  </span>
                  
                  <p className="text-xs text-slate-500 mt-2 flex-grow leading-relaxed">
                    {avatar.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono text-slate-400 uppercase">
                      WEAPON:
                    </span>
                    <span className="text-[11px] font-semibold text-slate-700">
                      {avatar.startingWeapon}
                    </span>
                  </div>

                  {isSelected && (
                    <motion.div
                      layoutId="selected-avatar-glow"
                      className="absolute -inset-px rounded-2xl border-2 border-indigo-500 pointer-events-none"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Confirm Button */}
        <div className="pt-4 text-center">
          <button
            type="submit"
            disabled={!userName.trim()}
            className={`px-8 py-4 font-bold rounded-2xl shadow-lg shadow-indigo-200 text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transform transition-all active:scale-[0.98] ${
              !userName.trim() ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            Enter the Math Realm 🚀
          </button>
        </div>
      </form>
    </div>
  );
};

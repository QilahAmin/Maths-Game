/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MathTopic, QuestTheme, Quest } from "../types";
import { Sparkles, GraduationCap, Map, Palette, FileText, AlertCircle, RefreshCw } from "lucide-react";
import { sounds } from "./SoundEffects";

interface QuestBuilderProps {
  gradeSetting: number;
  onQuestCreated: (newQuest: Quest) => void;
}

const TOPICS = [
  { id: "addition_subtraction", label: "Addition & Subtraction", desc: "Regrouping, place values" },
  { id: "multiplication_division", label: "Multiplication & Division", desc: "Arrays, skip counting, division play" },
  { id: "fractions_decimals", label: "Fractions & Decimals", desc: "Equivalent fractions, sizing grid" },
  { id: "word_problems", label: "Real World Word Problems", desc: "Situational multistep thinking" },
  { id: "geometry_measurement", label: "Geometry & Area", desc: "Shapes, perimeter, elapsed time" }
];

const THEMES = [
  { id: "fantasy_realm", label: "Fantasy Realm", emoji: "🧙‍♂️", desc: "Spells, magic bakeries, fairies" },
  { id: "outer_space", label: "Outer Space", emoji: "🚀", desc: "Asteroids, cosmic pods, aliens" },
  { id: "secret_agent", label: "Secret Agent Academy", emoji: "🕵️‍♂️", desc: "Code deciphers, laser grids" },
  { id: "dinosaur_expedition", label: "Dinosaur Expedition", emoji: "🦖", desc: "Prehistoric measurements, canopy" }
];

export const QuestBuilder: React.FC<QuestBuilderProps> = ({ gradeSetting, onQuestCreated }) => {
  const [topic, setTopic] = useState<MathTopic>("addition_subtraction");
  const [theme, setTheme] = useState<QuestTheme>("fantasy_realm");
  const [grade, setGrade] = useState<number>(gradeSetting);
  const [customPrompt, setCustomPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stepsDescriptions = [
    "Spinning up the Quest Weaver loom...",
    "Summoning educational parameters from the cosmic schoolboard...",
    "Wielding storytelling logic to draft levels 1-5...",
    "Verifying mathematics compliance with standard curricula...",
    "Sprinkling golden success sparkles over options..."
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    sounds.playCoin();

    // Stagger loading step text so they feel the AI weaving
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % stepsDescriptions.length);
    }, 2800);

    try {
      const response = await fetch("/api/quest/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          grade,
          theme,
          customPrompt: customPrompt.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || "Wandering spell! Generation aborted.");
      }

      clearInterval(stepInterval);
      sounds.playLevelUp();
      onQuestCreated(data);
      
      // Reset
      setCustomPrompt("");
      setLoading(false);
    } catch (err: any) {
      clearInterval(stepInterval);
      console.error(err);
      setErrorMsg(err.message || "Something went wrong. Let's make sure our magical network flows correctly.");
      sounds.playFailure();
      setLoading(false);
    }
  };

  return (
    <div id="quest-builder-container" className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 md:p-8 max-w-4xl mx-auto my-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-100 text-indigo-700 p-2.5 rounded-2xl">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">AI Quest Forge</h2>
          <p className="text-xs text-slate-500">Create custom lessons tailormade for parent & educator needs</p>
        </div>
      </div>

      {loading ? (
        <div className="py-12 px-6 text-center space-y-6 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <RefreshCw className="w-16 h-16 text-indigo-600 animate-spin" />
            <Sparkles className="w-6 h-6 text-indigo-400 absolute animate-pulse" />
          </div>
          
          <div className="space-y-2">
            <h3 className="font-extrabold text-lg text-slate-800">Weaving Math Adventure...</h3>
            <p className="text-sm font-medium text-indigo-600 min-h-[20px] transition-all animate-bounce">
              {stepsDescriptions[loadingStep]}
            </p>
          </div>
          
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Please keep your scroll-pad steady. Generating a detailed story, balanced curriculum numbers, and multiple options can take about 10-15 seconds!
          </p>
        </div>
      ) : (
        <form onSubmit={handleGenerate} className="space-y-6">
          
          {/* Grade selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-500" />
              1. Targets Grade Level
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGrade(g);
                    sounds.playCoin();
                  }}
                  className={`py-2 rounded-xl text-sm font-bold border transition-all ${
                    grade === g
                      ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                  }`}
                >
                  Grade {g}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Select */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Map className="w-4 h-4 text-indigo-500" />
              2. Core Mathematical Subject
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTopic(t.id as MathTopic);
                    sounds.playCoin();
                  }}
                  className={`flex flex-col text-left p-3.5 rounded-2xl border transition-all ${
                    topic === t.id
                      ? "bg-indigo-50 border-indigo-500 ring-2 ring-indigo-500/20"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200"
                  }`}
                >
                  <span className={`font-bold text-sm ${topic === t.id ? "text-indigo-900" : "text-slate-800"}`}>
                    {t.label}
                  </span>
                  <span className="text-xs text-slate-400 mt-1">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Select */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Palette className="w-4 h-4 text-indigo-500" />
              3. Adventure Campaign Theme
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => {
                    setTheme(th.id as QuestTheme);
                    sounds.playCoin();
                  }}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center transition-all ${
                    theme === th.id
                      ? "bg-indigo-50 border-indigo-500 ring-2 ring-indigo-500/20"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200"
                  }`}
                >
                  <span className="text-2xl mb-1">{th.emoji}</span>
                  <span className={`font-bold text-xs ${theme === th.id ? "text-indigo-900" : "text-slate-700"}`}>
                    {th.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt override */}
          <div className="space-y-2">
            <label htmlFor="custom-instructions" className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-500" />
              4. Creative Plot Details (Optional)
            </label>
            <textarea
              id="custom-instructions"
              placeholder="e.g., Include friendly space pirates, or a recipe of chocolate mud cookies, or counting laser blast batteries..."
              maxLength={200}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full px-4 py-3 min-h-[80px] text-sm text-slate-700 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all resize-none"
            />
          </div>

          {/* Error notice */}
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-4 py-3 rounded-2xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Forge Lockout:</span> {errorMsg}
                <div className="mt-2 text-slate-500">
                  Tip: Make sure you have configured a valid, non-mock <span className="font-mono bg-white px-1 py-0.5 border rounded">GEMINI_API_KEY</span> in your Secrets menu.
                </div>
              </div>
            </div>
          )}

          {/* Action button */}
          <div className="text-center pt-2">
            <button
              type="submit"
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              Forge Adventure Campaign 🔨
            </button>
          </div>

        </form>
      )}
    </div>
  );
};

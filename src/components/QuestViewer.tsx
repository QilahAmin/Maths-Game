/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Quest, StudentProfile, QuestChallenge } from "../types";
import { 
  Heart, Sparkles, Coins, HelpCircle, ArrowLeft, CheckCircle2, Lock, Play, ShieldAlert, AlertTriangle, MessageSquareCode, Volume2, VolumeX, Lightbulb, RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AVATAR_OPTIONS } from "./AvatarSelect";
import { sounds } from "./SoundEffects";

interface QuestViewerProps {
  quest: Quest;
  profile: StudentProfile;
  onUpdateProfile: (updatedProfile: StudentProfile) => void;
  onClose: () => void;
}

export const QuestViewer: React.FC<QuestViewerProps> = ({ quest, profile, onUpdateProfile, onClose }) => {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [isPlayingLevel, setIsPlayingLevel] = useState<boolean>(false);
  const [hearts, setHearts] = useState<number>(3);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasCheckedAnswer, setHasCheckedAnswer] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  
  // Inventory usage
  const [useDoubleGold, setUseDoubleGold] = useState<boolean>(false);
  const [shieldActive, setShieldActive] = useState<boolean>(false);

  // AI Guidance states
  const [isGuidanceLoading, setIsGuidanceLoading] = useState<boolean>(false);
  const [guidanceResponse, setGuidanceResponse] = useState<string | null>(null);
  
  // Audio Control
  const [muted, setMuted] = useState<boolean>(sounds.isMuted());

  const currentChallenge = quest.challenges[currentLevelIndex];
  const avatarConfig = AVATAR_OPTIONS.find(av => av.id === profile.avatarId) || AVATAR_OPTIONS[0];

  const handleToggleMute = () => {
    const isMutedNow = sounds.toggleMute();
    setMuted(isMutedNow);
  };

  const handleStartLevel = (index: number) => {
    setCurrentLevelIndex(index);
    setIsPlayingLevel(true);
    setHearts(3);
    setSelectedOption(null);
    setHasCheckedAnswer(false);
    setGuidanceResponse(null);
    setUseDoubleGold(false);
    setShieldActive(false);
    sounds.playCoin();
  };

  const selectOption = (idx: number) => {
    if (hasCheckedAnswer) return;
    setSelectedOption(idx);
    sounds.playCoin();
  };

  const checkAnswer = () => {
    if (selectedOption === null || hasCheckedAnswer) return;

    const correct = selectedOption === currentChallenge.correctOptionIndex;
    setIsCorrect(correct);
    setHasCheckedAnswer(true);

    if (correct) {
      sounds.playSuccess();
    } else {
      sounds.playFailure();
      // Deduct a heart
      const remainingHearts = hearts - 1;
      setHearts(remainingHearts);

      // Check if shield can be consumed to stay alive if remaining hearts are 0
      if (remainingHearts <= 0) {
        const hasShield = profile.inventory.includes("item-geometry-shield");
        if (hasShield) {
          setShieldActive(true);
        }
      }
    }
  };

  const handleActivateShield = () => {
    if (!shieldActive) return;

    // Consume the shield from inventory
    const shieldIndex = profile.inventory.indexOf("item-geometry-shield");
    const updatedInventory = [...profile.inventory];
    if (shieldIndex > -1) {
      updatedInventory.splice(shieldIndex, 1);
    }

    setHearts(3); // Revive!
    setShieldActive(false);
    setHasCheckedAnswer(false);
    setSelectedOption(null);
    sounds.playLevelUp();

    const updatedProfile: StudentProfile = {
      ...profile,
      inventory: updatedInventory
    };
    onUpdateProfile(updatedProfile);
  };

  // Skip / Retry level if dead without shield
  const handleLevelFailClose = () => {
    setIsPlayingLevel(false);
    sounds.playFailure();
  };

  const advanceLevel = () => {
    // Collect rewards!
    let multiplier = useDoubleGold ? 2 : 1;
    const finalGoldReward = currentChallenge.goldReward * multiplier;
    const finalXpReward = currentChallenge.xpReward;

    // Consume multiplier item if used
    let updatedInventory = [...profile.inventory];
    if (useDoubleGold) {
      const multIdx = updatedInventory.indexOf("item-gold-multiplier");
      if (multIdx > -1) {
        updatedInventory.splice(multIdx, 1);
      }
    }

    const updatedXp = profile.xp + finalXpReward;
    const newLevel = Math.floor(updatedXp / 100) + 1;
    const isLeveledUp = newLevel > profile.level;

    // Score calculations
    const questCompleted = currentLevelIndex === quest.challenges.length - 1;
    let completedQuestsCopy = { ...profile.completedQuests };
    if (questCompleted) {
      completedQuestsCopy[quest.id] = true;
    }

    // Update skills competency raw scoring
    let skillsCopy = { ...profile.skillsMastery };
    const currentComp = skillsCopy[quest.topic] || 0;
    skillsCopy[quest.topic] = Math.min(100, currentComp + 8); // raise skill proficiency

    const updatedProfile: StudentProfile = {
      ...profile,
      xp: updatedXp,
      level: isLeveledUp ? newLevel : profile.level,
      gold: profile.gold + finalGoldReward,
      completedQuests: completedQuestsCopy,
      inventory: updatedInventory,
      skillsMastery: skillsCopy
    };

    onUpdateProfile(updatedProfile);

    if (isLeveledUp) {
      sounds.playLevelUp();
    }

    if (questCompleted) {
      sounds.playLevelUp();
      setIsPlayingLevel(false);
    } else {
      // Go back to roadmap but show level advancement
      setIsPlayingLevel(false);
      // Automatically unlock next level
      setCurrentLevelIndex(prev => prev + 1);
    }
  };

  const triggerDynamicMentorHint = async () => {
    if (isGuidanceLoading) return;
    
    // Check if they need to spend a custom compass asset or if they have it free
    const hasCompass = profile.inventory.includes("item-ai-compass");
    let updatedInventory = [...profile.inventory];

    if (hasCompass) {
      const idx = updatedInventory.indexOf("item-ai-compass");
      if (idx > -1) {
        updatedInventory.splice(idx, 1);
      }
    }

    setIsGuidanceLoading(true);
    setGuidanceResponse(null);
    sounds.playCoin();

    try {
      const res = await fetch("/api/quest/mentor-hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentChallenge.question,
          options: currentChallenge.options,
          hintText: currentChallenge.hintText,
          theme: quest.theme,
          avatarName: avatarConfig.name
        })
      });

      const data = await res.json();
      setGuidanceResponse(data.hint);

      // Save database state
      if (hasCompass) {
        const updatedProfile: StudentProfile = {
          ...profile,
          inventory: updatedInventory
        };
        onUpdateProfile(updatedProfile);
      }
    } catch (err) {
      console.error(err);
      setGuidanceResponse(`🔮 ${currentChallenge.hintText}`);
    } finally {
      setIsGuidanceLoading(false);
    }
  };

  const getThemeBackground = () => {
    switch (quest.theme) {
      case "fantasy_realm":
        return "bg-gradient-to-b from-indigo-950 via-slate-905 to-purple-950 text-indigo-50";
      case "outer_space":
        return "bg-gradient-to-b from-slate-950 via-indigo-950 to-blue-950 text-blue-50";
      case "secret_agent":
        return "bg-gradient-to-b from-zinc-950 via-slate-900 to-zinc-900 text-teal-50";
      case "dinosaur_expedition":
        return "bg-gradient-to-b from-emerald-950 via-emerald-900 to-stone-900 text-emerald-50";
      default:
        return "bg-slate-900 text-slate-100";
    }
  };

  return (
    <div id="quest-viewer-container" className={`min-h-screen rounded-3xl p-4 sm:p-6 transition-all duration-700 ${getThemeBackground()}`}>
      
      {/* HUD Header */}
      <div className="flex justify-between items-center bg-white/5 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 mb-6">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 hover:bg-white/10 text-white font-semibold py-1.5 px-3.5 rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Flee Quest</span>
        </button>

        <div className="text-center">
          <div className="text-[10px] tracking-widest uppercase font-mono text-white/50">{quest.categoryLabel}</div>
          <h2 className="text-sm sm:text-base font-black truncate max-w-[200px] sm:max-w-xs">{quest.title}</h2>
        </div>

        {/* Audio Mute + Stats badge */}
        <div className="flex items-center gap-3">
          <button 
            onClick={handleToggleMute}
            className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/80 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
          </button>
          <div className="bg-amber-400/20 text-amber-300 px-3 py-1 rounded-xl flex items-center gap-1 text-xs font-bold border border-amber-400/30">
            <Coins className="w-3.5 h-3.5" />
            <span>{profile.gold}</span>
          </div>
        </div>
      </div>

      {!isPlayingLevel ? (
        /* ================= ROADMAP VIEW ================= */
        <div id="roadmap-view" className="max-w-2xl mx-auto py-10">
          <div className="text-center mb-10">
            <span className="bg-white/10 border border-white/10 px-3 py-1 rounded-full text-xs font-bold font-mono tracking-widest uppercase">
              Campaign Roadmap
            </span>
            <p className="text-sm text-white/60 mt-2 max-w-sm mx-auto">
              {quest.description}
            </p>
          </div>

          {/* Connected Level Nodes Map */}
          <div className="relative flex flex-col items-center gap-12 py-6">
            
            {/* SVG Connecting Paths Line */}
            <div className="absolute top-[35px] bottom-[35px] w-1 bg-gradient-to-b from-indigo-500/30 via-violet-500/20 to-transparent dashed-border pointer-events-none" />

            {quest.challenges.map((challenge, index) => {
              // Level status variables
              const isCompleted = index < currentLevelIndex;
              const isActive = index === currentLevelIndex;
              const isLocked = index > currentLevelIndex;

              return (
                <div key={challenge.id} className="relative z-10 flex flex-col items-center">
                  <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-[280px] sm:w-[450px]">
                    
                    {/* Map Node Button */}
                    <button
                      disabled={isLocked}
                      onClick={() => handleStartLevel(index)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-sm transform transition-all cursor-pointer ${
                        isCompleted
                          ? "bg-emerald-500 text-white shadow-md shadow-emerald-950/50 hover:scale-105"
                          : isActive
                          ? "bg-indigo-500 text-white shadow-xl shadow-indigo-500/50 animate-pulse ring-4 ring-indigo-400/30 hover:scale-105"
                          : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : isLocked ? <Lock className="w-4 h-4" /> : index + 1}
                    </button>

                    <div className="flex-grow">
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                          LEVEL 0{challenge.levelNumber}
                        </span>
                        {isActive && (
                          <span className="bg-indigo-400/20 text-indigo-300 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border border-indigo-400/20">
                            Active Stage
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-sm sm:text-base text-white">{challenge.title}</h4>
                      <p className="text-xs text-white/50 line-clamp-1 mt-0.5">{challenge.question}</p>
                    </div>

                    {!isLocked && (
                      <button 
                        onClick={() => handleStartLevel(index)}
                        className={`hidden sm:flex p-2 rounded-xl text-white transition-all cursor-pointer ${isCompleted ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300' : 'bg-indigo-500 hover:bg-indigo-600'}`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ================= STORY COMBAT VIEW ================= */
        <div id="battle-view" className="max-w-4xl mx-auto py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Main Stage Panel */}
            <div className="lg:col-span-8 space-y-5">
              
              {/* Level Progress Indicator */}
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-white/60">Challenge {currentChallenge.levelNumber} of {quest.challenges.length}</span>
                <div className="flex gap-1.5" id="health-hearts">
                  {[1, 2, 3].map((heart) => (
                    <Heart 
                      key={heart} 
                      className={`w-5 h-5 ${
                        heart <= hearts 
                          ? "text-rose-500 fill-rose-500 animate-pulse" 
                          : "text-slate-700 fill-transparent"
                      }`} 
                    />
                  ))}
                </div>
              </div>

              {/* Story Narrative Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute right-3 top-3 opacity-10">
                  <Sparkles className="w-20 h-20 text-indigo-400" />
                </div>

                <div className="flex items-center gap-3 border-b border-white/5 pb-3 mb-3">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarConfig.color} flex items-center justify-center text-white font-bold text-xs`}>
                    {avatarConfig.name[0]}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">{avatarConfig.name}</span>
                    <span className="text-[10px] text-white/50 block font-mono">Guild Companion</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-100 italic font-medium leading-relaxed">
                  "{hasCheckedAnswer && isCorrect ? currentChallenge.narrativeSuccess : hasCheckedAnswer && !isCorrect ? currentChallenge.narrativeFailure : currentChallenge.narrativeBefore}"
                </p>
              </div>

              {/* ACTIVE CHALLENGE CARD */}
              <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col space-y-6">
                
                {/* Math Prompt */}
                <div className="space-y-2">
                  <span className="text-indigo-600 font-extrabold text-[10px] uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                    Math Mission
                  </span>
                  <h3 className="font-extrabold text-lg sm:text-xl text-slate-800 leading-snug">
                    {currentChallenge.question}
                  </h3>
                </div>

                {/* Multiple choice options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="math-options-row">
                  {currentChallenge.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrectAnswer = idx === currentChallenge.correctOptionIndex;
                    
                    let bgStyle = "border-slate-100 hover:border-slate-300 hover:bg-slate-50 text-slate-700 bg-white";
                    if (isSelected) {
                      bgStyle = "bg-indigo-50 border-indigo-500 text-indigo-900 ring-4 ring-indigo-200/50";
                    }
                    if (hasCheckedAnswer) {
                      if (isCorrectAnswer) {
                        bgStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-4 ring-emerald-100";
                      } else if (isSelected) {
                        bgStyle = "bg-rose-50 border-rose-500 text-rose-900 ring-4 ring-rose-100";
                      } else {
                        bgStyle = "opacity-40 border-slate-100 bg-white text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={hasCheckedAnswer}
                        onClick={() => selectOption(idx)}
                        className={`p-4 rounded-2xl border text-left font-bold text-sm transition-all flex items-center justify-between cursor-pointer ${bgStyle}`}
                      >
                        <span>{option}</span>
                        {hasCheckedAnswer && isCorrectAnswer && (
                          <span className="text-emerald-600 bg-emerald-100 rounded-full p-0.5 text-xs">🎉</span>
                        )}
                        {hasCheckedAnswer && !isCorrectAnswer && isSelected && (
                          <span className="text-rose-600 bg-rose-100 rounded-full p-0.5 text-xs">❌</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Power-up Inventory options */}
                {!hasCheckedAnswer && profile.inventory.filter(id => id === "item-gold-multiplier").length > 0 && (
                  <div className="bg-amber-50 border border-amber-100 p-3 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coins className="w-5 h-5 text-amber-500" />
                      <div>
                        <div className="text-xs font-bold text-amber-900">Rune of Double Bounty</div>
                        <div className="text-[10px] text-amber-700">Multiply current level's gold loot by 2!</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setUseDoubleGold(!useDoubleGold);
                        sounds.playCoin();
                      }}
                      className={`text-[10px] uppercase tracking-widest font-bold py-1.5 px-3 rounded-xl transition-all ${
                        useDoubleGold 
                          ? "bg-amber-500 text-white" 
                          : "bg-white border border-amber-200 text-amber-700"
                      }`}
                    >
                      {useDoubleGold ? "ACTIVE!" : "ACTIVATE"}
                    </button>
                  </div>
                )}

                {/* Submit / Advance actions */}
                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  
                  {/* Talk to Sage button */}
                  {!hasCheckedAnswer && (
                    <button
                      onClick={triggerDynamicMentorHint}
                      disabled={isGuidanceLoading}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 py-2 px-3.5 rounded-xl transition-all cursor-pointer"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>{profile.inventory.includes("item-ai-compass") ? "AI Compass Hint (Item)" : "Free Hint"}</span>
                    </button>
                  )}
                  <div className="flex-grow" />

                  {hasCheckedAnswer ? (
                    // Right or Wrong continuation
                    isCorrect ? (
                      <button
                        onClick={advanceLevel}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all hover:scale-105 shadow-md shadow-emerald-100 cursor-pointer text-sm"
                      >
                        Claim Loot & Progress 🎁
                      </button>
                    ) : hearts > 0 ? (
                      <button
                        onClick={() => {
                          setHasCheckedAnswer(false);
                          setSelectedOption(null);
                        }}
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all cursor-pointer text-sm"
                      >
                        Retry Equation ↩
                      </button>
                    ) : (
                      // Out of hearts. Let's see if we have shield, or give up.
                      shieldActive ? (
                        <button
                          onClick={handleActivateShield}
                          className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1 text-sm animate-bounce"
                        >
                          <ShieldAlert className="w-4 h-4" />
                          <span>Consume Aegis (Heal!)</span>
                        </button>
                      ) : (
                        <button
                          onClick={handleLevelFailClose}
                          className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all cursor-pointer text-sm"
                        >
                          Retreat to Roadmap 🚪
                        </button>
                      )
                    )
                  ) : (
                    // Initial check answer
                    <button
                      onClick={checkAnswer}
                      disabled={selectedOption === null}
                      className={`px-8 py-3 font-bold text-sm rounded-xl transition-all ${
                        selectedOption !== null
                          ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 cursor-pointer"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      Cast Logics Check 💫
                    </button>
                  )}
                </div>

                {/* Dead screen warning when they need a shield */}
                {shieldActive && (
                  <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3 animate-fade-in text-center md:text-left">
                    <div className="flex gap-2.5 items-center">
                      <AlertTriangle className="text-rose-500 w-8 h-8 animate-bounce" />
                      <div>
                        <div className="font-black text-rose-900 text-sm">Defeated! Your Hearts is 0</div>
                        <div className="text-xs text-rose-700">Would you like to deploy your purchased Aegis of Geometry shield to recover? It will completely fill up all 3 hearts!</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* AI Sage Tutoring Sidebar */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                <MessageSquareCode className="text-indigo-400 w-5 h-5 shrink-0" />
                <h4 className="font-extrabold text-sm text-white">Live AI Tutor Guidance</h4>
              </div>

              {isGuidanceLoading ? (
                <div className="py-8 text-center space-y-3">
                  <div className="relative flex items-center justify-center">
                    <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                  </div>
                  <p className="text-xs text-indigo-200 animate-pulse font-medium">Mentor is writing formula grids...</p>
                </div>
              ) : guidanceResponse ? (
                <div className="space-y-3 animate-fade-in">
                  <div className="bg-indigo-500/[0.15] border border-indigo-400/20 p-4 rounded-2xl">
                    <p className="text-[#a5b4fc] text-xs leading-relaxed font-semibold italic">
                      "{guidanceResponse}"
                    </p>
                  </div>
                  <button
                    onClick={() => setGuidanceResponse(null)}
                    className="text-[10px] text-white/40 hover:text-white/60 font-semibold uppercase tracking-widest cursor-pointer"
                  >
                    Clear Slate
                  </button>
                </div>
              ) : (
                <div className="py-4 text-center space-y-3">
                  <HelpCircle className="w-10 h-10 text-white/20 mx-auto" />
                  <p className="text-xs text-white/50 leading-relaxed max-w-[200px] mx-auto">
                    Stuck? Ask your Class companion for a tailored, story-themed step-by-step math breakdown!
                  </p>
                  <button
                    onClick={triggerDynamicMentorHint}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all shrink-0 cursor-pointer"
                  >
                    Summon Tutor Advice
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

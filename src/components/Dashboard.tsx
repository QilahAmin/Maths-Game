/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { StudentProfile, Quest, MathTopic } from "../types";
import { 
  Sparkles, Trophy, Shield, Coins, BookOpen, Star, Plus, Sword, Brain, Activity, Compass, Flame, AlertCircle, Trash2
} from "lucide-react";
import { AVATAR_OPTIONS } from "./AvatarSelect";
import { QuestBuilder } from "./QuestBuilder";
import { sounds } from "./SoundEffects";

interface DashboardProps {
  profile: StudentProfile;
  questsList: Quest[];
  onStartQuest: (quest: Quest) => void;
  onQuestCreated: (newQuest: Quest) => void;
  onResetProfile: () => void;
  onDeleteCustomQuest?: (questId: string) => void;
}

export const TOPIC_INFO: { [key in MathTopic]: { label: string; icon: any; color: string; bg: string } } = {
  addition_subtraction: {
    label: "Addition & Subtraction",
    icon: Plus,
    color: "text-blue-600 border-blue-200",
    bg: "bg-blue-50"
  },
  multiplication_division: {
    label: "Multiplication & Division",
    icon: Sparkles,
    color: "text-purple-600 border-purple-200",
    bg: "bg-purple-50"
  },
  fractions_decimals: {
    label: "Fractions & Decimals",
    icon: BookOpen,
    color: "text-emerald-600 border-emerald-200",
    bg: "bg-emerald-50"
  },
  word_problems: {
    label: "Word Problems",
    icon: Brain,
    color: "text-amber-600 border-amber-200",
    bg: "bg-amber-50"
  },
  geometry_measurement: {
    label: "Geometry & Area",
    icon: Activity,
    color: "text-rose-600 border-rose-200",
    bg: "bg-rose-50"
  }
};

export const Dashboard: React.FC<DashboardProps> = ({ 
  profile, 
  questsList, 
  onStartQuest, 
  onQuestCreated, 
  onResetProfile,
  onDeleteCustomQuest
}) => {
  const [showBuilder, setShowBuilder] = useState(false);
  
  const avatar = AVATAR_OPTIONS.find((av) => av.id === profile.avatarId) || AVATAR_OPTIONS[0];
  const IconComponent = avatar.icon;

  const currentXpInLevel = profile.xp % 100;
  const xpNeededForNextLevel = 100;
  const progressPercent = Math.min(100, (currentXpInLevel / xpNeededForNextLevel) * 100);

  // Calculate stats
  const totalCompletedCount = Object.keys(profile.completedQuests).length;
  
  // Custom badges calculation
  const badgesEarned = [];
  if (profile.completedQuests["prebuilt-space-addition"]) {
    badgesEarned.push({ id: "b-1", name: "Stellar Fueler", desc: "Balanced sector cells", emoji: "🚀", color: "bg-blue-100 text-blue-800" });
  }
  if (profile.completedQuests["prebuilt-fantasy-multiplication"]) {
    badgesEarned.push({ id: "b-2", name: "Pastry Mage", desc: "Solved magical rows", emoji: "🥐", color: "bg-indigo-100 text-indigo-800" });
  }
  if (profile.completedQuests["prebuilt-agent-fractions"]) {
    badgesEarned.push({ id: "b-3", name: "Cipher Agent", desc: "Decrypted fractions", emoji: "🕵️‍♂️", color: "bg-teal-100 text-teal-800" });
  }
  
  // Total XP badges
  if (profile.xp >= 150) {
    badgesEarned.push({ id: "b-4", name: "Novice Scholar", desc: "Crossed 150 XP", emoji: "🎓", color: "bg-purple-100 text-purple-800" });
  }
  if (profile.level >= 3) {
    badgesEarned.push({ id: "b-5", name: "Grand Virtuoso", desc: "Reached Hero Lvl 3", emoji: "👑", color: "bg-amber-100 text-amber-805 font-bold" });
  }

  const handleQuestFinishedBuild = (newQuest: Quest) => {
    onQuestCreated(newQuest);
    setShowBuilder(false);
  };

  const deleteQuest = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (onDeleteCustomQuest) {
      onDeleteCustomQuest(id);
      sounds.playFailure();
    }
  };

  return (
    <div id="dashboard-hub" className="max-w-7xl mx-auto px-4 py-6 space-y-8 animate-fade-in">
      
      {/* 2-Column Landing Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile Card & XP Stats */}
        <div className="lg:col-span-4 bg-white border border-slate-100 shadow-sm rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-slate-50 rounded-full -z-10" />
          
          <div className="space-y-4">
            {/* Header Avatar info */}
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatar.color} flex items-center justify-center text-white`}>
                <IconComponent className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-800 tracking-tight">{profile.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                    Level {profile.level} {avatar.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Weapon & Class Gear */}
            <div className="bg-slate-50 border border-slate-100 text-xs px-3.5 py-2.5 rounded-2xl flex items-center justify-between text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <Sword className="w-3.5 h-3.5 text-indigo-500" />
                <span>Default Relic:</span>
              </div>
              <span className="font-bold text-slate-800">{avatar.startingWeapon}</span>
            </div>

            {/* Level XP Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-slate-500">
                <span>XP PROGRESS ({profile.xp} Total)</span>
                <span>{currentXpInLevel}/{xpNeededForNextLevel} XP</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-205/10">
                <div 
                  className={`h-full bg-gradient-to-r ${avatar.color} transition-all duration-500 rounded-full`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick numbers */}
          <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-50 mt-6 text-center">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">Completed</span>
              <span className="text-xl font-black text-slate-800">{totalCompletedCount}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">Wallet</span>
              <div className="flex items-center gap-1 justify-center text-slate-800 font-black text-xl">
                <Coins className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{profile.gold}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 text-center">
            <button
              onClick={onResetProfile}
              className="text-[10px] font-semibold text-slate-300 hover:text-rose-500 transition-all uppercase tracking-widest cursor-pointer"
            >
              Reset Hero Profile
            </button>
          </div>
        </div>

        {/* Math Skills Competency Bento Grid */}
        <div id="skills-bento" className="lg:col-span-8 bg-white border border-slate-100 shadow-sm rounded-3xl p-6 space-y-4">
          <div>
            <h3 className="text-lg font-black text-slate-800 tracking-tight">Mathematical Competency</h3>
            <p className="text-xs text-slate-400">Your live skill mastery index increases as you complete campaigns</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {(Object.keys(TOPIC_INFO) as MathTopic[]).map((topicId) => {
              const info = TOPIC_INFO[topicId];
              const score = profile.skillsMastery[topicId] || 0;
              const Icon = info.icon;

              return (
                <div key={topicId} className={`${info.bg} border border-slate-50 rounded-2xl p-4 flex flex-col justify-between space-y-4`}>
                  <div className="flex justify-between items-start">
                    <div className={`p-2 bg-white rounded-xl border ${info.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 bg-white/60 px-2 py-0.5 rounded-full">
                      {score}% Mastered
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 leading-none">{info.label}</h4>
                    <div className="h-1.5 w-full bg-white/50 rounded-full overflow-hidden mt-2">
                      <div 
                        className="h-full bg-slate-850 rounded-full transition-all duration-500" 
                        style={{ width: `${score}%`, backgroundColor: "currentColor" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Dynamic Quest Weaver Trigger */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 border border-slate-150 p-5 rounded-3xl">
        <div>
          <h3 className="font-extrabold text-slate-800">Want a custom math lessons?</h3>
          <p className="text-xs text-slate-500">Formulate your own custom plot ideas and mathematics curriculums with AI.</p>
        </div>
        <button
          onClick={() => {
            setShowBuilder(!showBuilder);
            sounds.playCoin();
          }}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-2xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showBuilder ? "Close AI Forge" : "Open AI Forge"}</span>
        </button>
      </div>

      {showBuilder && (
        <QuestBuilder gradeSetting={profile.level + 1} onQuestCreated={handleQuestFinishedBuild} />
      )}

      {/* Quest catalog */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-slate-800 tracking-tight">Active Quest Board</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questsList.map((quest) => {
            const isCompleted = profile.completedQuests[quest.id];
            const topicDetails = TOPIC_INFO[quest.topic] || TOPIC_INFO.addition_subtraction;
            const TopicIcon = topicDetails.icon;

            return (
              <div 
                key={quest.id}
                onClick={() => onStartQuest(quest)}
                className={`relative flex flex-col justify-between bg-white border rounded-3xl p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer group ${
                  isCompleted ? "border-emerald-100" : "border-slate-100 hover:border-indigo-200"
                }`}
              >
                {/* Topic tags overlay */}
                <div className="flex justify-between items-start gap-2 mb-4 w-full">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 tracking-wide">
                    <span className="bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">Grade {quest.grade}</span>
                    <span className="bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md uppercase">{quest.theme.replace("_", " ")}</span>
                  </div>
                  
                  {quest.isCustom && (
                    <button
                      onClick={(e) => deleteQuest(e, quest.id)}
                      className="text-slate-350 hover:text-rose-500 p-1 rounded-lg transition-all"
                      title="Erase forged quest"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  <h4 className="font-extrabold text-[#111827] text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                    {quest.title}
                  </h4>
                  <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                    {quest.description}
                  </p>
                </div>

                {/* Footer badge details list */}
                <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between text-xs font-bold text-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 font-medium">
                    <TopicIcon className="w-3.5 h-3.5" />
                    <span className="text-[10px] text-slate-600 font-semibold">{topicDetails.label}</span>
                  </div>

                  {isCompleted ? (
                    <span className="text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Completed
                    </span>
                  ) : (
                    <span className="text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      Play Now
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trophy Cabinett */}
      <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
        <div>
          <h3 className="text-lg font-black text-slate-800 tracking-tight">Trophy Cabinet</h3>
          <p className="text-xs text-slate-400">Legendary titles unlocked through math challenge achievements</p>
        </div>

        {badgesEarned.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3" id="trophy-cabinet">
            {badgesEarned.map((badge) => (
              <div 
                key={badge.id}
                className={`${badge.color} border border-transparent rounded-2xl p-3 text-center flex flex-col items-center justify-center space-y-1`}
              >
                <div className="text-3xl mb-1">{badge.emoji}</div>
                <div className="font-bold text-xs uppercase tracking-wider leading-none">{badge.name}</div>
                <div className="text-[9px] opacity-80 mt-0.5">{badge.desc}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 bg-slate-50 border border-slate-100 border-dashed rounded-2xl text-center text-slate-400 flex flex-col items-center gap-2">
            <Trophy className="w-8 h-8 text-slate-200" />
            <span className="text-xs font-semibold">Trophy room currently empty. Complete legendary campaigns below to unlock badges!</span>
          </div>
        )}
      </div>

    </div>
  );
};

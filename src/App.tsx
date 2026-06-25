/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { StudentProfile, Quest } from "./types";
import { PREBUILT_QUESTS } from "./utils/prebuiltQuests";
import { AvatarSelect, AVATAR_OPTIONS } from "./components/AvatarSelect";
import { Dashboard } from "./components/Dashboard";
import { Shop } from "./components/Shop";
import { QuestViewer } from "./components/QuestViewer";
import { 
  Sparkles, Coins, ShoppingBag, Trophy, Home, Compass, GraduationCap 
} from "lucide-react";
import { sounds } from "./components/SoundEffects";
import { safeStorage } from "./utils/storage";

export default function App() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [quests, setQuests] = useState<Quest[]>([]);
  const [activeTab, setActiveTab] = useState<"dashboard" | "shop">("dashboard");
  const [currentQuest, setCurrentQuest] = useState<Quest | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize and load from local storage
  useEffect(() => {
    try {
      const savedProfile = safeStorage.getItem("math_quest_profile");
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }

      const savedCustomQuests = safeStorage.getItem("math_quest_custom_quests");
      const customList: Quest[] = savedCustomQuests ? JSON.parse(savedCustomQuests) : [];
      
      setQuests([...PREBUILT_QUESTS, ...customList]);
    } catch (e) {
      console.error("Local storage initialization failed:", e);
      setQuests(PREBUILT_QUESTS);
    } finally {
      setLoading(false);
    }
  }, []);

  // Update profile handler
  const handleUpdateProfile = (updatedProfile: StudentProfile) => {
    setProfile(updatedProfile);
    try {
      safeStorage.setItem("math_quest_profile", JSON.stringify(updatedProfile));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateProfile = (newProfile: StudentProfile) => {
    handleUpdateProfile(newProfile);
  };

  const handleResetProfile = () => {
    if (confirm("Are you sure you want to retire your hero's record and start a new profile adventure? This is irreversible!")) {
      try {
        safeStorage.removeItem("math_quest_profile");
      } catch (e) {
        console.error(e);
      }
      setProfile(null);
      setActiveTab("dashboard");
      setCurrentQuest(null);
      sounds.playFailure();
    }
  };

  // Add a newly forged AI quest
  const handleQuestCreated = (newQuest: Quest) => {
    try {
      const savedCustomQuests = safeStorage.getItem("math_quest_custom_quests");
      const customList: Quest[] = savedCustomQuests ? JSON.parse(savedCustomQuests) : [];
      
      const updatedCustomList = [...customList, newQuest];
      safeStorage.setItem("math_quest_custom_quests", JSON.stringify(updatedCustomList));
      
      setQuests([...PREBUILT_QUESTS, ...updatedCustomList]);
      
      // Auto-start the new quest
      setCurrentQuest(newQuest);
    } catch (e) {
      console.error("Failed to persist custom forged quest:", e);
      setQuests([...quests, newQuest]);
      setCurrentQuest(newQuest);
    }
  };

  // Delete a custom quest
  const handleDeleteCustomQuest = (questId: string) => {
    try {
      const savedCustomQuests = safeStorage.getItem("math_quest_custom_quests");
      if (savedCustomQuests) {
        const customList: Quest[] = JSON.parse(savedCustomQuests);
        const filteredList = customList.filter(q => q.id !== questId);
        safeStorage.setItem("math_quest_custom_quests", JSON.stringify(filteredList));
        setQuests([...PREBUILT_QUESTS, ...filteredList]);
      }
    } catch (e) {
      console.error("Failed to delete custom quest:", e);
    }
  };

  const handleStartQuest = (quest: Quest) => {
    setCurrentQuest(quest);
    sounds.playCoin();
  };

  const activeAvatar = profile 
    ? (AVATAR_OPTIONS.find(av => av.id === profile.avatarId) || AVATAR_OPTIONS[0]) 
    : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center text-slate-500">
        <Sparkles className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
        <h3 className="font-bold text-lg text-slate-700">Assembling the Math Universe...</h3>
      </div>
    );
  }

  // Define student layout or portal select
  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between py-10">
        <AvatarSelect onProfileCreated={handleCreateProfile} />
        <footer className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-wider font-semibold">
          MathQuest Arena — Forged with Google AI Studio Build
        </footer>
      </div>
    );
  }

  // Active quest gameplay takes over full screen viewport for complete focus
  if (currentQuest) {
    return (
      <QuestViewer 
        quest={currentQuest} 
        profile={profile} 
        onUpdateProfile={handleUpdateProfile} 
        onClose={() => setCurrentQuest(null)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-16">
      
      {/* Global Navigation Header Hub */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 sm:px-6 py-3.5 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Title logo branding */}
        <div className="flex items-center gap-2">
          <div className="gradient-brand-circle bg-gradient-to-r from-indigo-600 to-violet-600 w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold">
            ⚔️
          </div>
          <div>
            <span className="font-black text-lg text-slate-900 tracking-tight leading-none block">
              Math<span className="text-indigo-600">Quest</span>
            </span>
            <span className="text-[10px] text-slate-405 font-mono block tracking-widest uppercase">
              ELEMENTARY RPG
            </span>
          </div>
        </div>

        {/* Level, XP and Gold header info */}
        <div className="flex items-center gap-1 sm:gap-4 font-bold text-xs">
          
          {/* Active Avatar quick summary */}
          {activeAvatar && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-700">
              <div className={`w-5 h-5 rounded-md bg-gradient-to-br ${activeAvatar.color} flex items-center justify-center text-white font-bold text-[8px]`}>
                {activeAvatar.title[0]}
              </div>
              <span>Lvl {profile.level} {profile.name}</span>
            </div>
          )}

          {/* Quick Gold Wallet counter */}
          <div className="px-3 py-2 bg-amber-50 text-amber-800 border border-amber-100 rounded-xl flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{profile.gold} Gold</span>
          </div>
        </div>
      </header>

      {/* Primary Viewport Main content tabs */}
      <main className="pt-6">
        {activeTab === "dashboard" ? (
          <Dashboard 
            profile={profile} 
            questsList={quests} 
            onStartQuest={handleStartQuest} 
            onQuestCreated={handleQuestCreated}
            onResetProfile={handleResetProfile}
            onDeleteCustomQuest={handleDeleteCustomQuest}
          />
        ) : (
          <Shop profile={profile} onPurchase={handleUpdateProfile} />
        )}
      </main>

      {/* Bottom Floating Hub bar */}
      <nav id="bottom-navigation-hub" className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md rounded-2xl px-6 py-3 border border-slate-800/80 shadow-2xl flex items-center gap-6 z-50">
        <button
          onClick={() => {
            setActiveTab("dashboard");
            sounds.playCoin();
          }}
          className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
            activeTab === "dashboard" ? "text-indigo-405 scale-105 font-extrabold" : "text-slate-400 hover:text-white"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-wider">Cockpit</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("shop");
            sounds.playCoin();
          }}
          className={`flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
            activeTab === "shop" ? "text-indigo-405 scale-105 font-extrabold" : "text-slate-400 hover:text-white"
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-wider">Bazaar</span>
        </button>
      </nav>

    </div>
  );
}

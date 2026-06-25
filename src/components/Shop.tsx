/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { StudentProfile, ShopItem } from "../types";
import { ShieldAlert, Coins, Sparkles, Compass, Flame } from "lucide-react";
import { sounds } from "./SoundEffects";

interface ShopProps {
  profile: StudentProfile;
  onPurchase: (updatedProfile: StudentProfile) => void;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "item-geometry-shield",
    name: "Aegis of Geometry",
    description: "Saves one of your health hearts if you pick an incorrect answer, giving you another direct safe guess!",
    cost: 50,
    icon: "ShieldAlert",
    effectType: "shield",
    usageTip: "Auto-activates during challenges when you guess wrong."
  },
  {
    id: "item-gold-multiplier",
    name: "Rune of Double Bounty",
    description: "Multiplies coin rewards earned by 2 times on the next level challenge you complete!",
    cost: 40,
    icon: "Coins",
    effectType: "double_gold",
    usageTip: "Consume on a challenge screen to activate double reward."
  },
  {
    id: "item-ai-compass",
    name: "Compass of the Cosmos",
    description: "Unlocks an absolute deep tutoring instruction guidance from the AI mentor on any quest level.",
    cost: 65,
    icon: "Compass",
    effectType: "magic_hint",
    usageTip: "Enables complimentary AI mentor live chat hints."
  },
  {
    id: "item-xp-elixir",
    name: "Elixir of Wisdom",
    description: "Grants you a burst of +30 raw experience points instantly to help level up your character class!",
    cost: 80,
    icon: "Sparkles",
    effectType: "xp_boost",
    usageTip: "Consume instantly in the shop to gain XP raw points!"
  }
];

export const Shop: React.FC<ShopProps> = ({ profile, onPurchase }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldAlert": return <ShieldAlert className="w-6 h-6 text-cyan-500" />;
      case "Coins": return <Coins className="w-6 h-6 text-amber-500" />;
      case "Compass": return <Compass className="w-6 h-6 text-rose-500" />;
      case "Sparkles": return <Sparkles className="w-6 h-6 text-violet-500" />;
      default: return <Flame className="w-6 h-6" />;
    }
  };

  const handleBuy = (item: ShopItem) => {
    if (profile.gold < item.cost) {
      sounds.playFailure();
      return;
    }

    sounds.playBuy();

    let updatedInventory = [...profile.inventory];
    let updatedGold = profile.gold - item.cost;
    let updatedXp = profile.xp;
    let updatedLevel = profile.level;

    // If it's an immediate XP potion, apply instantly!
    if (item.effectType === "xp_boost") {
      updatedXp += 35;
      // Level calculations: every 100 XP is a level
      const newLevel = Math.floor(updatedXp / 100) + 1;
      if (newLevel > updatedLevel) {
        updatedLevel = newLevel;
        setTimeout(() => sounds.playLevelUp(), 400);
      }
    } else {
      updatedInventory.push(item.id);
    }

    const updatedProfile: StudentProfile = {
      ...profile,
      gold: updatedGold,
      inventory: updatedInventory,
      xp: updatedXp,
      level: updatedLevel
    };

    onPurchase(updatedProfile);
  };

  // Count occurrences of items in inventory
  const getItemCount = (itemId: string) => {
    return profile.inventory.filter(id => id === itemId).length;
  };

  return (
    <div id="shop-container-screen" className="max-w-4xl mx-auto px-4 py-6 animate-fade-in">
      {/* Shop Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div>
          <span className="bg-white/20 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
            The Merchant's Bazaar
          </span>
          <h1 className="text-3xl font-extrabold mt-2 tracking-tight">
            Magical Reward Shop
          </h1>
          <p className="text-sm opacity-90 mt-1 max-w-md">
            Exchange your gold earned from maths challenges to buy power-ups, shields, and mystical tutor support items!
          </p>
        </div>
        
        {/* Gold Counter */}
        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl flex items-center gap-3 border border-white/20">
          <Coins className="w-8 h-8 text-amber-200 animate-pulse" />
          <div>
            <div className="text-[10px] font-bold text-amber-200 uppercase tracking-wide">
              Your Wallet
            </div>
            <div className="text-2xl font-black">{profile.gold} <span className="text-sm font-semibold">Coins</span></div>
          </div>
        </div>
      </div>

      {/* Shop Grid */}
      <h2 className="text-lg font-bold text-slate-800 mb-4 px-1">Available Artifacts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SHOP_ITEMS.map((item) => {
          const count = getItemCount(item.id);
          const canAfford = profile.gold >= item.cost;

          return (
            <div 
              key={item.id}
              className="bg-white rounded-2xl border border-slate-100 hover:border-amber-200 p-5 shadow-sm hover:shadow-md transition-all flex gap-4"
            >
              {/* Item Icon Badge */}
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                {getIcon(item.icon)}
              </div>

              {/* Item Info */}
              <div className="flex-grow flex flex-col">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-snug">{item.name}</h3>
                    <span className="text-[10px] text-slate-400 font-medium">EFFECT: {item.usageTip}</span>
                  </div>
                  {count > 0 && (
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">
                      Owned: {count}
                    </span>
                  )}
                </div>

                <p className="text-slate-600 text-xs leading-relaxed mt-2 flex-grow">
                  {item.description}
                </p>

                {/* Buy Section */}
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                    <Coins className="w-4 h-4 text-amber-500" />
                    <span>{item.cost}</span>
                  </div>

                  <button
                    onClick={() => handleBuy(item)}
                    disabled={!canAfford}
                    className={`px-4 py-2 font-bold text-xs rounded-xl transition-all ${
                      canAfford
                        ? "bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-200"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {item.effectType === "xp_boost" ? "Consume (+35 XP)" : "Assemble Artifact"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

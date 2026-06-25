/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quest } from "../types";

export const PREBUILT_QUESTS: Quest[] = [
  {
    id: "prebuilt-space-addition",
    title: "The Stellar Energy Crystals",
    description: "Navigate through the asteroid belt of Sector 7 and help Captain Luna charge the hyperdrive engines using solar calculations!",
    topic: "addition_subtraction",
    categoryLabel: "Star Fueler",
    grade: 3,
    theme: "outer_space",
    totalXp: 150,
    totalGold: 200,
    isCustom: false,
    challenges: [
      {
        id: "space-1",
        levelNumber: 1,
        title: "Fuel Cell Calibration",
        narrativeBefore: "Captain Luna welcomes you aboard the Odyssey! 'We're preparing to launch, but our solar cells are out of sync. To warm up the primary engine, we need to balance the power pods.'",
        question: "Engine Pod A has 45 units of solar fuel. Engine Pod B has 78 units. If the engine requires at least 120 units to start, how many units do we have in total?",
        options: ["113 units", "123 units", "133 units", "103 units"],
        correctOptionIndex: 1, // 123 units
        hintText: "Add 45 and 78. You can split them: 40 + 70 = 110, and 5 + 8 = 13. Then add those together!",
        narrativeSuccess: "Excellent job! The power pods hum to life. A glowing blue stream of raw solar fuel pulses into the hyperdrive engines as Captain Luna cheers!",
        narrativeFailure: "Oh no! The sparks fizzle out. Let's double check our calculations so we don't blow a fuse.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "space-2",
        levelNumber: 2,
        title: "Asteroid Field Navigation",
        narrativeBefore: "We've entered the Sector 7 orbit, but a cluster of glowing floating rocks is blocking the main path. Luna turns the wheel. 'We've scanned two large clusters ahead!'",
        question: "The sensor shows 142 red meteorites and 89 blue meteorites. How many more red meteorites are there than blue meteorites?",
        options: ["43 meteorites", "51 meteorites", "53 meteorites", "63 meteorites"],
        correctOptionIndex: 2, // 53 meteorites
        hintText: "This is subtraction. Subtract 89 from 142. Think: 142 minus 80 is 62, then minus 9 is...?",
        narrativeSuccess: "With laser precision, Captain Luna fires the plasma beams to vaporize exactly the overlapping meteorites. The ship glides safely through!",
        narrativeFailure: "Warning! A minor asteroid scrapes the outer shields. We need to recalculate the distance difference immediately!",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "space-3",
        levelNumber: 3,
        title: "Alien Trading Post",
        narrativeBefore: "A friendly, multi-eyed merchant named Jax flags down our ship. 'Greetings travelers! I have star-maps pointing to the legendary Golden Nebula, but they will cost you energy batteries.'",
        question: "Jax wants 250 energy batteries. You currently have 165 batteries in your cargo. How many more batteries do you need to find to buy the nebula maps?",
        options: ["85 batteries", "95 batteries", "75 batteries", "105 batteries"],
        correctOptionIndex: 0, // 85 batteries
        hintText: "Subtract your current 165 batteries from the requested 250. 250 - 165 = ?",
        narrativeSuccess: "Jax smiles, his eyes blinking in sequence. 'A perfect transaction! Here are the coordinates to the Golden Nebula, and a fresh solar container.' You store the precious coordinates.",
        narrativeFailure: "Jax shakes his head. 'No shortcuts in trading, space explorers! My calculations are precise. Please recount your cargo.'",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "space-4",
        levelNumber: 4,
        title: "Astro-Shield Overload",
        narrativeBefore: "Suddenly, cosmic solar flares erupt around the Golden Nebula! 'Deploying primary and backup electromagnetic barriers!' shouts Luna. We must divide our battery energy to activate both shields.",
        question: "The primary shield requires 312 gigawatts of energy. The backup shield gets activated by adding 185 extra gigawatts. How much power does the backup shield need in total?",
        options: ["497 gigawatts", "507 gigawatts", "487 gigawatts", "517 gigawatts"],
        correctOptionIndex: 0, // 497 gigawatts
        hintText: "Add 312 and 185 together. Do 300 + 100 = 400, then 12 + 85 = 97.",
        narrativeSuccess: "Perfect logic! A shimmering gold sphere envelops the ship just as the solar flares wash over us harmlessly.",
        narrativeFailure: "The shields flicker and fail! Recalibrate the total shield parameters before the next wave hits!",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "space-5",
        levelNumber: 5,
        title: "Crystalline Engine Boost",
        narrativeBefore: "The hyperdrive is ready to engage, but we must input the final resonance sequence. Capt Luna slides open the power panel. 'One final calculation to jump into hyperspace!'",
        question: "If we join 560 units of light energy with another 440 units, but lose 150 units to heat dissipation, what is our final active boost power?",
        options: ["750 units", "850 units", "950 units", "1000 units"],
        correctOptionIndex: 1, // 850 units
        hintText: "Do this in two steps: First, add 560 and 440. Then, subtract 150 from that sum.",
        narrativeSuccess: "The engine lets out a magnificent chime! The stars outside stretch into bright streaks of light as the Odyssey vaults forward at supersonic speeds! Quest Complete!",
        narrativeFailure: "The system triggers a security lock. Let's carefully trace the addition and subtraction steps again.",
        xpReward: 30,
        goldReward: 40
      }
    ]
  },
  {
    id: "prebuilt-fantasy-multiplication",
    title: "The Wizard's Arcane Bakery",
    description: "Help Alistair the Apprentice bake legendary pastry potions for the Fairy Festival using magical arrays and multiplier charms!",
    topic: "multiplication_division",
    categoryLabel: "Pastry Mage",
    grade: 4,
    theme: "fantasy_realm",
    totalXp: 150,
    totalGold: 200,
    isCustom: false,
    challenges: [
      {
        id: "fantasy-1",
        levelNumber: 1,
        title: "Chrono-Croissant Trays",
        narrativeBefore: "Alistair is surrounded by sacks of glowing flour. 'The Fairy Queen ordered Chrono-Croissants that make you run as fast as wind! But I must align them in perfect rows on my baking trays to bake them evenly.'",
        question: "Alistair lays out 6 trays. Each tray can hold exactly 8 Chrono-Croissants. How many magical pastries can he bake in total?",
        options: ["42 croissants", "48 croissants", "54 croissants", "40 croissants"],
        correctOptionIndex: 1, // 48 croissants
        hintText: "This is basic multiplication. 6 trays multiplied by 8 croissants per tray is 6 x 8.",
        narrativeSuccess: "Splendid! Alistair taps his wand. Golden light wraps around the trays, and the delicious aroma of magical butter fills the air!",
        narrativeFailure: "Oh dear, some pastries are overlapping and burning! Recalculate the rows and columns.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "fantasy-2",
        levelNumber: 2,
        title: "Pixie Dust Ratio",
        narrativeBefore: "Next up is the Pixie Dust sprinkles. 'For each batch of moon-cakes, I need pixie dust from my magic jars,' Alistair explains. 'But pixie dust is very strong!'",
        question: "Alistair has 4 jars of gold pixie dust. Each jar contains enough sparkles for 12 moon-cakes. How many cakes can he spice in total?",
        options: ["36 moon-cakes", "44 moon-cakes", "48 moon-cakes", "52 moon-cakes"],
        correctOptionIndex: 2, // 48 moon-cakes
        hintText: "Multiply the number of jars (4) by the moon-cakes per jar (12). 4 x 12 = ?",
        narrativeSuccess: "Magnificent! A swirling vortex of shiny gold dust showers over the moon-cakes, making them flap temporary edible wings!",
        narrativeFailure: "Whoops! The magic is too weak. Let's make sure we count our multiplier accurately.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "fantasy-3",
        levelNumber: 3,
        title: "Sharing the Mana-Muffins",
        narrativeBefore: "A family of hungry woodland gnomes knocks on the bakery door. Alistair wants to serve them Mana-Muffins, but he must divide them equally so they don't fight!",
        question: "Alistair has a basket of 36 blueberry mana-muffins. If there are 4 gnomes, how many muffins does each gnome receive?",
        options: ["8 muffins", "9 muffins", "12 muffins", "6 muffins"],
        correctOptionIndex: 1, // 9 muffins
        hintText: "Time for division! Divide 36 muffins equally among 4 gnomes. What multiplied by 4 equals 36?",
        narrativeSuccess: "The gnomes cheer and bow. 'Thank you, Pastry Mage!' They happily chew their muffins, filling their mana reserves with happy sparkles.",
        narrativeFailure: "One of the gnomes starts arguing because the muffins aren't parted evenly! Let's divide 36 by 4 again.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "fantasy-4",
        levelNumber: 4,
        title: "The Great Cauldron Multiplier",
        narrativeBefore: "The massive festival cauldron is used to duplicate the legendary Phoenix Pies. Alistair loads the ingredients. 'The cauldron takes a starter pie and multiplies it!'",
        question: "If Alistair puts in 15 initial Phoenix Pies, and the cauldron multiplies them by 5 times, how many Phoenix Pies will emerge?",
        options: ["65 pies", "70 pies", "75 pies", "80 pies"],
        correctOptionIndex: 2, // 75 pies
        hintText: "Calculate 15 times 5. (10 x 5) + (5 x 5) = 50 + 25 = ?",
        narrativeSuccess: "Boom! A massive, harmless puff of strawberry smoke erupts, leaving behind 75 steaming pies with golden crusts resembling wings!",
        narrativeFailure: "Cough, cough! The smoke is grey and the duplication fails. Let's adjust the cauldron multiplication index.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "fantasy-5",
        levelNumber: 5,
        title: "Fairy Festival Feast",
        narrativeBefore: "The Fairy Queen arrives with her entourage of 6 pixie captains. They want to load their delivery bags to fly back to the grand forest stage.",
        question: "If we have 120 total sweets, and we divide them equally among 6 pixie captains, how many sweets does each captain carry?",
        options: ["15 sweets", "20 sweets", "25 sweets", "30 sweets"],
        correctOptionIndex: 1, // 20 sweets
        hintText: "Divide 120 by 6. Think: What is 12 divided by 6, then add a zero at the end!",
        narrativeSuccess: "Amazing! The Fairy Queen presents you and Alistair with the Silver Whisk badge as magic sparklers fill the sky. You have saved the festival! Campaign Completed!",
        narrativeFailure: "The baskets are uneven and the fairies are tilting. Recalculate 120 divided by 6.",
        xpReward: 30,
        goldReward: 40
      }
    ]
  },
  {
    id: "prebuilt-agent-fractions",
    title: "Mission: Decimal Decryption",
    description: "Infiltrate the Cipher Network and decrypt confidential agent codes using fractional pieces and decimal coordinates!",
    topic: "fractions_decimals",
    categoryLabel: "Cipher Agent",
    grade: 5,
    theme: "secret_agent",
    totalXp: 150,
    totalGold: 200,
    isCustom: false,
    challenges: [
      {
        id: "agent-1",
        levelNumber: 1,
        title: "Laser Grid Disabler",
        narrativeBefore: "Agent Orion hands you your earpiece. 'We are looking at the vault's laser-grid. To pass, we must dial down the frequency array. It operates on fraction slots.'",
        question: "The central laser relies on 3/4 power, but the override command requires you to subtract 1/4 of the power. What fraction of power will remain?",
        options: ["4/8", "2/4 (which is 1/2)", "1/4", "3/8"],
        correctOptionIndex: 1, // 2/4 (1/2)
        hintText: "Subtract the numerators since the denominators represent the same unit: 3/4 - 1/4 = 2/4. What is 2/4 when simplified?",
        narrativeSuccess: "Click! The red lasers dim and sink into the floor, leaving a clear path to the vault elevator.",
        narrativeFailure: "BEEP BEEP! Alarms begin to ring softly. Wrong frequency! We need to subtract the denominators correctly.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "agent-2",
        levelNumber: 2,
        title: "Hard Drive Decryption",
        narrativeBefore: "You log into the terminal. Orion watches the door. 'The hacker used fractional blocks to lock the blueprints. Find the equivalent fraction to unlock the storage module!'",
        question: "Which of the following fractions is equivalent to (equal to) 3/5?",
        options: ["6/10", "4/6", "9/12", "5/3"],
        correctOptionIndex: 0, // 6/10
        hintText: "To find an equivalent fraction, multiply the top (numerator) and bottom (denominator) by the same number. What is 3 times 2, and 5 times 2?",
        narrativeSuccess: "Access Granted! Blue progress bars sweep across the screen as files decrypt into crystal-clear vector schematics.",
        narrativeFailure: "Access Denied! Intruders detected. Let's try to multiply both the top and bottom by 2 carefully.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "agent-3",
        levelNumber: 3,
        title: "Spy Gadget Battery",
        narrativeBefore: "Orion's high-tech grapple pistol has a digital screen. 'We need at least 0.75 percentage of the charge to climb the clock tower,' he whispers. 'But it shows charge in decimals!'",
        question: "The power indicator shows 0.8 charge. Is 0.8 charge greater than or less than the required 0.75?",
        options: ["Less than", "Greater than", "Exactly equal", "It is zero"],
        correctOptionIndex: 1, // Greater than
        hintText: "Compare 0.80 and 0.75. Since 8 tenths is larger than 7 tenths, 0.8 has a greater value than 0.75.",
        narrativeSuccess: "'Perfect, we have plenty of juice!' Orion fires the grapple hook, reeling us up to the clock tower ledge silently.",
        narrativeFailure: "You misjudged the battery reading! Let's carefully compare the tenths place.",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "agent-4",
        levelNumber: 4,
        title: "Decryption Key Lock",
        narrativeBefore: "You reach the main mainframe. The vault security asks you to solve a decimal addition code to unlock the core drive.",
        question: "Solve: 1.45 + 2.3",
        options: ["3.48", "3.75", "1.75", "3.78"],
        correctOptionIndex: 1, // 3.75
        hintText: "Align the decimal points when adding: 1.45 + 2.30. Adding tenths gives 4 + 3 = 7, and hundredths gives 5 + 0 = 5.",
        narrativeSuccess: "The steel plates recede. The central server disk begins spinning, dropping the classified prototype right into our bag!",
        narrativeFailure: "Erroneous inputs. Code locked. Make sure to align the decimal places properly!",
        xpReward: 30,
        goldReward: 40
      },
      {
        id: "agent-5",
        levelNumber: 5,
        title: "Helicopter Extraction Coords",
        narrativeBefore: "Guards are closing in! You and Orion scramble onto the helipad. The radio crackles through static: 'This is Eagle One! We need your fractional location grid!'",
        question: "Eagle One asks if you are in grid sector 5/8. Your GPS displays 0.625. Are these at the same location?",
        options: ["Yes, 5 divided by 8 is 0.625", "No, 5/8 is 0.5", "No, we are lost", "Yes, 5/8 is 5.8"],
        correctOptionIndex: 0, // Yes
        hintText: "Convert the fraction 5/8 into a decimal. Divide 5 by 8: 5.000 / 8 = 0.625.",
        narrativeSuccess: "The searchlight cuts through the rain. Eagle One descends, reels you up, and banks away safely into the sunrise! Quest Completed!",
        narrativeFailure: "The helicopter is hovering in the wrong place! Let's convert 5/8 into decimals carefully.",
        xpReward: 30,
        goldReward: 40
      }
    ]
  }
];

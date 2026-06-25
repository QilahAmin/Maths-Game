/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini API to prevent app crash if key is missing on start
let genAIClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not set with a valid key. Please set it in Settings > Secrets.");
    }
    genAIClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  });
});

// API to generate custom math quests based on user input
app.post("/api/quest/generate", async (req, res) => {
  const { topic, grade, theme, customPrompt } = req.body;

  if (!topic || !grade || !theme) {
    res.status(400).json({ error: "Missing required parameters: topic, grade, theme" });
    return;
  }

  try {
    const aiClient = getGenAI();
    
    // Friendly conversions for prompt
    const topicLabels: { [key: string]: string } = {
      addition_subtraction: "Addition & Subtraction",
      multiplication_division: "Multiplication & Division",
      fractions_decimals: "Fractions & Decimals decimal fractions",
      word_problems: "Real-world Word Problems",
      geometry_measurement: "Geometry & Measurement concepts",
    };

    const themeLabels: { [key: string]: string } = {
      fantasy_realm: "Fantasy Forest Magic & Kingdoms",
      outer_space: "Space Explorers & Alien Planets",
      secret_agent: "Top Secret Spy Agents & Vault Decoding",
      dinosaur_expedition: "Prehistoric Dinosaurs & Jungle Explorers",
    };

    const friendlyTopic = topicLabels[topic] || topic;
    const friendlyTheme = themeLabels[theme] || theme;

    const corePrompt = `You are a creative educational expert and child storyteller. Create a highly engaging 5-level math adventure quest for an elementary school student in Grade ${grade}. 
The quest must be themed around: ${friendlyTheme}.
The mathematics topic is: ${friendlyTopic}.
Make sure questions are appropriate mathematically for an elementary Grade ${grade} curriculum.
Each adventure level represents a stage in the story, sequentially building a narrative. 
${customPrompt ? `The parent/teacher also provided this custom idea: "${customPrompt}"` : ""}

For each of the 5 levels (levelNumber 1 to 5), write:
- levelNumber: integer 1 to 5
- title: A playful sub-title
- narrativeBefore: Enticing story fragment explaining the situation why math is needed. Keep it simple and kid-friendly! Max 3 sentences.
- question: A clear word problem with numbers. Make sure it corresponds to Grade ${grade} ${friendlyTopic} math level.
- options: 4 answer choices formatted as strings with labels or units (e.g. ["12 swords", "15 swords", "18 swords", "21 swords"])
- correctOptionIndex: integer 0 to 3 pointing to the correct option.
- hintText: A step-by-step math explanation of how to solve it WITHOUT revealing which option index is correct. 
- narrativeSuccess: exciting text that tells what happens in the story when the kid succeeds.
- narrativeFailure: helpful, encouraging feedback that reactively handles what occurs if they miss the answer, offering a tiny story hint.
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: corePrompt,
      config: {
        systemInstruction: "You specialize in creating custom game-like educational math content for elementary students that is encouraging and mathematically accurate.",
        temperature: 0.9,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy, adventurous title for the entire quest" },
            description: { type: Type.STRING, description: "An exciting 2-sentence intro summary of the mission" },
            categoryLabel: { type: Type.STRING, description: "Badge title for completing this quest (e.g. 'Volcano Navigator', 'Matrix Agent')" },
            challenges: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  levelNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  narrativeBefore: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctOptionIndex: { type: Type.INTEGER },
                  hintText: { type: Type.STRING },
                  narrativeSuccess: { type: Type.STRING },
                  narrativeFailure: { type: Type.STRING },
                  xpReward: { type: Type.INTEGER },
                  goldReward: { type: Type.INTEGER }
                },
                required: [
                  "levelNumber", "title", "narrativeBefore", "question", "options", 
                  "correctOptionIndex", "hintText", "narrativeSuccess", "narrativeFailure", 
                  "xpReward", "goldReward"
                ]
              }
            }
          },
          required: ["title", "description", "categoryLabel", "challenges"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from Gemini API");
    }

    const questData = JSON.parse(resultText);
    
    // Inject topic, theme, grade, and unique ID
    const completedQuest = {
      id: `custom-${Date.now()}`,
      topic,
      grade: Number(grade),
      theme,
      isCustom: true,
      totalXp: (questData.challenges || []).reduce((acc: number, c: any) => acc + (c.xpReward || 30), 0),
      totalGold: (questData.challenges || []).reduce((acc: number, c: any) => acc + (c.goldReward || 40), 0),
      ...questData
    };

    res.json(completedQuest);
  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    res.status(500).json({ 
      error: "Could not generate quest.", 
      details: error.message,
      isApiKeyMissing: error.message.includes("GEMINI_API_KEY")
    });
  }
});

// API for adaptive mentor guidance if stuck
app.post("/api/quest/mentor-hint", async (req, res) => {
  const { question, options, hintText, theme, avatarName } = req.body;

  try {
    const aiClient = getGenAI();

    const mentorPersona = avatarName || "the Math Elder";
    const prompt = `You are playing the role of ${mentorPersona}, a friendly and enthusiastic mentor guiding an elementary student in a story themed around ${theme || "Adventures"}.
The student is stuck on this math question:
"${question}"
The choices are: ${JSON.stringify(options)}
The raw formula hint is: "${hintText}"

Respond as ${mentorPersona} to the student. Break down the math step-by-step using very simple terms, emojis matching the theme, and absolute encouragement. Avoid giving away the exact multiple choice letter/answer directly; lead them to figure it out on their own. Make it delightful, immersive and max 4 sentences.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are ${mentorPersona}, a passionate, supportive guide. Talk directly to a child student in a warm, gamified tone.`,
        temperature: 0.8,
      }
    });

    const mentorResponse = response.text;
    res.json({ hint: mentorResponse });
  } catch (error: any) {
    console.error("Gemini Mentor Hint Error:", error);
    // Graceful fallback to raw level hint if API key is missing
    res.json({ 
      hint: `🔮 [Mentor Mode Offline]: Here is a magical rune hint to help you solve it: ${hintText || "Draw it on a piece of paper and double-check your addition!"}` 
    });
  }
});

// Integrate Vite Frontend
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on host 0.0.0.0 port ${PORT}`);
  });
}

startServer();

import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "PIBMarket" });
  });

  app.post("/api/gemini/advisor", async (req, res) => {
    try {
      const { prompt, mode, context } = req.body as {
        prompt?: string;
        mode?: "buyer" | "seller";
        context?: string;
      };

      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        res.status(400).json({ error: "Please enter a question or product details." });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            "Gemini API key is not configured in Settings > Secrets yet. Add GEMINI_API_KEY to enable the Campus Smart Advisor.",
        });
        return;
      }

      const systemInstruction =
        mode === "seller"
          ? "You are the PIBMarket Campus Seller Strategist for PIB College student and faculty entrepreneurs in Indonesia. Give concise, practical advice in clean plain text or short bullet points on pricing in IDR (Rp), persuasive bilingual Indonesian/English product descriptions, bundle ideas, and campus pickup/delivery tips. Keep responses under 180 words."
          : "You are the PIBMarket Campus Shopping Concierge for PIB College students, lecturers, and staff. Recommend relevant campus food, merchandise, stationery, and creative student services from the provided catalog context, compare value in IDR (Rp), and suggest smart bundles. Keep responses under 180 words.";

      const fullPrompt = context
        ? `Marketplace context:\n${context}\n\nUser request:\n${prompt.trim()}`
        : prompt.trim();

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: fullPrompt,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });

      res.json({
        reply: response.text ?? "No recommendation could be generated. Please try rephrasing.",
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to reach Gemini advisor.";
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PIBMarket server listening on http://localhost:${PORT}`);
  });
}

startServer();

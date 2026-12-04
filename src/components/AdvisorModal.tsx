import React, { useState } from "react";
import { Loader2, Send, Sparkles, X } from "lucide-react";
import type { MarketplaceItem } from "../types/marketplace";

interface AdvisorModalProps {
  open: boolean;
  initialMode: "buyer" | "seller";
  listings: MarketplaceItem[];
  onClose: () => void;
}

export const AdvisorModal: React.FC<AdvisorModalProps> = ({
  open,
  initialMode,
  listings,
  onClose,
}) => {
  const [mode, setMode] = useState<"buyer" | "seller">(initialMode);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const presets =
    mode === "buyer"
      ? [
          "Recommend a gift bundle under Rp100.000 for a PIB classmate",
          "Which creative service should I book for my student club event?",
        ]
      : [
          "Suggest a pricing & bundle strategy for homemade brownies on campus",
          "Write a bilingual product pitch for a new student tote bag drop",
        ];

  const handleAsk = async (textToAsk: string) => {
    const cleaned = textToAsk.trim();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setReply(null);

    try {
      const catalogSummary = listings
        .slice(0, 10)
        .map((l) => `${l.name} (${l.sellerName}, Rp${l.price}, ${l.kind})`)
        .join("; ");

      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: cleaned,
          mode,
          context: catalogSummary,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Unable to reach Campus Advisor.");
      } else {
        setReply(data.reply ?? "");
      }
    } catch {
      setError("Network error while contacting Campus Advisor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-3xl border border-[#EDE5FF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-gradient-to-r from-[#301078] to-[#4B20DF] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#FFB500]" />
            <div>
              <h2 className="font-bold text-base">PIBMarket Smart Advisor</h2>
              <p className="text-[11px] text-white/75">
                Deep campus shopping & seller strategy assistant
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close advisor"
            className="p-1.5 rounded-full hover:bg-white/15"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F9F7FF] rounded-xl border border-[#EDE5FF]">
            <button
              type="button"
              onClick={() => setMode("buyer")}
              className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
                mode === "buyer" ? "bg-[#4B20DF] text-white" : "text-[#77718F]"
              }`}
            >
              Shopping Concierge
            </button>
            <button
              type="button"
              onClick={() => setMode("seller")}
              className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
                mode === "seller" ? "bg-[#4B20DF] text-white" : "text-[#77718F]"
              }`}
            >
              Seller Strategist
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-[#77718F]">Quick Prompts</div>
            <div className="flex flex-col gap-1.5">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPrompt(p);
                    handleAsk(p);
                  }}
                  className="text-left px-3.5 py-2 rounded-xl bg-[#F9F7FF] hover:bg-[#EDE5FF] text-xs font-semibold text-[#301078] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk(prompt);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                mode === "buyer"
                  ? "Ask for gift bundles, snacks, or student services..."
                  : "Ask for pricing strategy, promos, or descriptions..."
              }
              className="flex-1 h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="min-h-[44px] px-4 rounded-xl bg-[#4B20DF] hover:bg-[#301078] disabled:bg-[#EDE5FF] text-white font-bold text-xs inline-flex items-center gap-1.5"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Ask</span>
            </button>
          </form>

          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          {reply && (
            <div className="p-4 rounded-2xl bg-[#F9F7FF] border border-[#EDE5FF] text-xs sm:text-sm text-[#25232D] leading-relaxed whitespace-pre-line max-h-60 overflow-y-auto">
              {reply}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

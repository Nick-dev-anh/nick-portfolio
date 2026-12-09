"use client";

import React, { useMemo, useState } from "react";
import {
  Database,
  FileText,
  Layers,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sliders,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface KnowledgeChunk {
  id: string;
  index: number;
  text: string;
  topic: "returns" | "shipping" | "api";
  score: number;
}

interface PresetQuestion {
  id: "returns" | "shipping" | "api";
  labelEn: string;
  labelFa: string;
  queryEn: string;
  queryFa: string;
}

const KNOWLEDGE_BASE_SECTIONS: {
  topic: "returns" | "shipping" | "api";
  text: string;
}[] = [
  {
    topic: "returns",
    text: "Return & Refund Policy: Customers may return hardware products within 30 calendar days of delivery via the self-service RMA portal. Unopened items receive a 100% refund to the original payment method within 5 to 7 business days. Opened electronics incur a 15% inspection and restocking fee unless the unit is defective on arrival.",
  },
  {
    topic: "shipping",
    text: "Shipping & Escalation SLA: Standard ground shipping completes within 3 to 5 business days, while Express Air guarantees 24-hour dispatch. If a shipment experiences a carrier or customs delay exceeding 48 hours past the estimated window, support agents must escalate to Tier-2 Logistics using a SHIP-ESC priority ticket.",
  },
  {
    topic: "api",
    text: "API Authentication & Rate Limits: All production endpoints require an OAuth 2.0 Bearer JWT token in the Authorization header with a 15-minute TTL. Service accounts must rotate X-API-Key credentials every 90 days. Traffic is governed by a sliding window rate limit of 120 requests per minute, returning HTTP 429 with a Retry-After header when exceeded.",
  },
];

const PRESET_QUESTIONS: PresetQuestion[] = [
  {
    id: "returns",
    labelEn: "Return Policy",
    labelFa: "قوانین مرجوعی",
    queryEn: "What is the return window and restocking fee for opened hardware?",
    queryFa: "بازه مرجوعی و کارمزد بازگرداندن سخت‌افزار بازشده چقدر است؟",
  },
  {
    id: "shipping",
    labelEn: "Shipping Escalation",
    labelFa: "تاخیر و ارجاع ارسال",
    queryEn: "When should a delayed shipment be escalated to Tier-2 Logistics?",
    queryFa: "چه زمانی باید ارسال تاخیردار به تیم لجستیک سطح ۲ ارجاع شود؟",
  },
  {
    id: "api",
    labelEn: "API Authentication",
    labelFa: "احراز هویت API",
    queryEn: "How do OAuth JWT tokens and API rate limits work in production?",
    queryFa: "توکن‌های OAuth JWT و محدودیت نرخ درخواست API چگونه کار می‌کنند؟",
  },
];

const TOPIC_KEYWORDS: Record<"returns" | "shipping" | "api", string[]> = {
  returns: [
    "return",
    "refund",
    "rma",
    "restock",
    "restocking",
    "fee",
    "opened",
    "hardware",
    "30",
    "defective",
    "مرجوعی",
    "بازگشت",
    "کارمزد",
    "سخت",
    "بازشده",
    "استرداد",
  ],
  shipping: [
    "ship",
    "shipping",
    "shipment",
    "delay",
    "delayed",
    "escalate",
    "escalation",
    "logistics",
    "tier-2",
    "carrier",
    "customs",
    "48",
    "express",
    "sla",
    "ارسال",
    "حمل",
    "تاخیر",
    "ارجاع",
    "لجستیک",
  ],
  api: [
    "api",
    "auth",
    "authentication",
    "oauth",
    "jwt",
    "token",
    "tokens",
    "bearer",
    "rate",
    "limit",
    "limits",
    "429",
    "key",
    "rotate",
    "ttl",
    "120",
    "احراز",
    "توکن",
    "نرخ",
    "محدودیت",
  ],
};

function chunkKnowledgeBase(chunkSize: number, overlap: number): Omit<KnowledgeChunk, "score">[] {
  const safeOverlap = Math.min(overlap, chunkSize - 30);
  const stride = Math.max(40, chunkSize - safeOverlap);
  const fullText = KNOWLEDGE_BASE_SECTIONS.map((s) => s.text).join(" ");

  const sectionOffsets = KNOWLEDGE_BASE_SECTIONS.reduce<
    { topic: "returns" | "shipping" | "api"; start: number; end: number }[]
  >((acc, section) => {
    const prevEnd = acc.length > 0 ? acc[acc.length - 1].end + 1 : 0;
    acc.push({
      topic: section.topic,
      start: prevEnd,
      end: prevEnd + section.text.length,
    });
    return acc;
  }, []);

  const chunks: Omit<KnowledgeChunk, "score">[] = [];
  let cursor = 0;
  let index = 0;

  while (cursor < fullText.length && index < 24) {
    const rawEnd = Math.min(fullText.length, cursor + chunkSize);
    const slice = fullText.slice(cursor, rawEnd).trim();
    if (slice.length > 0) {
      const midPoint = cursor + Math.floor(slice.length / 2);
      const matchedSection =
        sectionOffsets.find((s) => midPoint >= s.start && midPoint <= s.end) ??
        sectionOffsets[0];

      chunks.push({
        id: `chunk_${index}`,
        index,
        text: slice,
        topic: matchedSection.topic,
      });
      index += 1;
    }

    if (rawEnd >= fullText.length) {
      break;
    }
    cursor += stride;
  }

  return chunks;
}

function computeSimulatedCosine(queryText: string, chunkText: string, chunkTopic: "returns" | "shipping" | "api"): number {
  const normalizedQuery = queryText.toLowerCase().trim();
  if (!normalizedQuery) return 0.05;

  const queryTokens = normalizedQuery
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (queryTokens.length === 0) return 0.05;

  const lowerChunk = chunkText.toLowerCase();
  let directHits = 0;
  for (const token of queryTokens) {
    if (lowerChunk.includes(token)) {
      directHits += 1;
    }
  }

  const topicKeys = TOPIC_KEYWORDS[chunkTopic];
  let semanticHits = 0;
  for (const token of queryTokens) {
    if (topicKeys.some((k) => k.includes(token) || token.includes(k))) {
      semanticHits += 1;
    }
  }

  if (directHits === 0 && semanticHits === 0) {
    // Deterministic low noise floor for out-of-domain queries
    const charSum = queryTokens.reduce((acc, t) => acc + t.charCodeAt(0), 0);
    return Number((0.08 + ((charSum % 9) / 100)).toFixed(2));
  }

  const directRatio = directHits / Math.max(1, Math.min(queryTokens.length, 6));
  const semanticRatio = semanticHits / Math.max(1, Math.min(queryTokens.length, 5));
  const rawScore = 0.34 + directRatio * 0.38 + semanticRatio * 0.23;

  return Number(Math.min(0.95, Math.max(0.12, rawScore)).toFixed(2));
}

export function RagPipelineVisualizer() {
  const { language } = useLanguage();
  const isFa = language === "fa";

  const [chunkSize, setChunkSize] = useState<number>(240);
  const [overlap, setOverlap] = useState<number>(40);
  const [topK, setTopK] = useState<number>(2);
  const [activePreset, setActivePreset] = useState<"returns" | "shipping" | "api" | "custom">("returns");
  const [queryText, setQueryText] = useState<string>(PRESET_QUESTIONS[0].queryEn);

  const effectiveOverlap = Math.min(overlap, chunkSize - 30);

  const handleSelectPreset = (preset: PresetQuestion) => {
    setActivePreset(preset.id);
    setQueryText(isFa ? preset.queryFa : preset.queryEn);
  };

  const { chunks, topChunkIds, maxScore, isGrounded } = useMemo(() => {
    const rawChunks = chunkKnowledgeBase(chunkSize, effectiveOverlap);
    const scored: KnowledgeChunk[] = rawChunks.map((c) => ({
      ...c,
      score: computeSimulatedCosine(queryText, c.text, c.topic),
    }));

    const sorted = [...scored].sort((a, b) => b.score - a.score);
    const threshold = 0.35;
    const selected = sorted.filter((c) => c.score >= threshold).slice(0, topK);
    const topScore = sorted.length > 0 ? sorted[0].score : 0;

    return {
      chunks: scored,
      topChunkIds: new Set(selected.map((c) => c.id)),
      maxScore: topScore,
      isGrounded: selected.length > 0 && topScore >= threshold,
    };
  }, [chunkSize, effectiveOverlap, topK, queryText]);

  const topChunks = useMemo(
    () => chunks.filter((c) => topChunkIds.has(c.id)).sort((a, b) => b.score - a.score),
    [chunks, topChunkIds]
  );

  const generatedAnswer = useMemo(() => {
    if (!isGrounded || topChunks.length === 0) {
      return isFa
        ? `پاسخ ایمن (Refusal): بیشینه شباهت کسینوسی بازیابی‌شده (${maxScore.toFixed(
            2
          )}) کمتر از آستانه اطمینان (0.35) است. برای جلوگیری از توهم (Hallucination)، مدل از تولید پاسخ خارج از اسناد خودداری کرد.`
        : `Safe Refusal: Maximum retrieved cosine similarity (${maxScore.toFixed(
            2
          )}) fell below the 0.35 grounding threshold. Per system guardrail, Gemini refuses to speculate outside the indexed ChromaDB context.`;
    }

    const primaryTopic = topChunks[0].topic;
    const citations = topChunks.map((c) => `[Source: ${c.id}]`).join(" ");

    if (primaryTopic === "returns") {
      return isFa
        ? `مشتریان می‌توانند محصولات سخت‌افزاری را تا ۳۰ روز پس از تحویل از طریق پورتال RMA مرجوع کنند. کالاهای بازنشده ۱۰۰٪ بازپرداخت می‌شوند و سخت‌افزارهای بازشده (در صورت سالم بودن) شامل ۱۵٪ کارمزد بازرسی و انبارداری هستند. ${citations}`
        : `Hardware products can be returned within 30 calendar days via the self-service RMA portal. Unopened items receive a full 100% refund within 5–7 business days, whereas opened non-defective electronics incur a 15% inspection and restocking fee. ${citations}`;
    }

    if (primaryTopic === "shipping") {
      return isFa
        ? `ارسال استاندارد ۳ تا ۵ روز کاری و ارسال اکسپرس ۲۴ ساعته است. در صورتی که تاخیر گمرک یا شرکت حمل از ۴۸ ساعت فراتر رود، تیکت اولویت‌دار SHIP-ESC برای تیم لجستیک سطح ۲ ثبت می‌شود. ${citations}`
        : `Standard shipping takes 3–5 business days (24h dispatch for Express Air). Any carrier or customs delay exceeding 48 hours past the SLA window must be escalated to Tier-2 Logistics with a SHIP-ESC priority ticket. ${citations}`;
    }

    return isFa
      ? `تمامی درخواست‌های عملیاتی نیازمند توکن OAuth 2.0 Bearer JWT با عمر ۱۵ دقیقه هستند. کلیدهای X-API-Key هر ۹۰ روز چرخش می‌یابند و محدودیت نرخ درخواست ۱۲۰ درخواست در دقیقه (خطای HTTP 429) اعمال می‌شود. ${citations}`
      : `Production endpoints require an OAuth 2.0 Bearer JWT (15-minute TTL) in the Authorization header, with X-API-Key rotation every 90 days. Traffic is capped at 120 req/min via a sliding window, returning HTTP 429 + Retry-After when exceeded. ${citations}`;
  }, [isGrounded, topChunks, maxScore, isFa]);

  return (
    <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg shadow-slate-600/15 dark:shadow-2xl transition-colors">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-500/30 dark:border-obsidian-border">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center space-x-2 rtl:space-x-reverse">
            <Database className="w-5 h-5 text-emerald-700 dark:text-lime" />
            <span>
              {isFa
                ? "شبیه‌ساز تعاملی خط لوله RAG و بازیابی برداری"
                : "Interactive RAG Chunking & ChromaDB Retrieval Simulator"}
            </span>
          </h2>
          <p className="text-xs font-mono text-slate-700 dark:text-slate-muted mt-1 font-medium">
            {isFa
              ? "تنظیم زنده اندازه قطعه (Chunk Size)، همپوشانی (Overlap)، Top-K و بررسی محافظ ضدتوهم Gemini"
              : "Live RecursiveCharacterTextSplitter tuning, simulated ChromaDB cosine scoring & Gemini citation guardrails"}
          </p>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono bg-slate-950 text-white px-3 py-1.5 rounded-lg border border-slate-800">
          <Layers className="w-3.5 h-3.5 text-lime" />
          <span>{isFa ? "تعداد قطعات:" : "Total Chunks:"}</span>
          <span className="text-lime font-bold">{chunks.length}</span>
        </div>
      </div>

      {/* Parameter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Chunk Size Slider */}
        <div className="p-4 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300 flex items-center space-x-1.5 rtl:space-x-reverse">
              <Sliders className="w-3.5 h-3.5 text-lime" />
              <span>{isFa ? "اندازه قطعه (Chunk Size)" : "Chunk Size"}</span>
            </span>
            <span className="text-lime font-bold">{chunkSize} chars</span>
          </div>
          <input
            type="range"
            min={150}
            max={400}
            step={10}
            value={chunkSize}
            onChange={(e) => setChunkSize(Number(e.target.value))}
            aria-label="Chunk Size"
            className="w-full accent-[#39FF14] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>150</span>
            <span>{isFa ? "گام: " : "Stride: "}{Math.max(40, chunkSize - effectiveOverlap)}</span>
            <span>400</span>
          </div>
        </div>

        {/* Overlap Slider */}
        <div className="p-4 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300">{isFa ? "همپوشانی (Overlap)" : "Chunk Overlap"}</span>
            <span className="text-lime font-bold">{effectiveOverlap} chars</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={overlap}
            onChange={(e) => setOverlap(Number(e.target.value))}
            aria-label="Chunk Overlap"
            className="w-full accent-[#39FF14] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>0</span>
            <span>{Math.round((effectiveOverlap / chunkSize) * 100)}% overlap</span>
            <span>100</span>
          </div>
        </div>

        {/* Top-K Selector */}
        <div className="p-4 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-300">{isFa ? "تعداد بازیابی (Top-K)" : "Top-K Retrieval"}</span>
            <span className="text-lime font-bold">k = {topK}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[1, 2, 3].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setTopK(k)}
                className={`py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                  topK === k
                    ? "bg-lime/15 text-lime border-lime/60 ring-1 ring-lime/40"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:border-lime/40"
                }`}
              >
                Top-{k}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Presets & Query Input */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-muted">
            {isFa ? "پرسش‌های آماده و ورودی سفارشی:" : "Preset Queries & Custom Prompt:"}
          </span>
          <span className="text-[11px] font-mono text-slate-700 dark:text-slate-400">
            {isFa
              ? "نکته: عبارت نامرتبط تایپ کنید تا محافظ عدم توهم فعال شود"
              : "Tip: Type an off-topic query (e.g. 'pizza recipe') to trigger refusal guardrail"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESET_QUESTIONS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`p-3 rounded-xl border text-left rtl:text-right transition-all ${
                activePreset === preset.id
                  ? "bg-slate-950 text-white border-lime/60 ring-1 ring-lime/40"
                  : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-lime/40"
              }`}
            >
              <div className="text-xs font-mono font-bold text-lime">
                {isFa ? preset.labelFa : preset.labelEn}
              </div>
              <div className="text-[11px] text-slate-300 mt-1 line-clamp-1">
                {isFa ? preset.queryFa : preset.queryEn}
              </div>
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-lime absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryText}
            onChange={(e) => {
              setActivePreset("custom");
              setQueryText(e.target.value);
            }}
            placeholder={
              isFa
                ? "سوال خود را درباره اسناد سازمانی وارد کنید..."
                : "Ask a question against the indexed knowledge base..."
            }
            className="w-full rounded-xl bg-slate-950 text-white border border-slate-800 focus:border-lime/60 focus:outline-none py-3 pl-10 pr-4 rtl:pl-4 rtl:pr-10 text-sm font-mono placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Grounded Gemini Response + Hallucination Guardrail */}
      <div
        className={`rounded-xl p-5 border transition-colors space-y-3 ${
          isGrounded
            ? "bg-slate-950 text-white border-lime/50"
            : "bg-slate-950 text-white border-amber-500/60"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono font-bold">
            <Sparkles className={`w-4 h-4 ${isGrounded ? "text-lime" : "text-amber-400"}`} />
            <span>
              {isFa ? "خروجی تولیدی Gemini (مبتنی بر اسناد)" : "Gemini Grounded Synthesis"}
            </span>
          </div>

          <div
            className={`inline-flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${
              isGrounded
                ? "bg-lime/15 text-lime border-lime/40"
                : "bg-amber-500/15 text-amber-300 border-amber-500/40"
            }`}
          >
            {isGrounded ? (
              <ShieldCheck className="w-3.5 h-3.5" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5" />
            )}
            <span>
              {isGrounded
                ? isFa
                  ? "مستند به بافت بازیابی‌شده (Grounded)"
                  : "Grounded in retrieved context"
                : isFa
                  ? "بافت ناکافی ← رد پاسخ (Refusal)"
                  : "Insufficient context -> Refusal"}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-200">{generatedAnswer}</p>
      </div>

      {/* Live Chunked Vector Store Inspection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-slate-800 dark:text-slate-muted font-semibold">
          <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <FileText className="w-3.5 h-3.5 text-emerald-700 dark:text-lime" />
            <span>
              {isFa
                ? "شاخص برداری ChromaDB (شباهت کسینوسی زنده)"
                : "ChromaDB Vector Index (Live Cosine Similarity)"}
            </span>
          </span>
          <span>
            {isFa ? "بیشینه امتیاز:" : "Max Score:"}{" "}
            <strong className="text-slate-950 dark:text-lime">{maxScore.toFixed(2)}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {chunks.map((chunk) => {
            const isSelected = topChunkIds.has(chunk.id);
            return (
              <div
                key={chunk.id}
                className={`p-4 rounded-xl border transition-all bg-slate-950 text-white ${
                  isSelected
                    ? "border-lime/60 ring-1 ring-lime/30 shadow-md"
                    : "border-slate-800 opacity-65"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2 text-xs font-mono">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        isSelected
                          ? "bg-lime/15 text-lime border border-lime/40"
                          : "bg-slate-900 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {chunk.id}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] text-lime uppercase font-bold">
                        {isFa ? "انتخاب‌شده (Top-K)" : "Top-K Match"}
                      </span>
                    )}
                  </div>

                  <span
                    className={`font-bold ${
                      chunk.score >= 0.35 ? "text-lime" : "text-slate-400"
                    }`}
                  >
                    cos: {chunk.score.toFixed(2)}
                  </span>
                </div>

                {/* Cosine similarity progress bar */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mb-2.5">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isSelected ? "bg-lime" : "bg-slate-600"
                    }`}
                    style={{ width: `${Math.round(chunk.score * 100)}%` }}
                  />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {chunk.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

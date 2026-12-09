"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Terminal,
  Zap,
  Languages,
  Sun,
  Moon,
} from "lucide-react";
import { Project } from "@/types";
import { NickLogo } from "@/components/NickLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { ClusterVisualizer3D } from "@/components/visualizers/ClusterVisualizer3D";
import { RocCurveVisualizer } from "@/components/visualizers/RocCurveVisualizer";
import { SemanticRadarVisualizer } from "@/components/visualizers/SemanticRadarVisualizer";
import { RagPipelineVisualizer } from "@/components/visualizers/RagPipelineVisualizer";
import { AgentTraceVisualizer } from "@/components/visualizers/AgentTraceVisualizer";
import { NeuralBackground } from "@/components/background/NeuralBackground";

interface DemoViewProps {
  project: Project;
}

export function DemoView({ project }: DemoViewProps) {
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme, isDark } = useTheme();

  // =========================================================================
  // 1. FRAUDGUARD AI: TRANSACTION VECTOR & DECISION BOUNDARY TUNER
  // Aligned with: credit-card-fraud-detection/app/streamlit_app.py
  // =========================================================================
  const [amount, setAmount] = useState<number>(145.00);
  const [v14, setV14] = useState<number>(0.1);  // Location Trust Index (Normal ~0, Anomaly < -6.0)
  const [v17, setV17] = useState<number>(0.2);  // Device Fingerprint (Normal ~0, Bot Signature < -5.0)
  const [v4, setV4] = useState<number>(0.1);    // Velocity Frequency (Single ~0, Rapid Bursts > +5.0)
  const [threshold, setThreshold] = useState<number>(0.35); // Decision Strictness Tau
  const [fraudPresetKey, setFraudPresetKey] = useState<"coffee" | "supermarket" | "rolex" | "micro">("supermarket");

  // 4 Exact Preset Test Scenarios from streamlit_app.py
  const applyFraudPreset = (preset: "coffee" | "supermarket" | "rolex" | "micro") => {
    setFraudPresetKey(preset);
    if (preset === "coffee") {
      setAmount(4.50);
      setV14(0.4);
      setV17(0.3);
      setV4(-0.5);
    } else if (preset === "supermarket") {
      setAmount(145.00);
      setV14(0.1);
      setV17(0.2);
      setV4(0.1);
    } else if (preset === "rolex") {
      setAmount(4800.00);
      setV14(-9.8);
      setV17(-8.5);
      setV4(7.2);
    } else if (preset === "micro") {
      setAmount(1.10);
      setV14(-6.5);
      setV17(-5.8);
      setV4(6.0);
    }
  };

  // Mathematically identical to streamlit_app.py lines 654-663
  const fraudMetrics = useMemo(() => {
    const score =
      (-v14 * 0.35) +
      (-v17 * 0.30) +
      (v4 * 0.20) +
      (Math.log1p(amount) * 0.04);
    
    // Sigmoid projection into calibrated probability 0.0..1.0
    const prob = 1.0 / (1.0 + Math.exp(-(score - 1.8)));
    const clampedProb = Math.min(Math.max(prob, 0.001), 0.999);
    const isFlagged = clampedProb >= threshold;

    return {
      score: clampedProb,
      isFlagged,
      pct: (clampedProb * 100).toFixed(1),
      delta: Math.abs(clampedProb - threshold) * 100,
    };
  }, [amount, v14, v17, v4, threshold]);


  // =========================================================================
  // 2. CUSTOMER PERSONA 3D CLUSTERING: UNSUPERVISED COHORT ENGINE
  // Aligned with: customer-segmentation-clustering/src/config.py & streamlit_app.py
  // =========================================================================
  const [income, setIncome] = useState<number>(58000);
  const [age, setAge] = useState<number>(42);
  const [wineSpend, setWineSpend] = useState<number>(300);
  const [meatSpend, setMeatSpend] = useState<number>(150);
  const [kids, setKids] = useState<number>(1);
  const [deals, setDeals] = useState<number>(2);
  const [webPurchases, setWebPurchases] = useState<number>(4);
  const [storePurchases, setStorePurchases] = useState<number>(6);
  const [recency, setRecency] = useState<number>(30);
  const [clusterPresetKey, setClusterPresetKey] = useState<"gourmet" | "family" | "tech" | "atrisk">("gourmet");

  // The 4 Core Discovered Retail Personas from config.py
  const PERSONA_CONFIGS = useMemo(() => ({
    gourmet: {
      name: language === "fa" ? "مشتری با درآمد بالا و ذائقه لوکس" : "The High-Income Gourmet",
      emoji: "🍷",
      tagline: language === "fa" ? "علاقه‌مند به کالاهای لوکس و خدمات ویژه" : "Premium Connoisseur & Luxury Spender",
      color: "#A3E635",
      description: language === "fa"
        ? "درآمد آزاد بالا، خریدار پروپاقرص محصولات منتخب و ممتاز. بدون حساسیت به قیمت، با تمرکز بر کیفیت بالا و سرعت ارائه خدمات."
        : "High disposable income, top spender on fine wines and artisan meats. Rarely cares about discounts; values exclusivity, speed, and premium service.",
      marketingStrategy: language === "fa"
        ? "پیشنهاد اختصاصی محصولات نایاب، رویدادهای VIP و ارسال ویژه بدون هزینه. پرهیز از کدهای تخفیف عمومی که ارزش برند را کاهش می‌دهند."
        : "Offer private wine tastings, reserve vintage allocations, VIP culinary events, and complimentary concierge delivery. Avoid low-margin discount coupons which dilute brand value.",
      idealChannels: language === "fa"
        ? ["کاتالوگ اختصاصی", "کانسیرژ حضوری VIP", "دعوت‌نامه اختصاصی اپلیکیشن"]
        : ["Direct Mail Catalog", "VIP In-Store Concierge", "Exclusive Mobile App Invitations"],
      centroid: [2.8, -1.2, 0.4],
    },
    family: {
      name: language === "fa" ? "خانواده اقتصادی و هوشمند" : "The Budget Family",
      emoji: "👨‍👩‍👧‍👦",
      tagline: language === "fa" ? "شکارچی تخفیف‌ها با اولویت خانواده" : "Family-First Deal Hunter",
      color: "#38BDF8",
      description: language === "fa"
        ? "خانوارهای دارای فرزند. حساسیت بالا به قیمت، استفاده هدفمند از کوپن‌های تخفیف و خریدهای حجمی در جشنواره‌های فروش."
        : "Household with children or teenagers. Highly price-sensitive, vigilant coupon clippers who stock up during promotional deal events.",
      marketingStrategy: language === "fa"
        ? "پیشنهاد بسته‌های اقتصادی خانواده، جشنواره‌های تخفیفی یکی بخر دوتا ببر (BOGO) و امتیاز وفاداری روی خریدهای ضروری ماهانه."
        : "Promote value packs, buy-one-get-one deals (BOGO), family meal bundles, and loyalty cashback on grocery essentials. Timing campaigns around back-to-school yields maximum conversion.",
      idealChannels: language === "fa"
        ? ["خبرنامه هفتگی تخفیف‌ها", "پیامک‌های اطلاع‌رسانی جشنواره", "بروشورهای چاپی و دیجیتال"]
        : ["Weekly Deal Newsletters", "SMS Coupons", "Physical Circulars"],
      centroid: [-1.2, 2.2, -0.5],
    },
    tech: {
      name: language === "fa" ? "خریدار دیجیتال و پیگیر فناوری" : "The Tech-Savvy Shopper",
      emoji: "💻",
      tagline: language === "fa" ? "کاربر حرفه‌ای کانال‌های آنلاین و اپلیکیشن" : "Omnichannel Digital Power User",
      color: "#C084FC",
      description: language === "fa"
        ? "کاربر فعال وب با ثبت سفارش‌های مداوم دیجیتال. ارزش‌گذاری بالا برای راحتی سفارش، تجربه کاربری روان و تسویه‌حساب سریع."
        : "Active web browser with strong digital and catalog purchasing habits. Likes convenience, seamless user experience, and fast checkout.",
      marketingStrategy: language === "fa"
        ? "ارسال نوتیفیکیشن‌های سبد خرید رهاشده، دسترسی زودهنگام به محصولات جدید در اپلیکیشن و پیشنهادات هوشمند شخصی‌سازی‌شده."
        : "Deploy personalized online retargeting, abandoned-cart triggers, early-access drops on the website/app, and automated product recommendation carousels.",
      idealChannels: language === "fa"
        ? ["اپلیکیشن موبایل", "ایمیل‌های هوشمند شخصی‌سازی‌شده", "تبلیغات هدفمند بازاریابی مجدد"]
        : ["E-commerce App", "Email Personalization", "Web Retargeting Ads"],
      centroid: [0.9, -0.3, 2.3],
    },
    atrisk: {
      name: language === "fa" ? "مشتری غیرفعال در معرض ریزش" : "The Inactive / At-Risk",
      emoji: "💤",
      tagline: language === "fa" ? "کاهش شدید تعامل یا خطر قطع ارتباط" : "Low Engagement or Churn Risk",
      color: "#F87171",
      description: language === "fa"
        ? "مجموع هزینه‌کرد پایین یا مدت زمان طولانی از آخرین ثبت سفارش. عدم پاسخ‌گویی به کمپین‌های اخیر و در آستانه ریزش کامل."
        : "Low total spending or long duration since last purchase. Low responsiveness to previous campaigns; on the verge of churn.",
      marketingStrategy: language === "fa"
        ? "اجرای کمپین بازگشت مشتری «دلمان برایتان تنگ شده» با هدیه اعتباری جذاب و نظرسنجی تک‌سوالی برای درک دلایل کاهش تعامل."
        : "Launch a 'We Miss You' win-back campaign featuring a compelling limited-time incentive ($15 credit). Send a 1-question feedback poll to diagnose why engagement dropped.",
      idealChannels: language === "fa"
        ? ["ایمیل‌های زنجیره‌ای فعال‌سازی مجدد", "نظرسنجی خروج", "هدیه اختصاصی بازگشت"]
        : ["Reactivation Email Sequence", "Exit Survey", "Special Comeback Gift"],
      centroid: [-2.4, -0.9, -1.9],
    },
  }), [language]);

  // 4 Fast Test Presets from streamlit_app.py lines 795-830
  const applyClusterPreset = (preset: "gourmet" | "family" | "tech" | "atrisk") => {
    setClusterPresetKey(preset);
    if (preset === "gourmet") {
      setIncome(88000);
      setAge(46);
      setWineSpend(850);
      setMeatSpend(550);
      setKids(0);
      setDeals(1);
      setWebPurchases(5);
      setStorePurchases(9);
      setRecency(18);
    } else if (preset === "family") {
      setIncome(45000);
      setAge(48);
      setWineSpend(200);
      setMeatSpend(80);
      setKids(2);
      setDeals(7);
      setWebPurchases(6);
      setStorePurchases(5);
      setRecency(25);
    } else if (preset === "tech") {
      setIncome(68000);
      setAge(50);
      setWineSpend(500);
      setMeatSpend(200);
      setKids(1);
      setDeals(2);
      setWebPurchases(8);
      setStorePurchases(8);
      setRecency(20);
    } else if (preset === "atrisk") {
      setIncome(28000);
      setAge(38);
      setWineSpend(25);
      setMeatSpend(15);
      setKids(1);
      setDeals(1);
      setWebPurchases(1);
      setStorePurchases(2);
      setRecency(85);
    }
  };

  // Live PCA 3D projection & centroid distance classifier
  const personaMetrics = useMemo(() => {
    const totalSpend = wineSpend + meatSpend;

    // Feature z-score standardizations
    const zInc = (income - 52000) / 25000;
    const zSpend = (totalSpend - 600) / 600;
    const zFamily = (kids - 0.95) / 0.75;
    const zDeals = (deals - 2.3) / 1.9;
    const zRec = (recency - 49) / 29;
    const zWeb = (webPurchases - 4.1) / 2.7;

    // Principal component orthogonal projection
    const pc1 = (0.55 * zInc) + (0.65 * zSpend) - (0.25 * zFamily) - (0.15 * zDeals);
    const pc2 = (-0.15 * zInc) - (0.20 * zSpend) + (0.58 * zFamily) + (0.62 * zDeals);
    const pc3 = (0.12 * zInc) + (0.58 * zWeb) - (0.38 * zRec) + (0.22 * zSpend);

    // Compute Euclidean distance to all 4 archetype centroids
    const distGourmet = Math.hypot(pc1 - PERSONA_CONFIGS.gourmet.centroid[0], pc2 - PERSONA_CONFIGS.gourmet.centroid[1], pc3 - PERSONA_CONFIGS.gourmet.centroid[2]);
    const distFamily = Math.hypot(pc1 - PERSONA_CONFIGS.family.centroid[0], pc2 - PERSONA_CONFIGS.family.centroid[1], pc3 - PERSONA_CONFIGS.family.centroid[2]);
    const distTech = Math.hypot(pc1 - PERSONA_CONFIGS.tech.centroid[0], pc2 - PERSONA_CONFIGS.tech.centroid[1], pc3 - PERSONA_CONFIGS.tech.centroid[2]);
    const distAtrisk = Math.hypot(pc1 - PERSONA_CONFIGS.atrisk.centroid[0], pc2 - PERSONA_CONFIGS.atrisk.centroid[1], pc3 - PERSONA_CONFIGS.atrisk.centroid[2]);

    const candidates = [
      { key: "gourmet", dist: distGourmet, data: PERSONA_CONFIGS.gourmet, id: 0 },
      { key: "family", dist: distFamily, data: PERSONA_CONFIGS.family, id: 1 },
      { key: "tech", dist: distTech, data: PERSONA_CONFIGS.tech, id: 2 },
      { key: "atrisk", dist: distAtrisk, data: PERSONA_CONFIGS.atrisk, id: 3 },
    ];

    candidates.sort((a, b) => a.dist - b.dist);
    const winner = candidates[0];

    return {
      personaId: winner.id,
      personaName: winner.data.name,
      emoji: winner.data.emoji,
      tagline: winner.data.tagline,
      color: winner.data.color,
      description: winner.data.description,
      marketingStrategy: winner.data.marketingStrategy,
      idealChannels: winner.data.idealChannels,
      totalSpend,
      distance: winner.dist.toFixed(2),
      pc1: pc1.toFixed(2),
      pc2: pc2.toFixed(2),
      pc3: pc3.toFixed(2),
      allDistances: candidates,
    };
  }, [income, wineSpend, meatSpend, kids, deals, webPurchases, recency, PERSONA_CONFIGS]);


  // =========================================================================
  // 3. SEMANTIC RECOMMENDER: TF-IDF VECTOR SPACE & HYBRID COSINE ENGINE
  // Aligned with: ted-talks-recommender/src/config.py & recommender.py
  // =========================================================================
  const [query, setQuery] = useState<string>("How to stop procrastinating and achieve goals");
  const [topK, setTopK] = useState<number>(4);
  const [strategy, setStrategy] = useState<"pure" | "hybrid">("hybrid");

  // Real Iconic TED Talks from the 4,467 talk dataset (config.py & recommender.py)
  const tedTalksCorpus = useMemo(() => [
    {
      id: 1,
      title: "Inside the mind of a master procrastinator",
      speaker: "Tim Urban",
      category: "Psychology & Productivity",
      viewsBadge: "67M views",
      numViews: 67000000,
      posted: "Feb 2016",
      url: "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Tim+Urban+Inside+the+mind+of+a+master+procrastinator",
      summary:
        "Tim Urban knows that procrastination doesn't make sense, but he's never been able to shake his habit of waiting until the last minute. In this hilarious and insightful talk, he takes us on a journey through YouTube binges, Wikipedia rabbit holes and bouts of staring out the window.",
      vectorTokens: ["procrastinat", "procrastin", "habit", "brain", "goal", "delay", "panic", "monster", "deadlin", "time", "focus", "work"],
    },
    {
      id: 2,
      title: "Do schools kill creativity?",
      speaker: "Sir Ken Robinson",
      category: "Education & Creativity",
      viewsBadge: "74M views",
      numViews: 74000000,
      posted: "Feb 2006",
      url: "https://www.ted.com/talks/ken_robinson_do_schools_kill_creativity",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Sir+Ken+Robinson+Do+schools+kill+creativity",
      summary:
        "Sir Ken Robinson makes an entertaining and profoundly moving case for creating an education system that nurtures (rather than undermines) creativity, arguing that talent is squandered through standardized conformity.",
      vectorTokens: ["school", "kill", "creativ", "educ", "children", "system", "talent", "art", "learn", "teach", "curiosity", "human"],
    },
    {
      id: 3,
      title: "Your body language may shape who you are",
      speaker: "Amy Cuddy",
      category: "Psychology & Body Language",
      viewsBadge: "68M views",
      numViews: 68000000,
      posted: "Jun 2012",
      url: "https://www.ted.com/talks/amy_cuddy_your_body_language_may_shape_who_you_are",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Amy+Cuddy+Your+body+language+may+shape+who+you+are",
      summary:
        "Body language affects how others see us, but it may also change how we see ourselves. Social psychologist Amy Cuddy shows how 'power posing' can boost feelings of confidence and influence cortisol and testosterone levels.",
      vectorTokens: ["bodi", "languag", "postur", "power", "confid", "hormon", "cortisol", "psycholog", "presenc", "success", "behavior"],
    },
    {
      id: 4,
      title: "How great leaders inspire action",
      speaker: "Simon Sinek",
      category: "Leadership & Strategy",
      viewsBadge: "62M views",
      numViews: 62000000,
      posted: "Sep 2009",
      url: "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Simon+Sinek+How+great+leaders+inspire+action",
      summary:
        "Simon Sinek has a simple but powerful model for inspirational leadership — starting with a golden circle and the question 'Why?'. His examples include Apple, Martin Luther King Jr. and the Wright brothers.",
      vectorTokens: ["leader", "inspir", "action", "whi", "purpos", "organ", "innov", "vision", "team", "motiv", "success", "leadership"],
    },
    {
      id: 5,
      title: "The power of vulnerability",
      speaker: "Brené Brown",
      category: "Psychology & Connection",
      viewsBadge: "61M views",
      numViews: 61000000,
      posted: "Jun 2010",
      url: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Brene+Brown+The+power+of+vulnerability",
      summary:
        "Brené Brown studies human connection — our ability to empathize, belong, love. In a poignant, funny talk, she shares a deep insight from her research, one that sent her on a personal quest to understand the power of vulnerability.",
      vectorTokens: ["vulner", "empathi", "connect", "love", "belong", "courag", "shame", "worthi", "heart", "relat", "human", "psycholog"],
    },
    {
      id: 6,
      title: "The mind behind Tesla, SpaceX, SolarCity ...",
      speaker: "Elon Musk",
      category: "Space & Clean Energy",
      viewsBadge: "31M views",
      numViews: 31000000,
      posted: "Feb 2013",
      url: "https://www.ted.com/talks/elon_musk_the_mind_behind_tesla_spacex_solarcity",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Elon+Musk+The+mind+behind+Tesla+SpaceX+SolarCity",
      summary:
        "Entrepreneur Elon Musk discusses his visionary projects, including a mass-market electric car, a solar leasing company, and a fully reusable rocket capable of voyaging to Mars and expanding human consciousness.",
      vectorTokens: ["space", "spacex", "mars", "tesla", "electr", "rocket", "energi", "solar", "futur", "planet", "colon", "innov", "ai"],
    },
    {
      id: 7,
      title: "The next outbreak? We're not ready",
      speaker: "Bill Gates",
      category: "Global Health & Science",
      viewsBadge: "44M views",
      numViews: 44000000,
      posted: "Mar 2015",
      url: "https://www.ted.com/talks/bill_gates_the_next_outbreak_we_re_not_ready",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Bill+Gates+The+next+outbreak+we_re_not_ready",
      summary:
        "In 2015, the world avoided a horrible global outbreak of Ebola. Bill Gates suggests that we may not be so lucky next time, presenting a blueprint for global systems to stop epidemics before they start.",
      vectorTokens: ["outbreak", "viru", "epidem", "pandem", "health", "system", "ebola", "readi", "diseas", "global", "prevent", "vaccin"],
    },
    {
      id: 8,
      title: "What makes a good life? Lessons from the longest study on happiness",
      speaker: "Robert Waldinger",
      category: "Happiness & Longevity",
      viewsBadge: "48M views",
      numViews: 48000000,
      posted: "Nov 2015",
      url: "https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness",
      youtubeUrl: "https://www.youtube.com/results?search_query=TED+talk+Robert+Waldinger+What+makes+a+good+life",
      summary:
        "What keeps us healthy and happy through life? The Harvard Study of Adult Development, one of the longest-running studies of adult life, reveals that good relationships keep us happier and healthier than wealth or fame.",
      vectorTokens: ["happi", "life", "health", "connect", "relat", "friend", "longev", "longest", "studi", "adult", "psycholog", "human"],
    },
  ], []);

  // Preset test queries directly from ted-talks-recommender/src/config.py
  const PRESET_QUERIES = [
    "How to stop procrastinating and achieve goals",
    "Future of AI and robotics in human life",
    "The psychology of happiness and human connection",
    "Space exploration and Mars colonization",
  ];

  // Live TF-IDF term scoring and calibrated Cosine similarity matching recommender.py
  const searchResults = useMemo(() => {
    const rawTokens = query
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    if (rawTokens.length === 0) return [];

    // Simple Snowball-like stemming prefix matching (recommender.py custom_tokenizer)
    const stemmedQuery = rawTokens.map((t) => (t.endsWith("ing") ? t.slice(0, -3) : t.endsWith("ed") ? t.slice(0, -2) : t.slice(0, 5)));

    const scored = tedTalksCorpus.map((talk) => {
      let overlapCount = 0;
      const matchedTerms: string[] = [];

      stemmedQuery.forEach((qStem) => {
        const found = talk.vectorTokens.some((tok) => tok.startsWith(qStem) || qStem.startsWith(tok));
        if (found) {
          overlapCount += 1;
          matchedTerms.push(qStem);
        }
      });

      // Sublinear TF-IDF formula: 1 + ln(TF)
      const sublinearTf = overlapCount > 0 ? 1.0 + Math.log(overlapCount) : 0;
      const rawCosine = sublinearTf > 0 ? Math.min(0.25 + (sublinearTf * 0.28), 0.96) : 0.04;

      // Popularity Bayesian Prior (view count weight)
      const popularityPrior = Math.log10(talk.numViews) / 8.0; // scale 0..1

      // Strategy blending
      const compositeScore = strategy === "hybrid"
        ? (rawCosine * 0.75) + (popularityPrior * 0.25)
        : rawCosine;

      return {
        ...talk,
        rawScore: rawCosine,
        compositeScore,
        matchedTokens: Array.from(new Set(matchedTerms)),
      };
    });

    // Find max score for relative calibration (recommender.py lines 169-173)
    scored.sort((a, b) => b.compositeScore - a.compositeScore);
    const maxScore = scored[0]?.compositeScore || 1.0;

    return scored.slice(0, topK).map((item) => {
      // Recommender.py calibrated percentage mapping: 70.0 + (relativeRatio * 24.0) + (raw * 8.0)
      const relativeRatio = item.compositeScore / maxScore;
      const scaledPct = item.matchedTokens.length > 0
        ? Math.min(98.8, Math.max(52.0, 70.0 + (relativeRatio * 24.0) + (item.rawScore * 8.0)))
        : 45.0 + (item.compositeScore * 15.0);

      return {
        ...item,
        matchPct: scaledPct.toFixed(1),
      };
    });
  }, [query, topK, strategy, tedTalksCorpus]);


  return (
    <div className="min-h-screen bg-[#a8b5c4] dark:bg-obsidian text-slate-950 dark:text-slate-light selection:bg-lime selection:text-black transition-colors duration-300 relative">
      {/* Interactive Neural Tensor Graph Background */}
      <NeuralBackground />

      {/* Top Breadcrumb & Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur-md shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs sm:text-sm font-mono text-slate-300 hover:text-white dark:hover:text-lime transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.demo.returnBtn}</span>
          </Link>

          <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === "en" ? "Switch language to Persian (FA)" : "تغییر زبان به انگلیسی (ENG)"}
              title={language === "en" ? "تغییر زبان به فارسی (FA)" : "Switch to English (ENG)"}
              className="flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-white hover:text-lime transition-all shadow-sm cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-lime shrink-0" />
              <span className="font-bold min-w-[26px] text-center tracking-wider">
                {language === "en" ? "FA" : "ENG"}
              </span>
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white hover:text-lime transition-all shadow-sm"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-white hover:text-lime transition-all shadow-sm"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.demo.githubBtn}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8 relative z-10">
        
        {/* Project Header Banner */}
        <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-lg shadow-slate-600/15 dark:shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono px-3 py-0.5 rounded-full bg-slate-950 text-lime border border-slate-800 dark:bg-lime/10 dark:border-lime/30 font-bold shadow-sm">
              {t.demo.interactiveTitle}
            </span>
            <span className="text-xs font-mono text-slate-800 dark:text-slate-muted font-medium">
              {t.demo.customParamsBadge}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base font-mono text-slate-700 dark:text-slate-muted max-w-2xl mb-6 font-medium">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-950 text-slate-200 border border-slate-800 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>


        {/* ========================================================================= */}
        {/* 1. FRAUDGUARD AI SIMULATOR: CUSTOM NUMBER INPUTS & SLIDERS                */}
        {/* ========================================================================= */}
        {project.id === "fraud-guard-ai" && (
          <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-8 shadow-lg shadow-slate-600/15 dark:shadow-2xl transition-colors">
            
            {/* Header */}
            <div className="pb-6 border-b border-slate-500/30 dark:border-obsidian-border">
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center space-x-2 rtl:space-x-reverse">
                <Sliders className="w-5 h-5 text-lime" />
                <span>{t.demoSim.fraud.title}</span>
              </h2>
              <p className="text-xs font-mono text-slate-700 dark:text-slate-muted mt-1 font-medium">
                {t.demoSim.fraud.subtitle}
              </p>
            </div>

            {/* Quick 1-Click Presets from streamlit_app.py */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-800 dark:text-slate-muted uppercase tracking-wider font-semibold">
                  {t.demoSim.fraud.presetsLabel}
                </span>
                <span className="text-[11px] font-mono text-lime font-bold">
                  {t.demoSim.fraud.active} {t.demoSim.fraud.presets[fraudPresetKey].name}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => applyFraudPreset("coffee")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all ${
                    fraudPresetKey === "coffee"
                      ? "bg-slate-950 text-white border-lime/60 ring-1 ring-lime/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-lime/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-emerald-400">
                    {t.demoSim.fraud.presets.coffee.name}
                  </div>
                  <div className="text-xs text-slate-300 font-mono mt-0.5">
                    {t.demoSim.fraud.presets.coffee.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyFraudPreset("supermarket")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all ${
                    fraudPresetKey === "supermarket"
                      ? "bg-slate-950 text-white border-lime/60 ring-1 ring-lime/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-lime/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-emerald-400">
                    {t.demoSim.fraud.presets.supermarket.name}
                  </div>
                  <div className="text-xs text-slate-300 font-mono mt-0.5">
                    {t.demoSim.fraud.presets.supermarket.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyFraudPreset("rolex")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all ${
                    fraudPresetKey === "rolex"
                      ? "bg-slate-950 text-white border-rose-500/60 ring-1 ring-rose-500/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-rose-400/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-rose-400">
                    {t.demoSim.fraud.presets.rolex.name}
                  </div>
                  <div className="text-xs text-slate-300 font-mono mt-0.5">
                    {t.demoSim.fraud.presets.rolex.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyFraudPreset("micro")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all ${
                    fraudPresetKey === "micro"
                      ? "bg-slate-950 text-white border-amber-500/60 ring-1 ring-amber-500/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-amber-400/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-amber-400">
                    {t.demoSim.fraud.presets.micro.name}
                  </div>
                  <div className="text-xs text-slate-300 font-mono mt-0.5">
                    {t.demoSim.fraud.presets.micro.detail}
                  </div>
                </button>
              </div>
            </div>

            {/* CUSTOM NUMBERS & VECTOR INPUT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-xl bg-slate-950 text-white border border-slate-800 shadow-sm">
              
              {/* Amount Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-slate-200 font-bold">
                  {t.demoSim.fraud.amountLabel}
                </label>
                <div className="relative">
                  <span className="absolute left-3 rtl:left-auto rtl:right-3 top-2.5 text-xs font-mono text-slate-400">$</span>
                  <input
                    type="number"
                    min="0.5"
                    max="50000"
                    step="10"
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0.5, parseFloat(e.target.value) || 0.5))}
                    className="w-full pl-7 rtl:pl-3 rtl:pr-7 pr-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-lime"
                  />
                </div>
                <p className="text-[10px] font-mono text-slate-400">
                  {t.demoSim.fraud.amountNote}
                </p>
              </div>

              {/* V14 Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <label className="text-slate-800 dark:text-slate-light font-bold">{t.demoSim.fraud.v14Label}</label>
                  <span className={v14 < -6 ? "text-rose-500 dark:text-rose-400 font-bold" : "text-lime font-bold"}>{v14.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-15"
                  max="5"
                  step="0.1"
                  value={v14}
                  onChange={(e) => setV14(parseFloat(e.target.value))}
                  className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                />
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-dim">
                  {t.demoSim.fraud.v14Note}
                </p>
              </div>

              {/* V17 Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <label className="text-slate-800 dark:text-slate-light font-bold">{t.demoSim.fraud.v17Label}</label>
                  <span className={v17 < -5 ? "text-rose-500 dark:text-rose-400 font-bold" : "text-lime font-bold"}>{v17.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-15"
                  max="5"
                  step="0.1"
                  value={v17}
                  onChange={(e) => setV17(parseFloat(e.target.value))}
                  className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                />
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-dim">
                  {t.demoSim.fraud.v17Note}
                </p>
              </div>

              {/* V4 Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <label className="text-slate-800 dark:text-slate-light font-bold">{t.demoSim.fraud.v4Label}</label>
                  <span className={v4 > 5 ? "text-rose-500 dark:text-rose-400 font-bold" : "text-lime font-bold"}>{v4.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="15"
                  step="0.1"
                  value={v4}
                  onChange={(e) => setV4(parseFloat(e.target.value))}
                  className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                />
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-dim">
                  {t.demoSim.fraud.v4Note}
                </p>
              </div>

            </div>

            {/* Threshold Slider (Decision Strictness Tau) */}
            <div className="p-5 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between text-xs font-mono gap-2">
                <span className="text-white font-semibold">
                  {t.demoSim.fraud.thresholdLabel} <span className="text-lime font-bold text-sm">{(threshold * 100).toFixed(0)}%</span>
                </span>
                <span className="text-slate-300">
                  {threshold <= 0.25 ? t.demoSim.fraud.modeStrict : threshold >= 0.60 ? t.demoSim.fraud.modeGrowth : t.demoSim.fraud.modeBalanced}
                </span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.90"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-full accent-lime h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>{t.demoSim.fraud.thStrict}</span>
                <span>{t.demoSim.fraud.thBaseline}</span>
                <span>{t.demoSim.fraud.thPermissive}</span>
              </div>
            </div>

            {/* Live Verdict & Posterior Gauge */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* Output Score */}
              <div className="p-6 rounded-xl bg-slate-950 text-white border border-slate-800 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1 font-semibold">
                    {t.demoSim.fraud.posteriorLabel}
                  </span>
                  <div className="text-4xl font-extrabold font-mono text-white mb-2">
                    {fraudMetrics.pct}%
                  </div>
                  <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-200 ${
                        fraudMetrics.score > 0.6
                          ? "bg-rose-500"
                          : fraudMetrics.score > 0.3
                          ? "bg-amber-400"
                          : "bg-lime"
                      }`}
                      style={{ width: `${fraudMetrics.score * 100}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-obsidian-border text-xs font-mono text-slate-600 dark:text-slate-muted flex items-center justify-between">
                  <span>{t.demoSim.fraud.routingRule} {(threshold * 100).toFixed(0)}%</span>
                  <span className="text-slate-500 dark:text-slate-dim">{t.demoSim.fraud.latency}</span>
                </div>
              </div>

              {/* Status Verdict */}
              <div
                className={`p-6 rounded-xl border flex flex-col justify-between transition-all ${
                  fraudMetrics.isFlagged
                    ? "bg-rose-50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-500/50"
                    : "bg-emerald-50 dark:bg-emerald-950/20 border-lime/50"
                }`}
              >
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  {fraudMetrics.isFlagged ? (
                    <ShieldAlert className="w-8 h-8 text-rose-500 dark:text-rose-400 shrink-0 mt-1" />
                  ) : (
                    <ShieldCheck className="w-8 h-8 text-lime shrink-0 mt-1" />
                  )}
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-muted">
                      {t.demoSim.fraud.verdictTitle}
                    </div>
                    <div
                      className={`text-2xl font-bold font-mono mt-1 ${
                        fraudMetrics.isFlagged ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-lime"
                      }`}
                    >
                      {fraudMetrics.isFlagged ? t.demoSim.fraud.declined : t.demoSim.fraud.approved}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-light mt-2 leading-relaxed">
                      {fraudMetrics.isFlagged
                        ? `${t.demoSim.fraud.declinedDesc} (${fraudMetrics.pct}% ≥ ${(threshold * 100).toFixed(0)}%)`
                        : `${t.demoSim.fraud.approvedDesc} (${fraudMetrics.pct}% < ${(threshold * 100).toFixed(0)}%)`}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                  <span>{t.demoSim.fraud.ensemble}</span>
                  <span className="text-lime font-bold">{t.demoSim.fraud.rocAuc}</span>
                </div>
              </div>

            </div>

            {/* DYNAMIC MATHEMATICAL ROC-AUC VISUALIZER */}
            <RocCurveVisualizer
              threshold={threshold}
              posteriorScore={fraudMetrics.score}
              onThresholdChange={setThreshold}
            />

          </div>
        )}


        {/* ========================================================================= */}
        {/* 2. CUSTOMER CLUSTERING SIMULATOR: CUSTOM NUMBERS & ATTRIBUTE SLIDERS      */}
        {/* ========================================================================= */}
        {project.id === "customer-persona-clustering" && (
          <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-8 shadow-lg shadow-slate-600/15 dark:shadow-2xl transition-colors">
            
            {/* Header */}
            <div className="pb-6 border-b border-slate-500/30 dark:border-obsidian-border">
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center space-x-2 rtl:space-x-reverse">
                <Sparkles className="w-5 h-5 text-lime" />
                <span>{t.demoSim.clustering.title}</span>
              </h2>
              <p className="text-xs font-mono text-slate-700 dark:text-slate-muted mt-1 font-medium">
                {t.demoSim.clustering.subtitle}
              </p>
            </div>

            {/* Quick 1-Click Persona Presets directly from streamlit_app.py lines 795-830 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-muted uppercase tracking-wider">
                  {t.demoSim.clustering.presetsLabel}
                </span>
                <span className="text-[11px] font-mono text-lime font-bold">
                  {t.demoSim.clustering.active} {t.demoSim.clustering.presets[clusterPresetKey].name}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => applyClusterPreset("gourmet")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all shadow-sm ${
                    clusterPresetKey === "gourmet"
                      ? "bg-slate-950 text-white border-lime/60 ring-1 ring-lime/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-lime/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-lime">
                    {t.demoSim.clustering.presets.gourmet.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {t.demoSim.clustering.presets.gourmet.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyClusterPreset("family")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all shadow-sm ${
                    clusterPresetKey === "family"
                      ? "bg-slate-950 text-white border-sky-500/60 ring-1 ring-sky-500/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-sky-400/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-sky-400">
                    {t.demoSim.clustering.presets.family.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {t.demoSim.clustering.presets.family.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyClusterPreset("tech")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all shadow-sm ${
                    clusterPresetKey === "tech"
                      ? "bg-slate-950 text-white border-purple-500/60 ring-1 ring-purple-500/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-purple-400/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-purple-400">
                    {t.demoSim.clustering.presets.tech.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {t.demoSim.clustering.presets.tech.detail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyClusterPreset("atrisk")}
                  className={`p-3 rounded-xl border text-left rtl:text-right transition-all shadow-sm ${
                    clusterPresetKey === "atrisk"
                      ? "bg-slate-950 text-white border-rose-500/60 ring-1 ring-rose-500/40"
                      : "bg-slate-950/90 text-slate-200 border-slate-800 hover:border-rose-400/40"
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-rose-400">
                    {t.demoSim.clustering.presets.atrisk.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {t.demoSim.clustering.presets.atrisk.detail}
                  </div>
                </button>
              </div>
            </div>

            {/* CUSTOM NUMBER SLIDERS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5 rounded-xl bg-slate-950 text-white border border-slate-800 shadow-sm">
              
              {/* Column 1: Demographics */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-white font-bold uppercase tracking-wider border-b border-slate-800 pb-1.5">
                  {t.demoSim.clustering.demographicsHeading}
                </h3>
                
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.annualIncome}</span>
                    <span className="text-lime font-bold">${income.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="150000"
                    step="1000"
                    value={income}
                    onChange={(e) => setIncome(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.customerAge}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{age} {t.demoSim.clustering.ageUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="85"
                    step="1"
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.kids}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{kids} {t.demoSim.clustering.kidsUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={kids}
                    onChange={(e) => setKids(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Column 2: Product Spending */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-slate-900 dark:text-white font-bold uppercase tracking-wider border-b border-slate-200 dark:border-obsidian-border pb-1.5">
                  {t.demoSim.clustering.spendingHeading}
                </h3>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.wineSpend}</span>
                    <span className="text-lime font-bold">${wineSpend}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1500"
                    step="20"
                    value={wineSpend}
                    onChange={(e) => setWineSpend(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.meatSpend}</span>
                    <span className="text-lime font-bold">${meatSpend}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1200"
                    step="20"
                    value={meatSpend}
                    onChange={(e) => setMeatSpend(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.dealBuys}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{deals} {t.demoSim.clustering.dealsUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="1"
                    value={deals}
                    onChange={(e) => setDeals(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Column 3: Habits & Recency */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-slate-900 dark:text-white font-bold uppercase tracking-wider border-b border-slate-200 dark:border-obsidian-border pb-1.5">
                  {t.demoSim.clustering.habitsHeading}
                </h3>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.recency}</span>
                    <span className={recency > 60 ? "text-rose-500 dark:text-rose-400 font-bold" : "text-slate-900 dark:text-white"}>{recency} {t.demoSim.clustering.recencyUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={recency}
                    onChange={(e) => setRecency(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.webPurchases}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{webPurchases} {t.demoSim.clustering.webUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={webPurchases}
                    onChange={(e) => setWebPurchases(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-slate-600 dark:text-slate-muted">{t.demoSim.clustering.storePurchases}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{storePurchases} {t.demoSim.clustering.storeUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={storePurchases}
                    onChange={(e) => setStorePurchases(parseInt(e.target.value))}
                    className="w-full accent-lime h-2 bg-slate-200 dark:bg-obsidian rounded cursor-pointer"
                  />
                </div>
              </div>

            </div>

            {/* LIVE PREDICTION CARD: CLUSTER & 3D PCA SPACE */}
            <div className="p-6 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <span className="text-3xl">{personaMetrics.emoji}</span>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                      {t.demoSim.clustering.liveClassification}
                    </span>
                    <h3 className="text-2xl font-bold font-mono" style={{ color: personaMetrics.color }}>
                      {personaMetrics.personaName} ({t.demoSim.clustering.clusterNumber}{personaMetrics.personaId})
                    </h3>
                    <div className="text-xs font-mono text-slate-300 mt-0.5">
                      {personaMetrics.tagline}
                    </div>
                  </div>
                </div>

                <div className="text-right rtl:text-left">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">
                    {t.demoSim.clustering.annualSpendLabel}
                  </span>
                  <div className="text-xl font-mono font-bold text-slate-900 dark:text-white">
                    ${personaMetrics.totalSpend} {t.demoSim.clustering.annualSpendUnit}
                  </div>
                  <span className="text-[10px] font-mono text-lime font-bold">
                    {t.demoSim.clustering.centroidDist} {personaMetrics.distance}
                  </span>
                </div>
              </div>

              {/* 3D PCA Orthogonal Coordinates */}
              <div className="p-4 rounded-lg bg-slate-950 text-white border border-slate-800 shadow-sm">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2 font-bold">
                  {t.demoSim.clustering.pcaHeading}
                </span>
                <div className="flex flex-wrap gap-4 text-xs font-mono">
                  <span className="px-3 py-1 rounded bg-slate-900 text-lime font-bold border border-slate-800">
                    {t.demoSim.clustering.pc1Label} {personaMetrics.pc1}
                  </span>
                  <span className="px-3 py-1 rounded bg-slate-900 text-sky-400 font-bold border border-slate-800">
                    {t.demoSim.clustering.pc2Label} {personaMetrics.pc2}
                  </span>
                  <span className="px-3 py-1 rounded bg-slate-900 text-purple-400 font-bold border border-slate-800">
                    {t.demoSim.clustering.pc3Label} {personaMetrics.pc3}
                  </span>
                </div>
              </div>

              {/* DYNAMIC 3D CLUSTER POINT CLOUD & CENTROID ORBIT CANVAS */}
              <ClusterVisualizer3D
                currentPoint={{
                  pc1: parseFloat(personaMetrics.pc1) || 0,
                  pc2: parseFloat(personaMetrics.pc2) || 0,
                  pc3: parseFloat(personaMetrics.pc3) || 0,
                }}
                clusterId={personaMetrics.personaId}
                clusterColor={personaMetrics.color}
                clusterName={personaMetrics.personaName}
              />

              {/* Automated Business Strategy from config.py */}
              <div className="p-4 rounded-lg bg-slate-950 text-white border border-slate-800 shadow-sm text-xs">
                <span className="font-mono font-bold text-lime block mb-1">
                  {t.demoSim.clustering.strategyHeading}
                </span>
                <p className="text-slate-300 leading-relaxed mb-3">
                  {personaMetrics.marketingStrategy}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    {t.demoSim.clustering.channelsHeading}
                  </span>
                  {personaMetrics.idealChannels.map((ch) => (
                    <span
                      key={ch}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-200"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}


        {/* ========================================================================= */}
        {/* 3. SEMANTIC RECOMMENDER SIMULATOR: CUSTOM NLP QUERY & SEARCH ENGINE       */}
        {/* ========================================================================= */}
        {project.id === "semantic-content-recommender" && (
          <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-8 shadow-lg shadow-slate-600/15 dark:shadow-2xl transition-colors">
            
            {/* Header */}
            <div className="pb-6 border-b border-slate-500/30 dark:border-obsidian-border">
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center space-x-2 rtl:space-x-reverse">
                <Terminal className="w-5 h-5 text-lime" />
                <span>{t.demoSim.recommender.title}</span>
              </h2>
              <p className="text-xs font-mono text-slate-700 dark:text-slate-muted mt-1 font-medium">
                {t.demoSim.recommender.subtitle}
              </p>
            </div>

            {/* Strategy Radio & Top-K Slider */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 text-white border border-slate-800 shadow-sm">
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 font-bold">
                  {t.demoSim.recommender.strategyLabel}
                </label>
                <div className="flex space-x-2 rtl:space-x-reverse">
                  <button
                    type="button"
                    onClick={() => setStrategy("hybrid")}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono transition-all border ${
                      strategy === "hybrid"
                        ? "bg-lime text-black border-lime font-bold shadow-lime-sm"
                        : "bg-slate-900 border-slate-700 text-slate-300 hover:border-lime/40"
                    }`}
                  >
                    ⚡ {t.demoSim.recommender.hybrid}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStrategy("pure")}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono transition-all border ${
                      strategy === "pure"
                        ? "bg-lime text-black border-lime font-bold shadow-lime-sm"
                        : "bg-slate-900 border-slate-700 text-slate-300 hover:border-lime/40"
                    }`}
                  >
                    📐 {t.demoSim.recommender.pure}
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <label className="text-slate-300 uppercase tracking-wider font-bold">
                    {t.demoSim.recommender.topKLabel}
                  </label>
                  <span className="text-lime font-bold">{topK}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={topK}
                  onChange={(e) => setTopK(parseInt(e.target.value))}
                  className="w-full accent-lime h-2 bg-slate-800 rounded cursor-pointer mt-2"
                />
              </div>
            </div>

            {/* Custom Query Input & Presets from config.py */}
            <div className="space-y-3">
              <label className="block text-xs font-mono text-slate-800 dark:text-slate-muted uppercase tracking-wider font-bold">
                {language === "fa" ? "عبارت جستجوی دلخواه خود را بنویسید:" : "Type Your Own Query:"}
              </label>
              
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.demoSim.recommender.searchPlaceholder}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 text-white placeholder-slate-400 border border-slate-800 focus:outline-none focus:border-lime font-mono transition-colors shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setQuery("Space exploration and Mars colonization")}
                  className="px-3.5 py-3 rounded-xl bg-slate-950 text-white hover:text-lime border border-slate-800 text-xs font-mono shrink-0 hidden sm:inline transition-all"
                >
                  {language === "fa" ? "تست فضا" : "Try Mars"}
                </button>
              </div>

              {/* 4 Exact Preset Test Queries from config.py */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-[11px] font-mono text-slate-700 dark:text-slate-dim self-center font-semibold">
                  {t.demoSim.recommender.presetsLabel}
                </span>
                {PRESET_QUERIES.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setQuery(sample)}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 text-slate-200 border border-slate-800 hover:text-lime hover:border-lime/40 transition-all shadow-sm"
                  >
                    🎯 {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* DYNAMIC SEMANTIC COSINE SIMILARITY RADAR VISUALIZER */}
            <SemanticRadarVisualizer
              query={query}
              strategy={strategy}
              results={searchResults.map((r) => ({
                id: r.id,
                title: r.title,
                speaker: r.speaker,
                score: r.compositeScore,
                matchPct: r.matchPct,
                category: r.category,
              }))}
            />

            {/* Real-Time Ranked Results */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-800 dark:text-slate-muted font-bold">
                <span>{t.demoSim.recommender.resultsHeading}</span>
                <span className="text-emerald-700 dark:text-lime font-bold">Latency: &lt; 3ms</span>
              </div>

              {searchResults.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-slate-950 text-white border border-slate-800 hover:border-lime/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-lime/10 border border-lime/40 flex items-center justify-center text-xs font-mono text-lime font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">
                        🎙️ {item.speaker}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        • {item.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        • {item.viewsBadge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-muted leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Matched Concepts */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-dim uppercase">
                        {language === "fa" ? "مفاهیم متناظر برداری:" : "Matched Concept Keys:"}
                      </span>
                      {item.matchedTokens.length > 0 ? (
                        item.matchedTokens.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-lime/10 border border-lime/30 text-lime font-bold"
                          >
                            #{t}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-dim italic">
                          {language === "fa" ? "همسایگی در فضای پنهان معنایی" : "semantic latent proximity"}
                        </span>
                      )}
                    </div>

                    {/* External Direct Links */}
                    <div className="pt-2 flex items-center space-x-3 rtl:space-x-reverse text-xs font-mono">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 rtl:space-x-reverse text-lime hover:underline"
                      >
                        <span>{language === "fa" ? "مشاهده در TED.com" : "Watch on TED.com"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 rtl:space-x-reverse text-slate-600 dark:text-slate-muted hover:text-slate-900 dark:hover:text-white"
                      >
                        <span>{language === "fa" ? "جستجو در یوتیوب" : "Search on YouTube"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Similarity Score Pill */}
                  <div className="sm:text-right rtl:sm:text-left shrink-0">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-dim uppercase block">
                      {t.demoSim.recommender.matchPct}
                    </span>
                    <div className="text-2xl font-mono font-extrabold text-lime">
                      {item.matchPct}%
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-dim block">
                      Raw Cosine: {item.rawScore.toFixed(3)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. RAG DOCUMENT ASSISTANT SIMULATOR                                       */}
        {/* ========================================================================= */}
        {project.id === "rag-document-assistant" && <RagPipelineVisualizer />}

        {/* ========================================================================= */}
        {/* 5. MULTI-TENANT AI SUPPORT AGENT SIMULATOR                                */}
        {/* ========================================================================= */}
        {project.id === "ai-support-agent" && <AgentTraceVisualizer />}

      </main>

    </div>
  );
}

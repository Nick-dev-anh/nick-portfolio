export type Language = "en" | "fa";

export interface ProjectTranslation {
  title: string;
  subtitle: string;
  category: string;
  description: string;
}

export interface Translations {
  nav: {
    projects: string;
    skills: string;
    about: string;
    contact: string;
    available: string;
    active: string;
  };
  visionHud: {
    badge: string;
    title: string;
    fps: string;
    latency: string;
    activeTargets: string;
    modeDetection: string;
    modeSegmentation: string;
    modeHeatmap: string;
    modelInfo: string;
    statusLive: string;
    targetLock: string;
    interactiveHint: string;
    streamActive: string;
  };
  telemetryTicker: {
    latency: string;
    precision: string;
    throughput: string;
    resilience: string;
    stack: string;
    badge: string;
  };
  visionLab: {
    badge: string;
    heading: string;
    subheading: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  hero: {
    handle: string;
    badge: string;
    greeting: string;
    name: string;
    suffix?: string;
    title: string;
    summary: string;
    exploreBtn: string;
    copyEmailBtn: string;
    copiedText: string;
    statusTitle: string;
    statusDesc: string;
    editorialGreeting: string;
    editorialNamePrefix: string;
    editorialRole: string;
    editorialSubtitle: string;
    editorialBtn: string;
  };
  projects: {
    badge: string;
    heading: string;
    subheading: string;
    demoBtn: string;
    howItWorksBtn: string;
    githubBtn: string;
    verified: string;
    items: Record<string, ProjectTranslation>;
  };
  skills: {
    badge: string;
    heading: string;
    subheading: string;
    categories: {
      ai: { title: string; desc: string };
      backend: { title: string; desc: string };
      automation: { title: string; desc: string };
      web: { title: string; desc: string };
    };
  };
  about: {
    badge: string;
    heading: string;
    subheading: string;
    mainTitle: string;
    para1: string;
    para2: string;
    para3: string;
    locationLabel: string;
    degreeLabel: string;
    principles: {
      p1Title: string;
      p1Desc: string;
      p2Title: string;
      p2Desc: string;
      p3Title: string;
      p3Desc: string;
    };
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    emailTitle: string;
    emailDesc: string;
    copyEmailBtn: string;
    copiedText: string;
    emailDispatchHeader: string;
    emailDispatchGmail: string;
    emailDispatchOutlook: string;
    emailDispatchDefault: string;
    emailDispatchTooltip: string;
    linkedinTitle: string;
    linkedinDesc: string;
    linkedinBtn: string;
    githubTitle: string;
    githubDesc: string;
    githubBtn: string;
    bannerStatus: string;
    bannerScope: string;
    bannerResponse: string;
    bannerLocation: string;
  };
  demo: {
    returnBtn: string;
    interactiveTitle: string;
    customParamsBadge: string;
    githubBtn: string;
  };
  demoSim: {
    fraud: {
      title: string;
      subtitle: string;
      presetsLabel: string;
      active: string;
      presets: Record<string, { name: string; detail: string }>;
      amountLabel: string;
      amountNote: string;
      v14Label: string;
      v14Note: string;
      v17Label: string;
      v17Note: string;
      v4Label: string;
      v4Note: string;
      thresholdLabel: string;
      modeStrict: string;
      modeGrowth: string;
      modeBalanced: string;
      thStrict: string;
      thBaseline: string;
      thPermissive: string;
      posteriorLabel: string;
      routingRule: string;
      latency: string;
      verdictTitle: string;
      approved: string;
      declined: string;
      approvedDesc: string;
      declinedDesc: string;
      ensemble: string;
      rocAuc: string;
    };
    clustering: {
      title: string;
      subtitle: string;
      presetsLabel: string;
      active: string;
      presets: Record<string, { name: string; detail: string }>;
      demographicsHeading: string;
      annualIncome: string;
      customerAge: string;
      ageUnit: string;
      kids: string;
      kidsUnit: string;
      spendingHeading: string;
      wineSpend: string;
      meatSpend: string;
      dealBuys: string;
      dealsUnit: string;
      habitsHeading: string;
      recency: string;
      recencyUnit: string;
      webPurchases: string;
      webUnit: string;
      storePurchases: string;
      storeUnit: string;
      liveClassification: string;
      clusterNumber: string;
      annualSpendLabel: string;
      annualSpendUnit: string;
      centroidDist: string;
      pcaHeading: string;
      pc1Label: string;
      pc2Label: string;
      pc3Label: string;
      strategyHeading: string;
      channelsHeading: string;
    };
    recommender: {
      title: string;
      subtitle: string;
      strategyLabel: string;
      hybrid: string;
      pure: string;
      topKLabel: string;
      searchPlaceholder: string;
      presetsLabel: string;
      resultsHeading: string;
      matchPct: string;
      views: string;
    };
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About",
      contact: "Contact",
      available: "Available for Work",
      active: "Active",
    },
    visionHud: {
      badge: "CV STREAM // LIVE PIPELINE",
      title: "VisionStream Engine",
      fps: "60.0 FPS",
      latency: "11.2ms",
      activeTargets: "Targets Acquired",
      modeDetection: "Object Detection",
      modeSegmentation: "Neural Segmentation",
      modeHeatmap: "Feature Heatmap",
      modelInfo: "YOLOv8x-TensorRT • FP16",
      statusLive: "LIVE INFERENCE",
      targetLock: "TARGET ACQUIRED",
      interactiveHint: "Hover to inspect coordinates & trigger target reticle",
      streamActive: "Sensor Stream 01 • Active",
    },
    telemetryTicker: {
      badge: "LIVE BENCHMARKS",
      latency: "<15ms Inference Latency SLA (YOLOv8x / TensorRT)",
      precision: "99.4% ROC-AUC Imbalance Precision",
      throughput: "50,000+ QPS Distributed Event Ingestion",
      resilience: "100% Zero-Downtime Pipeline Architecture",
      stack: "PyTorch • CUDA • TensorRT • .NET 9 • FastStream • Next.js 15",
    },
    visionLab: {
      badge: "// COMPUTER VISION & INFERENCE LAB",
      heading: "Real-Time VisionStream Perception Lab",
      subheading:
        "An interactive simulation of a low-latency edge Computer Vision pipeline running YOLOv8x accelerated with TensorRT FP16 execution providers.",
      card1Title: "Sub-15ms Real-Time Inference SLA",
      card1Desc:
        "Engineered for latency-critical autonomous robotics and edge perception, achieving steady 60 FPS pacing with zero dropped frames.",
      card2Title: "Multi-Spectral Inspection Layers",
      card2Desc:
        "Switch seamlessly between raw object detection bounding boxes, polygonal neural instance masks, and Grad-CAM spatial activation heatmaps.",
      card3Title: "Hardware Telemetry & Dynamic Target Lock",
      card3Desc:
        "Live memory buffer monitor, fluctuating GPU inference timing, and interactive mouse-tracking target crosshairs.",
    },
    hero: {
      handle: "@Nick-dev-anh",
      badge: "Production AI & Engineering",
      greeting: "Hi, I'm",
      name: "Nick",
      suffix: "",
      title: "AI Engineer • Computer Vision Engineer • Backend (.NET / Python) • Intelligent Automation Specialist",
      summary:
        "Computer Science graduate engineering real-world AI pipelines, computer vision systems, and resilient backend architectures. I bridge the gap between machine learning models and high-performance, low-latency software.",
      exploreBtn: "Explore Featured Systems",
      copyEmailBtn: "Copy Email",
      copiedText: "Email Copied!",
      statusTitle: "Status & Availability",
      statusDesc: "Open to freelance contracts, specialized vision/ML consulting, and full-time engineering roles.",
      editorialGreeting: "Hi,",
      editorialNamePrefix: "I'm",
      editorialRole: "AI engineer",
      editorialSubtitle: "Computer Vision / Intelligent Automation / Resilient Backend",
      editorialBtn: "Explore Systems",
    },
    projects: {
      badge: "// PRODUCTION CASE STUDIES",
      heading: "Featured Engineering Systems",
      subheading: "Ready-to-inspect architectures handling severe class imbalance, high-dimensional clustering, and semantic NLP retrieval.",
      demoBtn: "Launch Project Demo",
      howItWorksBtn: "How It Works",
      githubBtn: "GitHub Code",
      verified: "Production Verified",
      items: {
        "fraud-guard-ai": {
          title: "FraudGuard AI",
          subtitle: "Real-Time Transaction Risk Scoring & Anomaly Detection",
          category: "Machine Learning",
          description: "A production-grade credit card fraud detection system designed to operate under extreme real-world class imbalance (only 0.17% fraudulent transactions), delivering low-latency risk probability and interactive forensic audits.",
        },
        "customer-persona-clustering": {
          title: "Customer Persona & 3D Clustering",
          subtitle: "Unsupervised Customer Segmentation & PCA Dimensionality Space",
          category: "Machine Learning",
          description: "An unsupervised behavioral segmentation engine that maps multi-dimensional customer transactional data into clear, actionable demographic and spending clusters with 3D spatial visualization.",
        },
        "semantic-content-recommender": {
          title: "Semantic Content Recommender",
          subtitle: "NLP Semantic Discovery & Hybrid Cosine Similarity Engine",
          category: "NLP & Search",
          description: "A semantic recommendation system that analyzes text transcripts, synopses, and themes using TF-IDF vectorization and cosine similarity to deliver context-aware, hyper-relevant media recommendations.",
        },
      },
    },
    skills: {
      badge: "// TECHNICAL ARSENAL",
      heading: "Production Skills & Technologies",
      subheading: "A comprehensive matrix of frameworks, systems, and engineering disciplines I use to architect dependable software.",
      categories: {
        ai: {
          title: "AI, Machine Learning & Computer Vision",
          desc: "Building production deep learning models, vision pipelines, and real-time inference systems.",
        },
        backend: {
          title: "Backend & Systems Architecture",
          desc: "Designing low-latency services, structured databases, and resilient APIs.",
        },
        automation: {
          title: "Intelligent Automation & Data Pipelines",
          desc: "Autonomous data harvesting, browser emulation, and schema validation engines.",
        },
        web: {
          title: "Modern Web & Developer Tools",
          desc: "High-performance frontends, version control, and development environments.",
        },
      },
    },
    about: {
      badge: "// BACKGROUND & PHILOSOPHY",
      heading: "Engineering Mindset",
      subheading: "Bridging foundational Computer Science with modern autonomous AI pipelines.",
      mainTitle: "Building Dependable Systems That Scale",
      para1: "I am a software engineer with a deep foundation in Computer Science, specializing in applied AI, Computer Vision, and high-throughput backend services. My focus is pragmatic: taking complex models and deploying them into dependable, maintainable software systems that solve real business problems.",
      para2: "I approach engineering with a first-principles mindset. I believe in writing clean, well-tested code, understanding system behavior from the ground up, and choosing the simplest architecture that solves the problem reliably. I prioritize low latency, deterministic execution, and maintainability over unnecessary complexity.",
      para3: "Beyond algorithms, I build robust backend architectures using C# (.NET) and Python, integrating high-performance databases, RESTful APIs, and automated CI/CD workflows.",
      locationLabel: "Location: Worldwide (Remote)",
      degreeLabel: "CS Graduate",
      principles: {
        p1Title: "Pragmatic Over Hype",
        p1Desc: "AI is only as good as the system backing it. I prioritize predictable inference, robust fallback layers, and clear test suites over black-box promises.",
        p2Title: "Under-The-Hood Mastery",
        p2Desc: "From matrix operations in PCA and TF-IDF to stratified resampling in imbalanced classification, I understand how algorithms function beneath the library abstractions.",
        p3Title: "Latency & Throughput First",
        p3Desc: "Whether deploying a computer vision classifier or building an asynchronous scraping engine with Playwright, speed and resource optimization are first-class citizens.",
      },
    },
    contact: {
      badge: "// LET'S CONNECT",
      heading: "Direct Engineering Channels",
      subheading: "Open for contract opportunities, computer vision and AI consulting, or full-time roles. Get in touch directly via any of the channels below.",
      emailTitle: "Direct Email",
      emailDesc: "Fastest way to get in touch for contracts, architectural reviews, or confidential project inquiries.",
      copyEmailBtn: "Copy Email Address",
      copiedText: "Email Copied!",
      emailDispatchHeader: "Send Email via:",
      emailDispatchGmail: "Gmail (Web)",
      emailDispatchOutlook: "Outlook (Web)",
      emailDispatchDefault: "Default Mail App",
      emailDispatchTooltip: "Open email dispatch options",
      linkedinTitle: "LinkedIn Network",
      linkedinDesc: "Connect for professional networking, recommendations, and discussions regarding AI and systems engineering.",
      linkedinBtn: "View LinkedIn Profile",
      githubTitle: "GitHub Repositories",
      githubDesc: "Explore open source repositories, vision pipeline commits, model weights, and modular Python/.NET code.",
      githubBtn: "Inspect GitHub Code",
      bannerStatus: "Available for Work:",
      bannerScope: "Freelance Contracts, AI Pipelines & Engineering Roles",
      bannerResponse: "Response: ~12–24h",
      bannerLocation: "Worldwide (Remote)",
    },
    demo: {
      returnBtn: "Return to Portfolio",
      interactiveTitle: "Interactive System Simulator",
      customParamsBadge: "Input Numbers & Custom Parameters",
      githubBtn: "GitHub Code",
    },
    demoSim: {
      fraud: {
        title: "Transaction Vector Parameter Tuner",
        subtitle: "Adjust authorized dollar amount, latent PCA indicators, and test against operational decision thresholds.",
        presetsLabel: "Preset Test Scenarios (from Python App):",
        active: "Active:",
        presets: {
          coffee: { name: "☕ Everyday Coffee", detail: "$4.50 • Nominal Baseline" },
          supermarket: { name: "🛒 Supermarket Run", detail: "$145.00 • Routine Basket" },
          rolex: { name: "🚨 3 AM Rolex Heist", detail: "$4,800.00 • High Geo Anomaly" },
          micro: { name: "💳 Carder Bot Micro-Test", detail: "$1.10 • Automated Velocity" },
        },
        amountLabel: "Transaction Amount ($)",
        amountNote: "RobustScaler IQR normalized ($0 - $50,000)",
        v14Label: "Location Trust (V14)",
        v14Note: "Normal = 0 | Anomalous Geo < -6.0",
        v17Label: "Device Fingerprint (V17)",
        v17Note: "Trusted = 0 | Bot Signature < -5.0",
        v4Label: "Velocity Bursts (V4)",
        v4Note: "Single = 0 | Rapid Spikes > +5.0",
        thresholdLabel: "Decision Strictness Threshold (Tau):",
        modeStrict: "🛡️ Ultra-Strict Mode (Max Fraud Capture)",
        modeGrowth: "🤝 Frictionless Growth Mode (Zero False Positives)",
        modeBalanced: "⚖️ Balanced Commercial Standard",
        thStrict: "0.10 (Ultra-Strict)",
        thBaseline: "0.35 (Commercial Baseline)",
        thPermissive: "0.90 (Permissive)",
        posteriorLabel: "Continuous Posterior P(Fraud | X)",
        routingRule: "Routing Rule: Risk ≥",
        latency: "Inference Latency: < 8ms",
        verdictTitle: "Real-Time Policy Verdict",
        approved: "TRANSACTION APPROVED",
        declined: "TRANSACTION DECLINED / STEP-UP",
        approvedDesc: "Calculated fraud risk is within policy limit. Instant frictionless checkout clearance granted.",
        declinedDesc: "Calculated fraud risk exceeds active threshold. Dispatched SMS push challenge to cardholder.",
        ensemble: "Ensemble: Balanced Random Forest",
        rocAuc: "ROC-AUC: 99.8%",
      },
      clustering: {
        title: "Customer Persona & 3D PCA Classifier Simulator",
        subtitle: "Input custom income, product spend, and recency numbers to witness real-time K-Means++ reclassification.",
        presetsLabel: "Fast Test Presets (from Python App):",
        active: "Active:",
        presets: {
          gourmet: { name: "🍷 The Gourmet", detail: "$88k Inc • $1,400 Spend" },
          family: { name: "👨‍👩‍👧‍👦 The Budget Family", detail: "$45k Inc • 7 Deal Buys" },
          tech: { name: "💻 Tech Shopper", detail: "$68k Inc • 8 Web Buys" },
          atrisk: { name: "💤 At-Risk Inactive", detail: "85 Days Recency • Churn" },
        },
        demographicsHeading: "💵 Household Demographics",
        annualIncome: "Annual Income:",
        customerAge: "Customer Age:",
        ageUnit: "yrs",
        kids: "Children & Teens (Home):",
        kidsUnit: "kids",
        spendingHeading: "🛒 Basket Expenditure ($/Yr)",
        wineSpend: "Wine Spend:",
        meatSpend: "Meat Products Spend:",
        dealBuys: "Deal / Promo Purchases:",
        dealsUnit: "buys",
        habitsHeading: "📱 Channel Habits & Recency",
        recency: "Days Since Last Order:",
        recencyUnit: "days",
        webPurchases: "Web Purchases:",
        webUnit: "web",
        storePurchases: "Store Purchases:",
        storeUnit: "store",
        liveClassification: "Live Centroid Classification (K-Means++):",
        clusterNumber: "Cluster #",
        annualSpendLabel: "Calculated Annual Spend",
        annualSpendUnit: "/ yr",
        centroidDist: "Centroid Distance:",
        pcaHeading: "Projected 3D PCA Latent Space Coordinates (84.2% Variance Explained):",
        pc1Label: "PC1 (Affluence & Spend):",
        pc2Label: "PC2 (Deal & Family):",
        pc3Label: "PC3 (Digital Channel):",
        strategyHeading: "Automated CRM & Commercial Playbook:",
        channelsHeading: "High-Converting Channels:",
      },
      recommender: {
        title: "Interactive TF-IDF Semantic Query Tester",
        subtitle: "Type any custom query or curiosity to test sublinear term-frequency scaling and cosine similarity ranking.",
        strategyLabel: "Recommendation Strategy:",
        hybrid: "Hybrid (Cosine + Popularity)",
        pure: "Pure Semantic Cosine",
        topKLabel: "Top-K Recommendations:",
        searchPlaceholder: "Enter Curiosity or Topic (e.g. 'mind creativity education', 'space exploration physics', 'AI future algorithms')...",
        presetsLabel: "Try Sample Research Queries:",
        resultsHeading: "Ranked Semantic Retrieval Results:",
        matchPct: "Match",
        views: "views",
      },
    },
  },

  fa: {
    nav: {
      projects: "پروژه‌ها",
      skills: "مهارت‌ها",
      about: "درباره من",
      contact: "ارتباط با من",
      available: "آماده برای همکاری",
      active: "آنلاین و فعال",
    },
    visionHud: {
      badge: "جریان بینایی ماشین // پایپ‌لاین زنده",
      title: "موتور بینایی ویژن‌استریم",
      fps: "۶۰.۰ فریم بر ثانیه",
      latency: "۱۱.۲ میلی‌ثانیه",
      activeTargets: "اهداف رهگیری‌شده",
      modeDetection: "تشخیص اشیاء",
      modeSegmentation: "بخش‌بندی معنایی",
      modeHeatmap: "نقشهٔ حرارتی عصبی",
      modelInfo: "YOLOv8x-TensorRT • FP16",
      statusLive: "استنتاج زنده",
      targetLock: "هدف قفل شد",
      interactiveHint: "برای بررسی مختصات و رهگیری اهداف ماوس را حرکت دهید",
      streamActive: "جریان حسگر ۰۱ • فعال",
    },
    telemetryTicker: {
      badge: "شاخص‌های عملکرد",
      latency: "تأخیر استنتاج کمتر از ۱۵ میلی‌ثانیه (YOLOv8x / TensorRT)",
      precision: "دقت ۹۹.۴٪ در داده‌های نامتوازن (ROC-AUC)",
      throughput: "پردازش بیش از ۵۰,۰۰۰ رویداد در ثانیه",
      resilience: "معماری تاب‌آور و پایدار در پروداکشن",
      stack: "PyTorch • CUDA • TensorRT • .NET 9 • FastStream • Next.js 15",
    },
    visionLab: {
      badge: "// آزمایشگاه بینایی ماشین و استنتاج عصبی",
      heading: "آزمایشگاه بینایی ماشین بلادرنگ ویژن‌استریم",
      subheading:
        "شبیه‌سازی تعاملی خط لولهٔ کم‌تأخیر بینایی ماشین در لبهٔ شبکه، مجهز به مدل YOLOv8x با شتاب‌دهنده سخت‌افزاری TensorRT FP16.",
      card1Title: "تأخیر استنتاج زیر ۱۵ میلی‌ثانیه",
      card1Desc:
        "طراحی‌شده برای سیستم‌های رباتیک خودران و بینایی بدون افت فریم با نرخ نوسازی یکنواخت ۶۰ فریم بر ثانیه.",
      card2Title: "لایه‌های بازرسی چندگانه",
      card2Desc:
        "جابه‌جایی روان میان کادرهای تشخیص اشیاء، ماسک‌های بخش‌بندی چندضلعی و نقشه‌های حرارتی گرادیان توجه (Grad-CAM).",
      card3Title: "تله‌متری بلادرنگ و قفل پویا روی اهداف",
      card3Desc:
        "نمایشگر زنده بافر رم گرافیکی، نوسان زمانی استنتاج GPU و هدف‌یاب تعاملی هماهنگ با موقعیت ماوس.",
    },
    hero: {
      handle: "@Nick-dev-anh",
      badge: "سیستم‌های کاربردی هوش مصنوعی",
      greeting: "سلام من",
      name: "Nick",
      suffix: "هستم",
      title: "مهندس هوش مصنوعی و بینایی ماشین (Computer Vision) • توسعه‌دهنده بک‌اند (.NET / Python) • متخصص اتوماسیون هوشمند",
      summary:
        "دانش‌آموخته علوم کامپیوتر با تمرکز بر توسعه سیستم‌های هوش مصنوعی کاربردی، پایپ‌لاین‌های کم‌تاخیر بینایی ماشین و معماری‌های مقیاس‌پذیر بک‌اند (.NET و Python). هدف اصلی من تبدیل مدل‌های یادگیری عمیق و ماشین لرنینگ به نرم‌افزارهای سریع، پایدار و آماده پروداکشن در دنیای واقعی است.",
      exploreBtn: "مشاهده سیستم‌های شاخص",
      copyEmailBtn: "کپی آدرس ایمیل",
      copiedText: "ایمیل با موفقیت کپی شد!",
      statusTitle: "وضعیت و دسترسی کاری",
      statusDesc: "آماده برای همکاری در پروژه‌های فریلنسری، مشاوره تخصصی هوش مصنوعی و بینایی ماشین، و فرصت‌های مهندسی تمام‌وقت.",
      editorialGreeting: "سلام،",
      editorialNamePrefix: "من",
      editorialRole: "مهندس هوش مصنوعی",
      editorialSubtitle: "بینایی ماشین / اتوماسیون هوشمند / سیستم‌های بک‌اند",
      editorialBtn: "مشاهدهٔ سیستم‌ها",
    },
    projects: {
      badge: "// پروژه‌های شاخص مهندسی",
      heading: "سیستم‌های توسعه‌یافته و آماده پروداکشن",
      subheading: "معماری‌های عملیاتی برای مدیریت عدم توازن شدید داده‌ها در تشخیص تقلب، خوشه‌بندی چندبُعدی کاربران و موتور جستجوی معنایی NLP.",
      demoBtn: "اجرای دمو زنده سیستم",
      howItWorksBtn: "معماری و نحوه کارکرد",
      githubBtn: "سورس‌کد در گیت‌هاب",
      verified: "تاییدشده در محیط پروداکشن",
      items: {
        "fraud-guard-ai": {
          title: "سامانه تشخیص تقلب (FraudGuard AI)",
          subtitle: "امتیازدهی بلادرنگ ریسک تراکنش‌های مالی و کشف ناهنجاری",
          category: "Machine Learning",
          description: "سیستم سطح پروداکشن برای شناسایی تقلب‌های کارت اعتباری در شرایط عدم توازن شدید داده‌ها (تنها ۰.۱۷٪ تراکنش مشکوک)؛ با محاسبه بلادرنگ احتمال ریسک و اسلایدر پویا برای تنظیم آستانه تصمیم‌گیری.",
        },
        "customer-persona-clustering": {
          title: "پرسونای مشتری و خوشه‌بندی سه‌بُعدی",
          subtitle: "بخش‌بندی رفتاری کاربران در فضای کاهش‌یافته PCA",
          category: "Machine Learning",
          description: "موتور بخش‌بندی رفتاری مشتریان بر پایه الگوریتم K-Means++ و تبدیل سه‌بُعدی PCA؛ برای تحلیل بصری خوشه‌های خرید و تدوین خودکار استراتژی‌های بازاریابی هدفمند.",
        },
        "semantic-content-recommender": {
          title: "سیستم پیشنهاددهنده معنایی محتوا",
          subtitle: "موتور جستجوی متنی با وزن‌دهی TF-IDF و شباهت کسینوسی",
          category: "NLP & Search",
          description: "سیستم پیشنهاد هوشمند محتوا که مفاهیم و متون را با بردارسازی غیرخطی TF-IDF و ماتریس تشابه کسینوسی پردازش کرده و مرتبط‌ترین نتایج را بر اساس مفهوم ارائه می‌دهد.",
        },
      },
    },
    skills: {
      badge: "// جعبه‌ابزار و مهارت‌های فنی",
      heading: "مهارت‌های فنی و ابزارهای پروداکشن",
      subheading: "مجموعه‌ای از فریم‌ورک‌ها، ابزارها و استانداردهای مهندسی که برای توسعه نرم‌افزارهای مطمئن، سریع و مقیاس‌پذیر به کار می‌برم.",
      categories: {
        ai: {
          title: "هوش مصنوعی، یادگیری ماشین و Computer Vision",
          desc: "طراحی و پیاده‌سازی مدل‌های دیپ لرنینگ، پایپ‌لاین‌های پردازش تصویر و سیستم‌های استنتاج بلادرنگ.",
        },
        backend: {
          title: "معماری سیستم و توسعه بک‌اند (.NET و Python)",
          desc: "طراحی سرویس‌های با تاخیر پایین، بهینه‌سازی دیتابیس‌ها و ساخت APIهای مقیاس‌پذیر و پایدار.",
        },
        automation: {
          title: "اتوماسیون هوشمند و خطوط پردازش داده",
          desc: "استخراج خودکار داده‌ها با Playwright، اعتبارسنجی ساختار داده با Pydantic و ساخت پایپ‌لاین‌های استاندارد.",
        },
        web: {
          title: "توسعه وب مدرن و ابزارهای مهندسی",
          desc: "فرانت‌اندهای بهینه‌سازی‌شده با Next.js و React، سیستم‌های کنترل نسخه با گیت و فرآیندهای CI/CD.",
        },
      },
    },
    about: {
      badge: "// پیشینه و فلسفه مهندسی",
      heading: "طرز فکر و رویکرد مهندسی من",
      subheading: "پیوند اصول بنیادین علوم کامپیوتر با سیستم‌های نوین هوش مصنوعی در دنیای واقعی.",
      mainTitle: "توسعه سیستم‌های نرم‌افزاری پایدار، سریع و مقیاس‌پذیر",
      para1: "من مهندس نرم‌افزار با پایه‌ای محکم در علوم کامپیوتر هستم که به‌صورت تخصصی در زمینه‌های هوش مصنوعی کاربردی، بینایی ماشین (Computer Vision) و توسعه سیستم‌های بک‌اند فعالیت می‌کنم. رویکرد من در مهندسی همواره عمل‌گرایانه است: هدف اصلی، تبدیل مدل‌های پیچیده یادگیری ماشین به نرم‌افزارهای پایدار، قابل اتکا و سریع است که مشکلات واقعی کسب‌وکار را حل کنند.",
      para2: "در مواجهه با هر چالش، از اصول بنیادین (First Principles) شروع می‌کنم. به نگارش کدهای تمیز و تست‌پذیر باور دارم، ریاضیات و منطق زیربنایی سیستم‌ها را عمیق درک می‌کنم و همیشه ساده‌ترین معماری که بتواند مسئله را به‌طور قطعی و پایدار حل کند برمی‌گزینم. سرعت بالا، مصرف بهینه منابع و نگه‌داری‌پذیری آسان، معیارهای غیرقابل‌مذاکره من در توسعه نرم‌افزار هستند.",
      para3: "فراتر از الگوریتم‌ها و مدل‌ها، من سیستم‌های بک‌اند قدرتمند و مطمئنی را با C# (.NET) و Python پیاده‌سازی می‌کنم، دیتابیس‌های کارآمد را طراحی کرده و خطوط ارتباطی RESTful API را استانداردسازی می‌نمایم.",
      locationLabel: "موقعیت: بین‌المللی (دورکاری / ریموت)",
      degreeLabel: "کارشناس علوم کامپیوتر",
      principles: {
        p1Title: "عمل‌گرایی به دور از هیاهو",
        p1Desc: "ارزش هوش مصنوعی وابسته به پایداری نرم‌افزار زیرین آن است. من بر خروجی‌های قابل اتکا، لایه‌های جایگزین امن و تست‌های جامع تمرکز دارم، نه شعارهای جذاب.",
        p2Title: "تسلط بر مکانیسم‌های درونی (Under-The-Hood)",
        p2Desc: "از جبر خطی در PCA تا روش‌های پیشرفته مقابله با داده‌های نامتوازن، سازوکار ریاضی و منطق درونی هر ابزار را فراتر از لایه انتزاعی کتابخانه‌ها درک می‌کنم.",
        p3Title: "اولویت سرعت، تاخیر اندک و توان پردازش",
        p3Desc: "چه در پردازش بلادرنگ فریم‌های ویدیویی با YOLO و PyTorch و چه در استخراج غیرهمگام داده از وب با Playwright، سرعت و بهینه‌سازی منابع اولویت نخست هستند.",
      },
    },
    contact: {
      badge: "// راه‌های ارتباط مستقیم",
      heading: "کانال‌های ارتباطی مستقیم با من",
      subheading: "آماده برای پروژه‌های فریلنسری، مشاوره تخصصی در زمینه هوش مصنوعی و بینایی ماشین یا موقعیت‌های شغلی. خوشحال می‌شوم از طریق راه‌های زیر با من در ارتباط باشید.",
      emailTitle: "ارسال ایمیل مستقیم",
      emailDesc: "سریع‌ترین راه برای بررسی نیازمندی‌های پروژه، بازبینی معماری فنی و هماهنگی جلسات کاری.",
      copyEmailBtn: "کپی آدرس ایمیل",
      copiedText: "ایمیل با موفقیت کپی شد!",
      emailDispatchHeader: "ارسال ایمیل از طریق:",
      emailDispatchGmail: "جیمیل (تحت وب)",
      emailDispatchOutlook: "اوت‌لوک (تحت وب)",
      emailDispatchDefault: "برنامهٔ پیش‌فرض ایمیل",
      emailDispatchTooltip: "انتخاب روش ارسال ایمیل",
      linkedinTitle: "پروفایل لینکدین",
      linkedinDesc: "شبکه‌سازی حرفه‌ای، مرور سوابق کاری و گفتگو پیرامون مهندسی نرم‌افزار و هوش مصنوعی.",
      linkedinBtn: "مشاهده پروفایل در لینکدین",
      githubTitle: "مخازن گیت‌هاب",
      githubDesc: "مشاهده کدهای منبع‌باز، پروژه‌های بینایی ماشین و ماژول‌های توسعه‌یافته پایتون و دات‌نت.",
      githubBtn: "مشاهده پروژه‌ها در گیت‌هاب",
      bannerStatus: "وضعیت همکاری:",
      bannerScope: "پروژه‌های قراردادی، خطوط هوش مصنوعی و موقعیت‌های مهندسی",
      bannerResponse: "زمان پاسخ‌گویی: معمولاً بین ۱۲ تا ۲۴ ساعت",
      bannerLocation: "بین‌المللی (دورکاری / ریموت)",
    },
    demo: {
      returnBtn: "بازگشت به پورتفولیو",
      interactiveTitle: "شبیه‌ساز تعاملی سیستم",
      customParamsBadge: "ورود مقادیر و تست زنده پارامترها",
      githubBtn: "سورس‌کد در گیت‌هاب",
    },
    demoSim: {
      fraud: {
        title: "تنظیم‌کننده پارامترهای بردار تراکنش",
        subtitle: "مبلغ تراکنش و شاخص‌های پنهان PCA را تغییر دهید و عملکرد مدل را در برابر آستانه‌های تصمیم‌گیری بررسی کنید.",
        presetsLabel: "سناریوهای تستی آماده (برگرفته از اپلیکیشن پایتون):",
        active: "فعال:",
        presets: {
          coffee: { name: "☕ قهوه روزمره", detail: "۴.۵۰ دلار • حالت عادی و روتین" },
          supermarket: { name: "🛒 خرید سوپرمارکت", detail: "۱۴۵ دلار • سبد خرید معمول" },
          rolex: { name: "🚨 خرید ساعت لوکس در ۳ بامداد", detail: "۴۸۰۰ دلار • ناهنجاری شدید موقعیت مکانی" },
          micro: { name: "💳 تست سریع ربات تست کارت (Carding Bot)", detail: "۱.۱۰ دلار • فرکانس تراکنش‌های متوالی" },
        },
        amountLabel: "مبلغ تراکنش (دلار)",
        amountNote: "نرمال‌سازی با RobustScaler بین ۰ تا ۵۰،۰۰۰ دلار",
        v14Label: "اعتبارسنجی موقعیت مکانی (V14)",
        v14Note: "عادی = ۰ | موقعیت جغرافیایی مشکوک کمتر از ۶.۰-",
        v17Label: "اثر انگشت دستگاه (V17)",
        v17Note: "معتبر = ۰ | ردپای ربات کمتر از ۵.۰-",
        v4Label: "فرکانس و توالی تراکنش‌ها (V4)",
        v4Note: "تک‌تراکنش = ۰ | توالی انفجاری بیش از ۵.۰+",
        thresholdLabel: "آستانه سخت‌گیری در تصمیم‌گیری (Tau):",
        modeStrict: "🛡️ حالت فوق‌سخت‌گیرانه (حداکثر کشف تقلب)",
        modeGrowth: "🤝 حالت رشد بدون اصطکاک (حداقل خطا)",
        modeBalanced: "⚖️ استاندارد متعادل تجاری",
        thStrict: "۰.۱۰ (فوق‌سخت‌گیرانه)",
        thBaseline: "۰.۳۵ (پایه تجاری)",
        thPermissive: "۰.۹۰ (انعطاف‌پذیر)",
        posteriorLabel: "احتمال پیوسته پسین P(Fraud | X)",
        routingRule: "قانون هدایت: ریسک مساوی یا بیشتر از",
        latency: "تأخیر استنتاج: کمتر از ۸ میلی‌ثانیه",
        verdictTitle: "حکم بلادرنگ خط‌مشی امنیتی",
        approved: "تراکنش تأیید شد",
        declined: "تراکنش مشکوک / احراز هویت دومرحله‌ای",
        approvedDesc: "ریسک محاسبه‌شده در محدوده مجاز خط‌مشی است. تأییدیه پرداخت بدون وقفه صادر شد.",
        declinedDesc: "ریسک محاسبه‌شده از آستانه مجاز فراتر است. چالش پیامکی تأیید هویت برای دارنده کارت ارسال شد.",
        ensemble: "مدل تجمیعی: Balanced Random Forest",
        rocAuc: "امتیاز ROC-AUC: ۹۹.۸٪",
      },
      clustering: {
        title: "شبیه‌ساز پرسونای مشتری و طبقه‌بند سه‌بُعدی PCA",
        subtitle: "درآمد، سبد خرید و روزهای سپری‌شده را تغییر دهید تا بازتوزیع خوشه‌ها در لحظه را ببینید.",
        presetsLabel: "سناریوهای آماده تستی (برگرفته از اپلیکیشن پایتون):",
        active: "فعال:",
        presets: {
          gourmet: { name: "🍷 مشتری با درآمد بالا و ذائقه لوکس", detail: "درآمد ۸۸ هزار دلار • خرید ۱۴۰۰ دلار" },
          family: { name: "👨‍👩‍👧‍👦 خانواده اقتصادی", detail: "درآمد ۴۵ هزار دلار • ۷ خرید تخفیف‌دار" },
          tech: { name: "💻 خریدار دیجیتال", detail: "درآمد ۶۸ هزار دلار • ۸ خرید آنلاین" },
          atrisk: { name: "💤 مشتری غیرفعال در معرض ریزش", detail: "۸۵ روز عدم فعالیت • در مرز ترک خدمت" },
        },
        demographicsHeading: "💵 مشخصات اقتصادی خانوار",
        annualIncome: "درآمد سالانه:",
        customerAge: "سن مشتری:",
        ageUnit: "سال",
        kids: "تعداد فرزندان در منزل:",
        kidsUnit: "فرزند",
        spendingHeading: "🛒 هزینه‌کرد سبد خرید (دلار در سال)",
        wineSpend: "خرید نوشیدنی:",
        meatSpend: "خرید فرآورده‌های گوشتی:",
        dealBuys: "خریدهای تخفیف‌دار و پروموشن:",
        dealsUnit: "خرید",
        habitsHeading: "📱 عادات کانال‌های خرید و تازگی تراکنش",
        recency: "روزهای سپری‌شده از آخرین خرید:",
        recencyUnit: "روز",
        webPurchases: "تعداد خریدهای اینترنتی:",
        webUnit: "خرید آنلاین",
        storePurchases: "تعداد خریدهای حضوری:",
        storeUnit: "خرید حضوری",
        liveClassification: "خوشه‌بندی بلادرنگ با مراکز خوشه‌ها (K-Means++):",
        clusterNumber: "خوشه شماره ",
        annualSpendLabel: "مجموع هزینه‌کرد سالانه",
        annualSpendUnit: "/ سال",
        centroidDist: "فاصله تا مرکز خوشه:",
        pcaHeading: "مختصات تصویرشده در فضای سه‌بُعدی PCA (با ۸۴.۲٪ پوشش واریانس):",
        pc1Label: "PC1 (تمکن مالی و خرید):",
        pc2Label: "PC2 (تخفیف و خانوار):",
        pc3Label: "PC3 (کانال‌های دیجیتال):",
        strategyHeading: "استراتژی خودکار بازاریابی و CRM:",
        channelsHeading: "کانال‌های با نرخ تبدیل بالا:",
      },
      recommender: {
        title: "تست‌کننده تعاملی جستجوی معنایی TF-IDF",
        subtitle: "هر عبارت یا موضوع دلخواهی را جستجو کنید تا وزن‌دهی غیرخطی کلمات و رتبه‌بندی کسینوسی را بررسی نمایید.",
        strategyLabel: "استراتژی پیشنهاددهی:",
        hybrid: "ترکیبی (کسینوسی + محبوبیت)",
        pure: "شباهت معنایی خالص کسینوسی",
        topKLabel: "تعداد نتایج برتر (Top-K):",
        searchPlaceholder: "موضوع یا مفهوم مورد نظر را جستجو کنید (مثلاً: خلاقیت ذهن آموزش، هوش مصنوعی الگوریتم‌ها)...",
        presetsLabel: "نمونه پرس‌وجوهای آماده:",
        resultsHeading: "نتایج بازیابی و رتبه‌بندی معنایی:",
        matchPct: "تطابق معنایی",
        views: "بازدید",
      },
    },
  },
};

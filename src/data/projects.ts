import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "fraud-guard-ai",
    title: "FraudGuard AI",
    subtitle: "Real-Time Transaction Risk Scoring & Anomaly Detection",
    category: "Machine Learning",
    description:
      "A production-grade credit card fraud detection system engineered to operate under extreme real-world class imbalance (only 0.17% fraudulent transactions), delivering low-latency continuous risk probability scoring, cost-sensitive decision boundaries, and interactive forensic audits.",
    problem:
      "Financial fraud occurs in less than 2 out of every 1,000 transactions (0.172% class ratio). Standard classifiers achieve 99.8% dummy accuracy simply by predicting 'No Fraud', completely missing catastrophic breaches while standard scaling techniques fail due to heavy-tailed dollar outliers.",
    solution:
      "Engineered an end-to-end resilient pipeline using RobustScaler (resistant to extreme monetary outliers via median/IQR) and Balanced Random Forest ensembles with cost-sensitive threshold adjustment. Integrated dynamic risk scoring and an interactive decision slider for compliance officers.",
    metrics: [
      { label: "ROC-AUC Score", value: "99.8%" },
      { label: "Class Imbalance", value: "0.17% Fraud" },
      { label: "Inference Latency", value: "< 35ms" },
      { label: "Architecture", value: "Balanced RF" }
    ],
    techStack: [
      "Python",
      "Scikit-Learn",
      "Imbalanced-Learn",
      "RobustScaler",
      "Balanced Random Forest",
      "Streamlit",
      "Pandas",
      "NumPy"
    ],
    githubUrl: "https://github.com/Nick-dev-anh/credit-card-fraud-detection",
    liveUrl: "http://localhost:8501",
    featured: true,
    pipeline: [
      {
        step: 1,
        title: "Ingestion & RobustScaler Conditioning",
        description: "Raw transaction features (Amount, Time, PCA V1-V28) pass through a RobustScaler.",
        technicalDetail:
          "Scales features using the median and Interquartile Range (IQR = Q3 - Q1): x' = (x - median)/IQR. Unlike StandardScaler or MinMaxScaler, this isolates extreme dollar outliers ($0 to $25,000+) without compressing normal transaction variance.",
        badge: "RobustScaler"
      },
      {
        step: 2,
        title: "Stratified Bootstrap & Balanced Ensemble",
        description: "Evaluates fraud patterns using Balanced Random Forest with cost-sensitive learning.",
        technicalDetail:
          "Instead of synthetic SMOTE generation (which risks interpolating non-existent fraud modes in high-dimensional PCA spaces), each decision tree independently draws a bootstrap sample of the minority fraud class paired with an equal-sized random subsample of the majority class, achieving 1:1 local training parity.",
        badge: "Balanced RF"
      },
      {
        step: 3,
        title: "Continuous Probability Calibration",
        description: "Calculates precise continuous risk probability (0.0% to 100.0%) for every swipe.",
        technicalDetail:
          "Extracts calibrated posterior class probabilities (P(Fraud|X)) via ensemble tree vote aggregation rather than naive binary labels, enabling enterprise risk classification into Low (<15%), Review/MFA Challenge (15-60%), and Block (>60%) tiers.",
        badge: "Risk Engine"
      },
      {
        step: 4,
        title: "Configurable Decision Thresholding",
        description: "Risk score is evaluated against an adjustable operational decision boundary.",
        technicalDetail:
          "Provides risk officers with an interactive threshold slider (tau in [0.10, 0.85]) to navigate the Precision-Recall curve, directly balancing customer transaction friction against financial loss prevention.",
        badge: "Threshold Slider"
      }
    ],
    keyDecisions: [
      "Adopted Balanced Random Forest over synthetic SMOTE oversampling to eliminate synthetic boundary artifacts in 28-dimensional PCA latent space.",
      "Standardized transaction Amount using RobustScaler (median/IQR) rather than z-score to prevent multimillion-dollar extreme outliers from compressing model weight gradients.",
      "Decoupled model posterior probability generation from binary classification via dynamic thresholding (tau), allowing compliance teams to adjust sensitivity in response to live fraud waves."
    ]
  },
  {
    id: "customer-persona-clustering",
    title: "Customer Persona & 3D Clustering",
    subtitle: "Unsupervised Customer Segmentation & PCA Dimensionality Space",
    category: "Machine Learning",
    description:
      "An unsupervised behavioral segmentation engine that maps multi-dimensional customer transactional data into clear, actionable demographic and spending cohorts with 3D spatial visualization and rigorous statistical validation.",
    problem:
      "Businesses struggle to personalize marketing campaigns when customer datasets contain dozens of correlated continuous and categorical features with no pre-existing ground-truth labels and distinct feature scales.",
    solution:
      "Implemented K-Means++ clustering backed by Principal Component Analysis (PCA) to compress high-dimensional feature spaces into 3 principal components, exposing distinct behavioral segments like High-Value Spenders, Value Shoppers, and Inactive Churn Risks with Elbow and Silhouette verification.",
    metrics: [
      { label: "Optimal Clusters", value: "K = 4 Cohorts" },
      { label: "Variance Explained", value: "84.2% (3 PCs)" },
      { label: "Dimensionality", value: "3D PCA Space" },
      { label: "Algorithm", value: "K-Means++" }
    ],
    techStack: [
      "Python",
      "K-Means++",
      "PCA (3D)",
      "Scikit-Learn",
      "Plotly",
      "Pandas",
      "Streamlit"
    ],
    githubUrl: "https://github.com/Nick-dev-anh/customer-segmentation-clustering",
    liveUrl: "http://localhost:8502",
    featured: false,
    pipeline: [
      {
        step: 1,
        title: "Multivariate Feature Standardization",
        description: "Customer behavioral vectors (Recency, Frequency, Monetary Value, Demographics) are standardized.",
        technicalDetail:
          "StandardScaler applies z-score normalization (z = (x - mu)/sigma) across continuous RFM metrics, ensuring distance-based clustering is not disproportionately biased by high-magnitude currency values.",
        badge: "StandardScaler"
      },
      {
        step: 2,
        title: "PCA Orthogonal Projection",
        description: "Compresses correlated behavioral dimensions into 3 orthogonal principal components.",
        technicalDetail:
          "Performs eigen-decomposition of the feature covariance matrix to project N-dimensional customer vectors into 3 principal axes (PC1, PC2, PC3), capturing 84.2% cumulative explained variance while eliminating multicollinearity for interactive 3D spatial analysis.",
        badge: "PCA (n=3)"
      },
      {
        step: 3,
        title: "K-Means++ Centroid Seeding",
        description: "Clusters customers into distinct behavioral cohorts using K-Means++ initialization.",
        technicalDetail:
          "Employs D^2-weighted probabilistic centroid seeding (Arthur & Vassilvitskii) to prevent convergence to suboptimal local minima, achieving an O(log k) competitive ratio against optimal clustering error.",
        badge: "K-Means++"
      },
      {
        step: 4,
        title: "Elbow WCSS & Silhouette Validation",
        description: "Validates structural cluster separation using Elbow curve analysis and Silhouette coefficients.",
        technicalDetail:
          "Cross-verifies the optimal cluster count (K=4) by locating the inflection point on the Within-Cluster Sum of Squares (WCSS) curve and maximizing mean Silhouette coefficients (s(i) = (b(i) - a(i)) / max(a(i), b(i))) with zero negative-silhouette cluster bleeding.",
        badge: "Silhouette & WCSS"
      }
    ],
    keyDecisions: [
      "Selected K-Means++ with D^2 centroid seeding to guarantee theoretical O(log k) competitive bounds and eliminate sensitivity to initial random placement.",
      "Cross-validated optimal cluster count (K=4) via dual convergence: WCSS inertia inflection point and peak Silhouette coefficient validation.",
      "Constructed a 3-component PCA subspace to maximize explained variance (>84%) while enabling real-time WebGL/Plotly 3D visual cohort inspection for marketing executives."
    ]
  },
  {
    id: "semantic-content-recommender",
    title: "Semantic Content Recommender",
    subtitle: "NLP Semantic Discovery & Hybrid Cosine Similarity Engine",
    category: "NLP & Search",
    description:
      "A semantic recommendation system that analyzes text transcripts, synopses, and themes using TF-IDF vectorization and cosine similarity to deliver context-aware, hyper-relevant media recommendations with forensic keyword attribution.",
    problem:
      "Keyword-based search fails when users search for abstract concepts or themes (e.g., 'resilience in the face of failure'), returning zero or irrelevant results because exact keywords are missing and document lengths vary widely.",
    solution:
      "Built an NLP retrieval pipeline that parses titles, speaker tags, and talk transcripts into high-dimensional TF-IDF matrices with sublinear term-frequency scaling, matching conceptual meaning through unit-normalized cosine similarity and multi-factor hybrid ranking.",
    metrics: [
      { label: "Vocabulary Size", value: "25,000+ Tokens" },
      { label: "Search Latency", value: "< 20ms" },
      { label: "Similarity Metric", value: "Cosine Metric" },
      { label: "N-Gram Range", value: "(1, 2) Phrases" }
    ],
    techStack: [
      "Python",
      "TF-IDF Vectorizer",
      "Cosine Similarity",
      "NLTK",
      "Scikit-Learn",
      "REST APIs",
      "Streamlit"
    ],
    githubUrl: "https://github.com/Nick-dev-anh/ted-talks-recommender",
    liveUrl: "http://localhost:8503",
    featured: false,
    pipeline: [
      {
        step: 1,
        title: "NLP Normalization & Tokenization",
        description: "Raw transcripts and metadata are normalized, lowercased, and filtered.",
        technicalDetail:
          "Executes regex tokenization, custom domain stop-word pruning, and morphological lemmatization to compress document noise while preserving root semantic tokens across large speech transcripts.",
        badge: "Tokenization"
      },
      {
        step: 2,
        title: "Sublinear TF-IDF Vector Space Construction",
        description: "Transforms text into high-dimensional sparse vectors using unigram and bigram analysis.",
        technicalDetail:
          "Constructs a 25,000+ dimensional sparse matrix with unigrams and bigrams (1, 2), applying sublinear term frequency scaling (TF_sublinear = 1 + log(TF)) and smooth IDF (log((1 + N)/(1 + df)) + 1) to penalize conversational repetition.",
        badge: "TF-IDF (1,2)"
      },
      {
        step: 3,
        title: "Unit-Normalized Cosine Similarity Matrix",
        description: "Computes the angular distance between query vectors and all corpus representations.",
        technicalDetail:
          "Because TF-IDF feature vectors are L2-unit normalized, cosine similarity reduces to optimized sparse BLAS dot-products: cos(u, v) = u . v in [-1, 1], executing similarity scans across thousands of documents in sub-20ms.",
        badge: "Cosine Metric"
      },
      {
        step: 4,
        title: "Hybrid Re-Ranking & Match Explanations",
        description: "Blends semantic similarity with quality priors and extracts explanatory forensic tags.",
        technicalDetail:
          "Computes a composite score (Score = alpha * Sim_cosine + (1 - alpha) * Rank_prior) and dynamically extracts the top shared high-weight n-grams to display why each talk was recommended.",
        badge: "Hybrid Ranker"
      }
    ],
    keyDecisions: [
      "Implemented sublinear term frequency scaling (1 + log(tf)) to prevent high-frequency conversational terms from disproportionately dominating mathematical vector projections.",
      "Leveraged sparse matrix dot-product equivalence of cosine similarity on L2-normalized vectors to achieve sub-20ms multi-thousand document retrieval without heavy GPU dependencies.",
      "Fused pure semantic vector proximity with normalized engagement metrics in a hybrid re-ranker, resolving the cold-start and niche-relevance dilemma."
    ]
  },
  {
    id: "rag-document-assistant",
    title: "RAG Document Assistant",
    subtitle: "FastAPI Document Ingestion, ChromaDB Retrieval & Grounded Q&A",
    category: "Applied AI & RAG",
    description:
      "An end-to-end Retrieval-Augmented Generation (RAG) backend built with FastAPI, ChromaDB, and the Google Gemini API. It ingests Markdown and plain-text documents, indexes overlapping paragraph chunks with vector embeddings, and answers questions strictly from retrieved context with source citations and refusal guardrails.",
    problem:
      "General-purpose LLM prompts hallucinate or guess when asked about private documentation, internal notes, or project-specific details that do not exist in their pretraining weights.",
    solution:
      "Built an async FastAPI ingestion and query pipeline that splits documents into overlapping paragraph chunks, stores embeddings in ChromaDB with cosine distance, retrieves the top-k matching chunks, and enforces a grounded prompt template that cites sources or refuses when context is insufficient.",
    metrics: [
      { label: "Vector Store", value: "ChromaDB" },
      { label: "Distance Metric", value: "Cosine" },
      { label: "API Layer", value: "FastAPI Async" },
      { label: "Guardrail", value: "Grounded Refusal" }
    ],
    techStack: [
      "Python 3.12",
      "FastAPI",
      "ChromaDB",
      "Google Gemini API",
      "Pydantic V2",
      "Asyncio",
      "Pytest"
    ],
    githubUrl: "https://github.com/Nick-dev-anh/rag-document-assistant",
    featured: true,
    pipeline: [
      {
        step: 1,
        title: "Paragraph & Overlap Chunking",
        description: "Splits uploaded documents into clean, overlapping text chunks.",
        technicalDetail:
          "Normalizes whitespace and segments Markdown or plain-text files along paragraph boundaries with configurable chunk size and token/character overlap so context is not lost across split edges.",
        badge: "Chunking"
      },
      {
        step: 2,
        title: "ChromaDB Cosine Indexing",
        description: "Embeds each chunk and persists vectors with source metadata in ChromaDB.",
        technicalDetail:
          "Generates dense vector embeddings via the Gemini embedding model and stores them in a persistent ChromaDB collection configured with hnsw:space = cosine for normalized angular similarity.",
        badge: "ChromaDB"
      },
      {
        step: 3,
        title: "Top-K Semantic Retrieval",
        description: "Queries ChromaDB to fetch the most relevant context chunks for a user question.",
        technicalDetail:
          "Embeds the incoming user query, runs a top-k nearest-neighbor search against ChromaDB, and filters results by similarity score before assembling the prompt context window.",
        badge: "Top-K Search"
      },
      {
        step: 4,
        title: "Grounded Gemini Generation & Refusal Guardrail",
        description: "Generates answers strictly from retrieved chunks and refuses unsupported queries.",
        technicalDetail:
          "Prompts the Gemini model with explicit grounding instructions and chunk citations; if no chunk passes the relevance threshold or the answer is absent from context, the system returns a deterministic refusal instead of hallucinating.",
        badge: "Grounded LLM"
      }
    ],
    keyDecisions: [
      "Used paragraph-aware chunking with overlap rather than fixed-size character slicing to keep complete thoughts intact for embedding.",
      "Configured ChromaDB with cosine distance so retrieval scores remain comparable regardless of chunk length variations.",
      "Enforced a strict refusal guardrail in both the retrieval threshold and system prompt to prevent ungrounded answers on out-of-scope questions."
    ]
  },
  {
    id: "ai-support-agent",
    title: "Multi-Tenant AI Support Agent",
    subtitle: "LangGraph ReAct Agent with JWT Auth, Async SQL & ChromaDB Tools",
    category: "AI Agents & Backend",
    description:
      "A multi-tenant customer support agent built with FastAPI, LangGraph, async SQLAlchemy 2.0, and ChromaDB. Authenticated users interact with a ReAct reasoning loop that queries their own order records in SQLite and company policy documents in ChromaDB while strictly isolating tenant data.",
    problem:
      "Support agents need to combine structured database lookups (such as order status) with unstructured policy search, without letting prompt injection or LLM tool arguments leak another user's records.",
    solution:
      "Implemented JWT and bcrypt authentication in FastAPI, bound the authenticated user ID via Python closures to LangGraph tools so the model cannot forge tenant IDs, and paired MemorySaver conversation checkpointing with hybrid async SQL and ChromaDB retrieval.",
    metrics: [
      { label: "Agent Loop", value: "LangGraph ReAct" },
      { label: "Auth & Security", value: "JWT + bcrypt" },
      { label: "Database", value: "Async SQLAlchemy" },
      { label: "Isolation", value: "Closure-Bound" }
    ],
    techStack: [
      "Python 3.12",
      "LangGraph",
      "FastAPI",
      "SQLAlchemy 2.0",
      "ChromaDB",
      "JWT & bcrypt",
      "Pydantic V2",
      "Google Gemini API"
    ],
    githubUrl: "https://github.com/Nick-dev-anh/ai-support-agent",
    featured: true,
    pipeline: [
      {
        step: 1,
        title: "JWT & bcrypt Authentication",
        description: "Secures agent endpoints with hashed credentials and signed bearer tokens.",
        technicalDetail:
          "Hashes user passwords with bcrypt and issues short-lived JWT access tokens via FastAPI dependencies, resolving the verified tenant identity before any agent graph runs.",
        badge: "JWT Auth"
      },
      {
        step: 2,
        title: "Closure-Bound Tenant Tools",
        description: "Binds the authenticated user ID directly inside Python tool closures.",
        technicalDetail:
          "Constructs per-request LangGraph tools where user_id is captured from the verified JWT dependency via closure rather than exposed as an LLM-supplied parameter, preventing cross-tenant data access.",
        badge: "Tenant Isolation"
      },
      {
        step: 3,
        title: "LangGraph ReAct & MemorySaver",
        description: "Orchestrates multi-step reasoning, tool execution, and conversation memory.",
        technicalDetail:
          "Runs a stateful LangGraph ReAct loop with MemorySaver thread checkpointing so the agent can decide when to call SQL or policy tools and retain context across follow-up turns.",
        badge: "LangGraph"
      },
      {
        step: 4,
        title: "Hybrid SQL + Policy Retrieval",
        description: "Combines async SQLAlchemy order queries with ChromaDB policy search.",
        technicalDetail:
          "Routes structured account and order questions to async SQLAlchemy 2.0 queries on SQLite while delegating shipping, refund, and SLA questions to ChromaDB vector retrieval.",
        badge: "Hybrid Tools"
      }
    ],
    keyDecisions: [
      "Bound tenant identity via Python closures instead of passing user_id as a tool argument so prompt injection cannot trick the LLM into querying another user's rows.",
      "Used async SQLAlchemy 2.0 with aiosqlite alongside FastAPI to keep database I/O non-blocking during concurrent agent requests.",
      "Separated structured transactional lookups (SQL) from unstructured FAQ/policy search (ChromaDB) as distinct LangGraph tools for clearer reasoning traces."
    ]
  }
];

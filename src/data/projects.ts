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
    featured: true,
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
    featured: true,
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
  }
];

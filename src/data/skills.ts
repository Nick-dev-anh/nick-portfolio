import { SkillCategory } from "@/types";

export const skillsData: SkillCategory[] = [
  {
    title: "AI, Machine Learning & Computer Vision",
    description: "Building production deep learning models, vision pipelines, and real-time inference systems.",
    iconName: "BrainCircuit",
    skills: [
      { name: "Python", proficiency: "Production", highlight: true },
      { name: "OpenCV", proficiency: "Production", highlight: true },
      { name: "PyTorch & CNNs", proficiency: "Advanced", highlight: true },
      { name: "YOLO Object Detection", proficiency: "Advanced", highlight: true },
      { name: "Scikit-Learn", proficiency: "Production", highlight: true },
      { name: "Imbalanced Learning (Balanced RF)", proficiency: "Production" },
      { name: "TF-IDF & Cosine Similarity", proficiency: "Production" },
      { name: "Prompt Engineering & LLMs", proficiency: "Advanced" }
    ]
  },
  {
    title: "Backend & Systems Architecture",
    description: "Designing low-latency services, structured databases, and resilient APIs.",
    iconName: "Server",
    skills: [
      { name: "C# (.NET)", proficiency: "Production", highlight: true },
      { name: "Microsoft SQL Server", proficiency: "Production", highlight: true },
      { name: "RESTful API Design", proficiency: "Production", highlight: true },
      { name: "Clean Architecture & DI", proficiency: "Advanced" },
      { name: "Entity Framework Core", proficiency: "Advanced" },
      { name: "Relational Schema Design", proficiency: "Production" },
      { name: "Microservices & Asynchronous Tasks", proficiency: "Advanced" }
    ]
  },
  {
    title: "Intelligent Automation & Data Pipelines",
    description: "Autonomous data harvesting, browser emulation, and schema validation engines.",
    iconName: "Bot",
    skills: [
      { name: "Playwright Automation", proficiency: "Production", highlight: true },
      { name: "Pydantic Schemas", proficiency: "Production", highlight: true },
      { name: "BeautifulSoup4", proficiency: "Production" },
      { name: "Pandas & NumPy", proficiency: "Production", highlight: true },
      { name: "Dynamic JS Scraping", proficiency: "Production" },
      { name: "Automated Data Cleaners", proficiency: "Production" },
      { name: "Excel / OpenPyXL Delivery", proficiency: "Production" }
    ]
  },
  {
    title: "Modern Web & Developer Tools",
    description: "High-performance frontends, version control, and development environments.",
    iconName: "Code2",
    skills: [
      { name: "TypeScript", proficiency: "Advanced", highlight: true },
      { name: "Next.js 15 & React 19", proficiency: "Advanced", highlight: true },
      { name: "Tailwind CSS", proficiency: "Production", highlight: true },
      { name: "Git & GitHub Actions", proficiency: "Production", highlight: true },
      { name: "Streamlit UI", proficiency: "Production" },
      { name: "Modern HTML5 & CSS3", proficiency: "Production" },
      { name: "Linux / Bash Shell", proficiency: "Proficient" }
    ]
  }
];

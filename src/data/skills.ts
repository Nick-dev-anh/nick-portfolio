import { SkillCategory } from "@/types";

export const skillsData: SkillCategory[] = [
  {
    title: "LLMs, RAG & AI Agents",
    description: "Building retrieval pipelines, tool-calling workflows, and stateful ReAct agents with Gemini and LangGraph.",
    iconName: "BrainCircuit",
    skills: [
      { name: "LangGraph & ReAct Loops", proficiency: "Hands-on", highlight: true },
      { name: "RAG Pipelines", proficiency: "Core", highlight: true },
      { name: "Tool & Function Calling", proficiency: "Hands-on", highlight: true },
      { name: "Google Gemini API", proficiency: "Core", highlight: true },
      { name: "ChromaDB & Embeddings", proficiency: "Hands-on" },
      { name: "Prompt Engineering", proficiency: "Hands-on" }
    ]
  },
  {
    title: "Python Backend & APIs",
    description: "Designing async REST services, Pydantic V2 schemas, and JWT-authenticated endpoints with FastAPI.",
    iconName: "Server",
    skills: [
      { name: "Python 3.12", proficiency: "Core", highlight: true },
      { name: "FastAPI", proficiency: "Core", highlight: true },
      { name: "Asyncio & httpx", proficiency: "Hands-on", highlight: true },
      { name: "Pydantic V2", proficiency: "Hands-on", highlight: true },
      { name: "JWT Auth & bcrypt", proficiency: "Building With" },
      { name: "RESTful APIs", proficiency: "Core" }
    ]
  },
  {
    title: "Databases & Vector Stores",
    description: "Working with ChromaDB cosine search, async SQLAlchemy 2.0, and clean relational schemas.",
    iconName: "Database",
    skills: [
      { name: "ChromaDB (Cosine Search)", proficiency: "Hands-on", highlight: true },
      { name: "SQLAlchemy 2.0 (Async)", proficiency: "Hands-on", highlight: true },
      { name: "SQLite & SQL", proficiency: "Core", highlight: true },
      { name: "Relational Schema Design", proficiency: "Building With" }
    ]
  },
  {
    title: "Core ML & Developer Tools",
    description: "Applying Scikit-Learn, Pandas, NumPy, PyTorch fundamentals, Git, and async Pytest suites.",
    iconName: "Code2",
    skills: [
      { name: "PyTorch", proficiency: "Foundational" },
      { name: "Scikit-Learn", proficiency: "Hands-on", highlight: true },
      { name: "Pandas & NumPy", proficiency: "Core", highlight: true },
      { name: "Git & GitHub", proficiency: "Core", highlight: true },
      { name: "Pytest (Async Testing)", proficiency: "Building With" }
    ]
  }
];

import { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Nick",
  handle: "@Nick-dev-anh",
  title: "AI Engineer • Computer Vision Engineer • Backend (.NET / Python) • Intelligent Automation Specialist",
  statusText: "Available for freelance contracts & full-time roles",
  email: "nick.dev.anh@gmail.com",
  github: "https://github.com/Nick-dev-anh",
  linkedin: "https://www.linkedin.com/in/nick-dev-anh/",
  location: "Worldwide (Remote)",
  summary:
    "Computer Science graduate engineering real-world AI pipelines, computer vision systems, and resilient backend architectures. I bridge the gap between machine learning models and high-performance, low-latency software.",
  aboutParagraphs: [
    "I am a software engineer with a deep foundation in Computer Science, specializing in applied AI, Computer Vision, and high-throughput backend services. My focus is pragmatic: taking complex models and deploying them into dependable, maintainable software systems that solve real business problems.",
    "I approach engineering with a first-principles mindset. I believe in writing clean, well-tested code, understanding system behavior from the ground up, and choosing the simplest architecture that solves the problem reliably. I prioritize low latency, deterministic execution, and maintainability over unnecessary complexity.",
    "Beyond algorithms, I build robust backend architectures using C# (.NET) and Python, integrating high-performance databases, RESTful APIs, and automated CI/CD workflows."
  ],
  stats: [
    {
      value: "99.8%",
      label: "Anomaly ROC-AUC",
      subtext: "FraudGuard AI Detection"
    },
    {
      value: "< 50ms",
      label: "Model Latency",
      subtext: "Real-time decision inference"
    },
    {
      value: "0.17%",
      label: "Extreme Imbalance",
      subtext: "Handled without data distortion"
    },
    {
      value: "100%",
      label: "Schema Integrity",
      subtext: "Strict Pydantic JSON pipelines"
    }
  ]
};

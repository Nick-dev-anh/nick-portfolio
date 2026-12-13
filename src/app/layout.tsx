import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hamidaskari.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nick | Applied AI & Python Software Developer • LLM Workflows & Pipelines",
  description:
    "Portfolio of Nick (@Nick-dev-anh). Applied AI, autonomous LLM workflows, intelligent Python automation, and resilient backend data pipelines.",
  icons: {
    icon: "/assets/logo.svg",
    shortcut: "/assets/logo.svg",
    apple: "/assets/logo.svg",
  },
  keywords: [
    "Applied AI Developer",
    "Python Developer",
    "LLM Workflows",
    "Agentic AI",
    "LangChain",
    "LlamaIndex",
    "Python Automation",
    "Backend Data Pipelines",
    "FastAPI",
    "Playwright",
    "Pydantic",
    "Machine Learning",
    "Nick Dev"
  ],
  authors: [{ name: "Nick", url: "https://github.com/Nick-dev-anh" }],
  openGraph: {
    title: "Nick | Applied AI & Python Developer",
    description:
      "Building grounded LLM applications, RAG systems, LangGraph AI agents, and FastAPI backends.",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/assets/og_banner.png",
        width: 1200,
        height: 630,
        alt: "Nick - Applied AI & Python Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Nick | Applied AI & Python Developer",
    description:
      "Building grounded LLM applications, RAG systems, LangGraph AI agents, and FastAPI backends.",
    images: ["/assets/og_banner.png"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-[#a8b5c4] dark:bg-obsidian text-slate-950 dark:text-slate-light font-sans antialiased selection:bg-lime selection:text-black transition-colors duration-300">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

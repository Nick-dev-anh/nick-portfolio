import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nick-dev-anh.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nick | AI & Computer Vision Engineer • Backend (.NET / Python)",
  description:
    "Engineering portfolio of Nick (@Nick-dev-anh). Production-grade AI systems, real-time computer vision, intelligent automation, and resilient .NET / Python backend architectures.",
  icons: {
    icon: "/assets/logo.svg",
    shortcut: "/assets/logo.svg",
    apple: "/assets/logo.svg",
  },
  keywords: [
    "AI Engineer",
    "Computer Vision",
    "Machine Learning",
    "Python",
    "C# .NET",
    "OpenCV",
    "YOLO",
    "Playwright",
    "Pydantic",
    "Streamlit",
    "Fraud Detection",
    "Nick Dev"
  ],
  authors: [{ name: "Nick", url: "https://github.com/Nick-dev-anh" }],
  openGraph: {
    title: "Nick | AI & Computer Vision Engineer",
    description:
      "Production-grade AI systems, real-time computer vision, intelligent automation, and resilient .NET / Python architectures.",
    type: "website",
    url: "https://github.com/Nick-dev-anh",
    images: [
      {
        url: "/assets/linkedin_banner.png",
        width: 1584,
        height: 396,
        alt: "Nick - AI & Computer Vision Engineer"
      }
    ]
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

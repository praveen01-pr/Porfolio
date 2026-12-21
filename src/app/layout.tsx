import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://praveenprakash.vercel.app"),
  title: "R. Praveen Prakash | Software Developer & AI/ML Portfolio",
  description:
    "Portfolio of R. Praveen Prakash — Computer Science (Data Science) graduate specializing in full-stack development (React, Spring Boot, Flask) and AI/ML solutions.",
  keywords: [
    "R. Praveen Prakash",
    "Software Developer",
    "Full-Stack Developer",
    "AI ML Portfolio",
    "Data Science",
    "React",
    "Spring Boot",
    "Python",
    "PyTorch",
    "Malla Reddy University",
  ],
  authors: [{ name: "R. Praveen Prakash" }],
  creator: "R. Praveen Prakash",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://praveenprakash.vercel.app",
    title: "R. Praveen Prakash | Software Developer & AI/ML Portfolio",
    description:
      "Building intelligent applications, scalable full-stack software, and AI-powered products.",
    siteName: "R. Praveen Prakash Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "R. Praveen Prakash | Software Developer & AI/ML Portfolio",
    description:
      "Building intelligent applications, scalable full-stack software, and AI-powered products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#171717] selection:bg-indigo-100 selection:text-indigo-950">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Hari Krishnan C | XR Developer | Game Developer | Immersive Technology Engineer",
  description: "Portfolio of Hari Krishnan C — XR Developer, Game Developer, and Immersive Technology Engineer. Practical experience in Unity, C#, WebXR, Meta XR SDK, AR Foundation, Digital Twins, Spatial Computing, and Real-Time Simulation.",
  keywords: [
    "XR Developer",
    "Game Developer",
    "Immersive Technology Engineer",
    "Unity Developer",
    "Gameplay Programmer",
    "WebXR Developer",
    "A-Frame",
    "Meta XR SDK",
    "XR Interaction Toolkit",
    "AR Foundation",
    "Spatial Computing",
    "Spatial Anchoring",
    "Indoor Navigation",
    "Digital Twin",
    "Real-Time Simulation",
    "Industrial XR",
    "Hari Krishnan C",
  ],
  authors: [{ name: "Hari Krishnan C" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Hari Krishnan C | XR Developer | Game Developer | Immersive Technology Engineer",
    description: "Engineering Immersive Worlds, Interactive Games and Spatial Experiences using Unity, WebXR, C#, and intelligent technologies.",
    type: "website",
    url: "https://hk-s-portfolio.vercel.app",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} font-sans`}>{children}</body>
    </html>
  );
}

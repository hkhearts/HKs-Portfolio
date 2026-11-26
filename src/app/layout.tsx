import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Hari Krishnan C | XR Developer & Game Developer",
  description: "Portfolio of Hari Krishnan C — XR Engineer, Game Developer, AR/VR Developer, and Immersive Experience Builder. Specializing in Unity, C#, Meta XR SDK, AR Foundation, and real-time 3D simulation.",
  keywords: [
    "XR Developer",
    "Game Developer",
    "AR/VR Developer",
    "Unity Developer",
    "Gameplay Programmer",
    "Meta XR SDK",
    "AR Foundation",
    "Spatial Computing",
    "Immersive Technologies",
    "Hari Krishnan C",
  ],
  authors: [{ name: "Hari Krishnan C" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Hari Krishnan C | XR Developer & Game Developer",
    description: "Building Immersive Worlds and Interactive Experiences using Unity, C#, AR/VR, and intelligent technologies.",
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

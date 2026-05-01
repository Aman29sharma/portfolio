import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aman Sharma | Android Developer & IoT Enthusiast",
  description:
    "Portfolio of Aman Sharma — Android App Developer, IoT Engineer, and B.Tech IT student at MITS Gwalior. Building apps that matter.",
  keywords: [
    "Aman Sharma",
    "Android Developer",
    "IoT",
    "Kotlin",
    "Firebase",
    "MERN Stack",
    "Portfolio",
  ],
  authors: [{ name: "Aman Sharma" }],
  openGraph: {
    title: "Aman Sharma | Android Developer & IoT Enthusiast",
    description: "Building apps that matter — from mobile to embedded systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}

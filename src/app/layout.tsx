import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google"; // eslint-disable-line @typescript-eslint/no-unused-vars
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sudhir Jaiswal | Cloud & GenAI Engineer",
  description: "Portfolio of Sudhir Jaiswal - Cloud, Platform, and GenAI Engineer specialized in Kubernetes, GCP, and AI Agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased selection:bg-neon-cyan/30 selection:text-neon-cyan`}
      >
        {children}
      </body>
    </html>
  );
}

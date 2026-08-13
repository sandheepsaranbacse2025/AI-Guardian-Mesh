import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import NavigationLayout from "@/components/NavigationLayout";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Guardian Mesh | Predictive Emergency Intelligence Platform",
  description: "Predict tomorrow, protect today. An award-winning AI-powered disaster prevention and emergency command system.",
  keywords: ["AI Guardian Mesh", "Smart City", "Predictive Intelligence", "Disaster Prevention", "YOLOv11", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable}`}>
      <body className="antialiased bg-brand-bg text-slate-100 min-h-screen">
        <NavigationLayout>
          {children}
        </NavigationLayout>
      </body>
    </html>
  );
}


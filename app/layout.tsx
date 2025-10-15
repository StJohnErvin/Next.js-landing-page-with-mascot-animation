import React from "react";
import "./globals.css";
import { ThemeProvider, SoundProvider } from "./components/providers";
import ThemeToggle from "./components/ThemeToggle";
import SoundToggle from "./components/SoundToggle";
export const metadata = {
  title: "Doggo – Notion SVG Proxy + MongoDB",
  description: "Production-safe Notion SVG rendering",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SoundProvider>
            <div className="controls">
              <ThemeToggle />
              <SoundToggle />
            </div>
            {children}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

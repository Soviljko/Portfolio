import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-serif-4";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ognjen Sovilj, software engineer",
  description:
    "Software engineer in Novi Sad finishing an M.Sc. in Applied Software Engineering. Projects in C#/.NET, Python, Angular and machine learning.",
};

// Runs before the first paint, so content that animates in on scroll is never shown and then hidden.
// Skipped when the visitor prefers reduced motion; then all content is visible from the start.
const revealScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){document.documentElement.classList.add("js-reveal")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

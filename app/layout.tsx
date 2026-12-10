import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-serif-4";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ognjen Sovilj, software engineer",
  description:
    "Software engineer in Novi Sad finishing an M.Sc. in Applied Software Engineering. Projects in C#/.NET, Python, Angular and machine learning.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

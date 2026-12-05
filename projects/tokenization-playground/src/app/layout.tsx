import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tokenization Playground",
  description: "Compare how different LLM tokenizers split the same text.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
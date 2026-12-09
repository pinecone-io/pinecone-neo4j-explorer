import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinecone Graph Explorer",
  description: "This tool explores the combination of the Pinecone vector database and the Neo4j graph database.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

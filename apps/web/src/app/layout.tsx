import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MY SLOGAN — Customer conversations, connected", description: "Cloud communication and AI automation workspace." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

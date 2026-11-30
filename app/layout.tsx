import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Tinker — small tools that do one job well", description: "Fast, focused utilities for everyday calculations and conversions." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Share Your Westerly House Experience",
  description: "Record and edit your review before opening Google.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-[#727563]" aria-hidden="true" />{children}</body></html>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACE Intelligence & Operations",
  description: "ACE Group's connected intelligence and operations workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

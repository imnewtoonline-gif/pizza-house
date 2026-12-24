import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Pizza House | Made fresh, shared with love",
  description: "Hand-stretched dough, bright ingredients and oven-fresh pizza. Find your new favourite at Pizza House."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

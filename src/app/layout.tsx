import type { Metadata, Viewport } from "next";
import { DocumentLanguage } from "@/app/components/DocumentLanguage";
import "./globals.css";

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#090b0e" };

export const metadata: Metadata = {
  title: "BHV Global | Vietnamese Seafood",
  description: "BHV Global — Vietnamese seafood products and global partnerships.",
  applicationName: "BHV Global",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DocumentLanguage />{children}</body></html>;
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PwaRegister from "./pwa-register";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#080d19",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://stellar-scope-ashy.vercel.app"),
  title: {
    default: "StellarScope | Stellar Ecosystem Explorer",
    template: "%s | StellarScope",
  },
  description:
    "Explore Stellar ecosystem projects through a searchable directory, project profiles and snapshot-based ecosystem analytics.",
  manifest: "/manifest.json",
appleWebApp: {
  capable: true,
  statusBarStyle: "black-translucent",
  title: "StellarScope",
},
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "StellarScope | Stellar Ecosystem Explorer",
    description:
      "Explore Stellar ecosystem projects through a searchable directory, project profiles and snapshot-based ecosystem analytics.",
    url: "https://stellar-scope-ashy.vercel.app",
    siteName: "StellarScope",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><PwaRegister />{children}</body>
    </html>
  );
}

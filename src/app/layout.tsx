import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter for modern look
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SEO Pulse | Advanced Analytics Dashboard",
  description: "Real-time SEO monitoring and analytics dashboard for the modern web.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://seo-pulse.vercel.app/",
    siteName: "SEO Pulse",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SEO Pulse Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Pulse | Advanced Analytics Dashboard",
    description: "Real-time SEO monitoring and analytics dashboard.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <JsonLd />
        <div className="flex min-h-screen bg-slate-50/50">
          <Sidebar />

          <div className="flex-1 flex flex-col min-h-screen lg:pl-64 transition-all duration-300">
            <Header />

            <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}

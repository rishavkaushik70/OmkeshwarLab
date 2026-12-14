import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Omkareshwar Lab | Diagnostic Laboratory in Arrah",
  description: "Diagnostic testing in Arrah, Bihar, including selected in-house pathology services, partner-laboratory testing, and home sample collection subject to availability.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Omkareshwar Lab",
    title: "Omkareshwar Lab | Diagnostic Laboratory in Arrah",
    description: "Diagnostic testing in Arrah, Bihar, including selected in-house pathology services, partner-laboratory testing, and home sample collection subject to availability.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

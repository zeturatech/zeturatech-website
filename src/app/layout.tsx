import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "Zetura Tech Systems | Custom Software & AI Automation",
    template: "%s | Zetura Tech Systems"
  },
  description: "Zetura Tech Systems turns business workflows into intelligent digital systems using custom software, AI automation, CRM, ERP, websites, and growth marketing.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://zeturatechsystems.com",
    title: "Zetura Tech Systems | Custom Software & AI Automation",
    description: "Build Smarter Digital Systems That Help Your Business Scale",
    siteName: "Zetura Tech Systems",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1 pt-20">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

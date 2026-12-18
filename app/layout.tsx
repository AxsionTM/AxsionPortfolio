import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteDescription =
  "Максим (AxsionTM) — Junior Full-stack Developer. Веб-приложения, API, базы данных и серверная логика.";

export const metadata: Metadata = {
  title: {
    default: "AxsionTM — Максим, Junior Full-stack Developer",
    template: "%s | AxsionTM",
  },
  description: siteDescription,
  keywords: [
    "AxsionTM",
    "Максим",
    "Junior Full-stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "портфолио",
  ],
  authors: [{ name: "Максим (AxsionTM)", url: "https://github.com/AxsionTM" }],
  creator: "AxsionTM",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "AxsionTM — Максим, Junior Full-stack Developer",
    description: siteDescription,
    siteName: "AxsionTM Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "AxsionTM — Максим, Junior Full-stack Developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

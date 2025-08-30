// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aury — IA, Automação e Performance",
  description:
    "Consultoria Aury: sites que convertem, chatbots com IA, dashboards em tempo real e automação de processos para PMEs.",
  applicationName: "Aury",
  authors: [{ name: "Aury" }],
  keywords: [
    "Aury",
    "consultoria",
    "IA",
    "automação",
    "chatbot",
    "dashboards",
    "sites",
    "SEO",
    "CRO",
  ],
  icons: {
    icon: [
      { url: "/icons/icon.png" },
    ],
    apple: [{ url: "/icons/icon-apple.png", sizes: "180x180", type: "image/png" }],
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c10" },
  ],
  openGraph: {
    title: "Aury — IA, Automação e Performance",
    description:
      "Sites que convertem, chatbots com IA, dashboards e automações que geram resultado.",
    url: "https://aury.dev", // altere para seu domínio
    siteName: "Aury",
    images: [{ url: "/og/og-image.png", width: 1200, height: 630, alt: "Aury" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aury — IA, Automação e Performance",
    description:
      "Consultoria focada em resultado: IA, automação, dashboards e sites.",
    images: ["/og/og-image.png"],
  },
  metadataBase: new URL("https://aury.dev"), // ajuste se ainda não tiver domínio
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="scroll-smooth">
      <body
        id="top"
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased theme-transition`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

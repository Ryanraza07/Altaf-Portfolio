import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Altaf Raza | Full Stack Developer",
    template: "%s | Altaf Raza",
  },
  description:
    "Modern personal portfolio for Altaf Raza featuring full stack projects, realtime systems, AI integrations, and a performance-focused frontend experience.",
  keywords: [
    "Altaf Raza",
    "Full Stack Developer",
    "MERN Developer",
    "Next.js Portfolio",
    "WebRTC",
    "Socket.io",
    "OpenAI API",
  ],
  authors: [{ name: "Altaf Raza" }],
  creator: "Altaf Raza",
  applicationName: "Altaf Portfolio",
  openGraph: {
    title: "Altaf Raza | Full Stack Developer",
    description:
      "Portfolio featuring scalable web apps, AI-powered tools, responsive UI, and realtime product work.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Altaf Raza | Full Stack Developer",
    description:
      "Frontend-first portfolio with modern motion, full stack projects, and AI-focused product work.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060c17" },
    { media: "(prefers-color-scheme: light)", color: "#edf4ff" },
  ],
};

const themeScript = `
(() => {
  const storageKey = "altaf-portfolio-theme";
  const storedTheme = window.localStorage.getItem(storageKey);
  const theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : "dark";
  document.documentElement.dataset.theme = theme;
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}

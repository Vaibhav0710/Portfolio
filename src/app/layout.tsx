import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bitter, Inter, JetBrains_Mono, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { PERSON } from "@/lib/constants";
import { THEME_SCRIPT } from "@/lib/theme";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const bitter = Bitter({ variable: "--font-bitter", subsets: ["latin"] });
const spaceMono = Space_Mono({ variable: "--font-space-mono", subsets: ["latin"], weight: ["400", "700"] });

// Only the dark theme uses these two, so light visitors should not preload them
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], preload: false });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], preload: false });

const FONT_VARIABLES = [spaceGrotesk, bitter, spaceMono, inter, jetbrainsMono].map((font) => font.variable).join(" ");

const description =
  "Vaibhav Jain, Java and Spring Boot backend developer in Pune with around 2 years of experience building production APIs in healthtech. Spring Boot, Spring Security, Spring Data JPA, microservices, PostgreSQL, Redis.";

export const metadata: Metadata = {
  metadataBase: new URL(PERSON.siteUrl),
  title: "Vaibhav Jain | Java Spring Boot Developer",
  description,
  openGraph: {
    title: "Vaibhav Jain | Java Spring Boot Developer",
    description,
    url: "/",
    siteName: "Vaibhav Jain",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The head script adds the "dark" class before hydration, so the class differs from the server markup
    <html
      lang="en"
      className={FONT_VARIABLES}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

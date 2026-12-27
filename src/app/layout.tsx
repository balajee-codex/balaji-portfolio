import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const title = "Balaji Kanagarasu — Full-Stack Developer | React, Node.js, TypeScript";
const description =
  "Portfolio of Balaji Kanagarasu, a Full-Stack Developer with 3.8 years of experience in React.js, Node.js, TypeScript, MongoDB and AWS integrations. Immediate joiner based in Chennai, open to Chennai, Bengaluru, Coimbatore and remote roles.";

export const metadata: Metadata = {
  metadataBase: new URL("https://balaji-portfolio-orpin.vercel.app"),
  title,
  description,
  keywords: [
    "Balaji Kanagarasu",
    "Full-Stack Developer",
    "React.js",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "MERN",
    "Chennai",
    "Immediate Joiner",
  ],
  authors: [{ name: "Balaji Kanagarasu" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Balaji Kanagarasu — Portfolio",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!localStorage.getItem("theme")){var ua=navigator.userAgent||"";var plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";var apple=/iPhone|iPad|iPod/.test(ua)||/Mac/.test(plat)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);if(apple)localStorage.setItem("theme","glass");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="neon-rose" enableSystem disableTransitionOnChange themes={["light", "dark", "neon-rose", "aubergine", "mocha", "glass"]}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

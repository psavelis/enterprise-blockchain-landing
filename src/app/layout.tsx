import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  title: "Enterprise Blockchain | Production-Grade Post-Quantum Modules",
  description:
    "Production-grade enterprise blockchain modules for post-quantum cryptography, recursive STARK settlement, MPC/HSM patterns, and multi-rail infrastructure. Built by architects, for architects.",
  keywords: [
    "enterprise blockchain",
    "post-quantum cryptography",
    "STARK proofs",
    "recursive proofs",
    "MPC",
    "HSM",
    "settlement",
    "TypeScript",
    "npm",
    "crypto",
    "blockchain infrastructure",
    "Kyber",
    "Dilithium",
    "hexagonal architecture",
  ],
  authors: [{ name: "psavelis", url: "https://github.com/psavelis" }],
  creator: "psavelis",
  publisher: "psavelis",
  metadataBase: new URL("https://enterprise-blockchain.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://enterprise-blockchain.dev",
    title: "Enterprise Blockchain | Production-Grade Post-Quantum Modules",
    description:
      "Production-grade enterprise blockchain modules for post-quantum cryptography, recursive STARK settlement, MPC/HSM patterns, and multi-rail infrastructure.",
    siteName: "Enterprise Blockchain",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Enterprise Blockchain - Production-Grade Post-Quantum Modules",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Blockchain | Production-Grade Post-Quantum Modules",
    description:
      "Post-quantum cryptography, recursive STARK proofs, and multi-rail settlement. Built by architects, for architects.",
    creator: "@psavelis",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareSourceCode",
              name: "@psavelis/enterprise-blockchain",
              description:
                "Production-grade enterprise blockchain modules for post-quantum cryptography, recursive STARK settlement, and multi-rail infrastructure.",
              codeRepository:
                "https://github.com/psavelis/enterprise-blockchain",
              programmingLanguage: "TypeScript",
              license: "https://opensource.org/licenses/Apache-2.0",
              author: {
                "@type": "Person",
                name: "psavelis",
                url: "https://github.com/psavelis",
              },
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}

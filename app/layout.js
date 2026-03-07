import "./globals.css";

export const metadata = {
  title: "SchemeSathi - Smart Government Scheme Finder",
  description: "AI-powered platform to discover Indian government schemes you are eligible for. Find schemes based on your income, occupation, state, age and more.",
  keywords: "government schemes, India, PM-KISAN, Ayushman Bharat, scheme finder, eligibility, AI, hackathon",
  authors: [{ name: "SchemeSathi Team" }],
  creator: "SchemeSathi",
  openGraph: {
    title: "SchemeSathi - Discover Government Schemes You Deserve",
    description: "AI matches you with eligible schemes from 4,000+ central and state programs in seconds.",
    type: "website",
    locale: "en_IN",
    siteName: "SchemeSathi",
  },
  twitter: {
    card: "summary_large_image",
    title: "SchemeSathi - Smart Government Scheme Finder",
    description: "AI-powered platform to discover Indian government schemes you are eligible for.",
  },
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#0a0a12",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

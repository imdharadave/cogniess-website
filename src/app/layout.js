import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import AuroraBackground from "@/components/AuroraBackground";
import GlobalScene from "@/components/GlobalScene";
import NoiseOverlay from "@/components/NoiseOverlay";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://cogneiss.com"),
  title: "Cogneiss — Future-proof your Business with Generative AI",
  description:
    "Cogneiss Systems builds custom digital solutions — web, mobile, UI/UX and branding — powered by Generative AI, Big Data and NLP.",
  keywords: [
    "Generative AI",
    "Web Development",
    "Mobile Apps",
    "UI/UX Design",
    "Branding",
    "Cogneiss",
  ],
  openGraph: {
    title: "Cogneiss — Future-proof your Business",
    description:
      "Custom digital solutions powered by Generative AI, Big Data and NLP.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-chalk">
        <Providers>
          <Loader />
          <AuroraBackground />
          <GlobalScene />
          <ScrollProgress />
          <SmoothScroll>
            <Cursor />
            <NoiseOverlay />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  );
}

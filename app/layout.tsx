import type { Metadata } from "next";
import { Inter, Metal_Mania, Philosopher } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const metalMania = Metal_Mania({
  weight: "400",
  variable: "--font-metal-mania",
  subsets: ["latin"],
  display: "swap",
});

const philosopher = Philosopher({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-philosopher",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONOLITH — Records Built To Leave A Mark",
  description:
    "Explore a catalogue of heavy sound, fractured emotion, and atmospheric pressure — released through the world of Monolith.",
  icons: {
    icon: [{ url: "/media/Dawg.webp", type: "image/webp" }],
    shortcut: "/media/Dawg.webp",
    apple: "/media/Dawg.webp",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${metalMania.variable} ${philosopher.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#060606] text-white selection:bg-[#ef5582] selection:text-black">
        {children}
      </body>
    </html>
  );
}

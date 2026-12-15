import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";
import { me } from "@/data";
import Preloader from "@/components/Preloader";
import RainGlassBackground from "@/components/RainGlassBackground";

const display = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ weight: "500", subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${me.name} – ${me.role}`,
  description: me.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable}`}>
        {/* Anti-flash script for returning visitors placed synchronously at top of body */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem('booted'))document.documentElement.dataset.boot='1'}catch(e){}`,
          }}
        />
        {/* Photorealistic animated water drops falling on dark glass background */}
        <RainGlassBackground />
        <Preloader />
        {children}
      </body>
    </html>
  );
}

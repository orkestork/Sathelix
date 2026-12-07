import type { Metadata, Viewport } from "next";
import { Cabin } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Tipografía palo seco limpia (equivalente web de Aller Regular y Bold del manual)
const primary = Cabin({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Φ (Phi) Hélix® | Alimentación Milenaria",
  description:
    "Siete alimentos de origen vegetal en una mezcla práctica diseñada para la vida en movimiento. 100% vegetal, 0 g azúcares añadidos, hecho en Colombia.",
};

export const viewport: Viewport = {
  themeColor: "#f1eacf",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={primary.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

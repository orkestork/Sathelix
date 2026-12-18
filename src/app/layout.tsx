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
  // Dirección principal del sitio: la versión de prueba debe redirigir aquí antes del lanzamiento
  metadataBase: new URL("https://phihelix.co"),
  alternates: { canonical: "/" },
  title: "Phi Hélix® | Batido nutricional 100 % vegetal",
  description:
    "Batido nutricional 100 % vegetal en polvo, en sobres individuales de 30 g. Siete ingredientes vegetales, 0 g azúcares añadidos. Hecho en Colombia.",
  openGraph: {
    title: "Phi Hélix® | Nutrición vegetal para tu día",
    description: "Batido nutricional 100 % vegetal en polvo, en sobres individuales.",
    url: "https://phihelix.co",
    siteName: "Phi Hélix",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/img/box-x7.png", alt: "Caja Phi Hélix x7 sobres de 30 g" }],
  },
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

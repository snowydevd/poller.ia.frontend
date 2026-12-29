import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BotonWhatsapp } from "@/components/boton-whatsapp";
import { ScrollSuave } from "@/components/scroll-suave";
import "./globals.css";

// Rambla, de Martín Sommaruga (Uruguay). Licencia SIL Open Font.
const rambla = localFont({
  src: [
    { path: "./fonts/rambla-400.woff2", weight: "400" },
    { path: "./fonts/rambla-700.woff2", weight: "700" },
  ],
  variable: "--fuente",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITIO || "http://localhost:3000"),
  title: "Poller.ia: monitoreo ambiental para galpones de pollos en Uruguay",
  description:
    "Mide temperatura, humedad y CO₂ en el galpón, sin internet en el lugar, y le avisa por WhatsApp cuando algo se sale de lo normal.",
  openGraph: {
    type: "website",
    locale: "es_UY",
    title: "Poller.ia: usted duerma, el galpón avisa",
    description: "Temperatura, humedad y CO₂ de su galpón, con avisos por WhatsApp.",
  },
};

export const viewport: Viewport = { themeColor: "#0c1511", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-UY" className={rambla.variable} data-scroll-behavior="smooth">
      <body>
        <div className="fondo" aria-hidden="true"><i /><i /><i /></div>
        {children}
        <BotonWhatsapp />
        <ScrollSuave />
      </body>
    </html>
  );
}

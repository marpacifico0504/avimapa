import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer, Header } from "@/components/site-chrome";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: {
    default: "Avimapa | Memoria, comunidad y futuro",
    template: "%s | Avimapa",
  },
  description:
    "Un espacio para compartir la historia, las obras y los avances de la comunidad Avimapa.",
  icons: {
    icon: sitePath("/media/identidad/avimapa.jpeg"),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

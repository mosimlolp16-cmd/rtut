import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RTUT AI — исследования с умом",
  description: "ИИ-помощник, который исследует темы в интернете и превращает источники в красивые, понятные материалы.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}

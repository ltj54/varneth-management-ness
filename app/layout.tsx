import type { Metadata } from "next";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/work-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://varneth.eu"),
  title: "Henning Stockmann Ness | Sosial terapeut",
  description: "Samtaler med Henning Stockmann Ness, mobilt eller på nett via Zoom.",
  icons: { icon: { url: `${process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? ""}/varneth-logo.jpg?v=3`, type: "image/jpeg" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}

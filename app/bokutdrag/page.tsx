import type { Metadata } from "next";
import Image from "next/image";
import "./style.css";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Smakebit fra kapittel 1 | I pappas trygge armer",
  description: "En smakebit fra kapittel 1 i boken I pappas trygge armer av Henning Stockmann Ness.",
  robots: { index: false, follow: false },
};

export default function BookPreviewPage() {
  return (
    <main className="book-preview-page">
      <div className="book-preview-heading">
        <a href={`${basePath}/#bok`}>← Tilbake til nettsiden</a>
        <h1>I pappas trygge armer</h1>
        <p>Smakebit fra kapittel 1 · Boken er under arbeid</p>
        <p>Bildet inneholder en triggeradvarsel. Sveip sideveis på mobil for å lese teksten.</p>
      </div>
      <div className="book-preview-frame">
        <Image src={`${basePath}/i-pappas-trygge-armer-kapittel-1.png`} alt="Omslag og første side av kapittel 1 i I pappas trygge armer" width={1024} height={1536} loading="eager" sizes="1024px" />
      </div>
    </main>
  );
}

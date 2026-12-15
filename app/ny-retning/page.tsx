import type { Metadata } from "next";
import { NewDirection } from "./new-direction";
import "./style.css";

export const metadata: Metadata = {
  title: "Ny retning – forslag til Varneth Management Ness",
  description: "Et lokalt utkast til en ny presentasjon av Henning Stockmann Ness.",
  robots: { index: false, follow: false },
};

export default function NewDirectionPage() {
  return <NewDirection />;
}

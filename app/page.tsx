import type { Metadata } from "next";
import { NewDirection } from "./ny-retning/new-direction";
import "./ny-retning/style.css";

export const metadata: Metadata = {
  title: "Henning Stockmann Ness | Sosial terapeut",
  description: "Samtaler med Henning Stockmann Ness, mobilt eller på nett via Teams. Se tilbud, pris, område og kontaktinformasjon.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <NewDirection />;
}

import type { Metadata } from "next";
import { NewDirection } from "./new-direction";
import "./style.css";

export const metadata: Metadata = {
  title: "Henning Stockmann Ness | Sosial terapeut",
  description: "Samtaler med Henning Stockmann Ness, mobilt eller på nett via Teams.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

export default function NewDirectionPage() {
  return <NewDirection />;
}

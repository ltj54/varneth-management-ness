import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { certificates } from "../../certificates";
import "./style.css";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

type Props = Readonly<{ params: Promise<{ slug: string }> }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return certificates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const certificate = certificates.find((item) => item.slug === slug);
  return {
    title: certificate ? `${certificate.nb} | Henning Stockmann Ness` : "Dokument | Henning Stockmann Ness",
    robots: { index: false, follow: false },
  };
}

export default async function DocumentPage({ params }: Props) {
  const { slug } = await params;
  const certificate = certificates.find((item) => item.slug === slug);
  if (!certificate) notFound();

  return (
    <main className="document-page">
      <div className="document-page-header">
        <a href={`${basePath}/#kurs`}>← Tilbake til nettsiden</a>
        <h1>{certificate.nb}</h1>
        <p>{certificate.detailNb}</p>
      </div>
      <Image src={`${basePath}/ny-side/${certificate.file}`} alt={certificate.nb} width={certificate.width} height={certificate.height} loading="eager" sizes="100vw" />
    </main>
  );
}

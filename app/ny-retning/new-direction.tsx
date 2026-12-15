"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ContactForm } from "../contact-form";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const spotify = "https://open.spotify.com/artist/5zRR3NkwjB5FIPG1FgME17";

const certificates = [
  { file: "eft-tft.jpg", nb: "Kurs i EFT og TFT", en: "EFT and TFT course", detailNb: "Kursbevis · The Priority Academy · september 2025", detailEn: "Course certificate · The Priority Academy · September 2025" },
  { file: "emotional-intelligence.jpg", nb: "Emosjonell intelligens", en: "Emotional intelligence", detailNb: "Kursbevis · The Priority Academy · september 2025", detailEn: "Course certificate · The Priority Academy · September 2025" },
  { file: "cbt-coach.jpg", nb: "CBT coach", en: "CBT coach", detailNb: "Kursbevis · The Priority Academy · september 2025", detailEn: "Course certificate · The Priority Academy · September 2025" },
  { file: "membership.jpg", nb: "CTAA-medlemsbevis", en: "CTAA membership certificate", detailNb: "Medlemsperiode · september 2025–2026", detailEn: "Membership period · September 2025–2026" },
];

const copy = {
  nb: {
    skip: "Hopp til innhold", draft: "Forslag til ny nettside · ikke publisert", nav: ["Om Henning", "Bakgrunn", "Musikk", "Kontakt"],
    kicker: "Henning Stockmann Ness", title: "Sosial", titleAccent: "terapeut.",
    intro: "Henning har valgt å arbeide som sosial terapeut. Her finner du mer om ham, kursene han har tatt og musikkprosjektet hans.",
    contact: "Kontakt Henning", explore: "Om Henning", portrait: "Portrett av Henning Stockmann Ness",
    aboutLabel: "Mennesket bak", aboutTitle: "Møt Henning.",
    aboutOne: "Henning Stockmann Ness har valgt å samle arbeidet sitt rundt rollen som sosial terapeut.",
    aboutTwo: "Han har også et sterkt forhold til musikk og fortellinger. Det kreative prosjektet hans får sin egen plass her, mens arbeidet med mennesker er sidens hovedtema.",
    backgroundLabel: "Bakgrunn", backgroundTitle: "Kurs og medlemskap.",
    backgroundIntro: "Henning har delt kursbevis innen EFT/TFT, emosjonell intelligens og CBT coaching, samt et medlemsbevis i CTAA. Klikk på et bilde for å se dokumentet i full størrelse.",
    open: "Se hele bildet", musicLabel: "Et personlig prosjekt", musicTitle: "KI-musikkprosjektet.",
    musicText: "Henning utforsker også et KI-musikkprosjekt han selv beskriver som terapeutisk. Her bruker han lyd og fortelling til å uttrykke tanker og følelser. Du kan høre prosjektet på Spotify.",
    spotify: "Hør prosjektet på Spotify", logo: "Tonewolf-logo med ulvemotiv, svart bakgrunn og hvit skrift",
    endLabel: "Ta kontakt", endTitle: "Kontakt Henning.", endText: "Har du spørsmål om arbeidet hans? Send en melding.",
    footer: "Utkast til ny retning for Varneth Management Ness", old: "Tilbake til dagens side",
  },
  en: {
    skip: "Skip to content", draft: "Website proposal · not published", nav: ["About Henning", "Background", "Music", "Contact"],
    kicker: "Henning Stockmann Ness", title: "Social", titleAccent: "therapist.",
    intro: "Henning has chosen to work as a social therapist. Here you can learn about him, the courses he has taken and his music project.",
    contact: "Contact Henning", explore: "About Henning", portrait: "Portrait of Henning Stockmann Ness",
    aboutLabel: "The person behind the work", aboutTitle: "Meet Henning.",
    aboutOne: "Henning Stockmann Ness has chosen to focus his work on his role as a social therapist.",
    aboutTwo: "Music and storytelling also matter to him. His creative project has its own place here, while his work with people is the main focus of the site.",
    backgroundLabel: "Background", backgroundTitle: "Courses and membership.",
    backgroundIntro: "Henning has shared course certificates in EFT/TFT, emotional intelligence and CBT coaching, as well as a CTAA membership certificate. Select an image to view the document in full.",
    open: "View full image", musicLabel: "A personal project", musicTitle: "The AI music project.",
    musicText: "Henning also explores an AI music project that he describes as therapeutic. He uses sound and storytelling to express thoughts and feelings. You can listen to the project on Spotify.",
    spotify: "Listen on Spotify", logo: "Tonewolf wolf logo in white on a black background",
    endLabel: "Get in touch", endTitle: "Contact Henning.", endText: "Questions about his work? Send a message.",
    footer: "New direction proposal for Varneth Management Ness", old: "Back to the current website",
  },
};

export function NewDirection() {
  const [language, setLanguage] = useState<"nb" | "en">("nb");
  const t = copy[language];
  useEffect(() => { document.documentElement.lang = language; }, [language]);

  return (
    <main className="new-direction" id="top">
      <a className="nd-skip" href="#content">{t.skip}</a>
      <div className="nd-draft">{t.draft}</div>
      <header className="nd-header">
        <a className="nd-brand" href="#top" aria-label="Varneth Management Ness">V<span aria-hidden="true">.</span> <small>Varneth Management Ness</small></a>
        <nav aria-label={language === "nb" ? "Hovedmeny" : "Main menu"}>
          <a href="#om">{t.nav[0]}</a><a href="#bakgrunn">{t.nav[1]}</a><a href="#musikkprosjekt">{t.nav[2]}</a><a href="#kontakt">{t.nav[3]}</a>
        </nav>
        <div className="nd-language"><button type="button" onClick={() => setLanguage("nb")} aria-pressed={language === "nb"}>NO</button><span>/</span><button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
      </header>

      <section className="nd-hero" id="content">
        <div className="nd-hero-copy"><p className="nd-eyebrow">{t.kicker}</p><h1>{t.title}<br /><em>{t.titleAccent}</em></h1><p className="nd-lead">{t.intro}</p><div className="nd-actions"><a className="nd-primary" href="#kontakt">{t.contact}<span aria-hidden="true">↗</span></a><a className="nd-secondary" href="#om">{t.explore} ↓</a></div></div>
        <figure className="nd-portrait"><Image src={`${basePath}/henning-stockmann-ness-portrait.png`} alt={t.portrait} width={1086} height={1448} loading="eager" fetchPriority="high" sizes="(max-width: 800px) 100vw, 42vw" /><figcaption>HENNING STOCKMANN NESS <span>·</span> NORGE</figcaption></figure>
      </section>

      <section className="nd-about nd-section" id="om"><p className="nd-eyebrow">{t.aboutLabel}</p><div className="nd-about-grid"><h2>{t.aboutTitle}</h2><div><p>{t.aboutOne}</p><p>{t.aboutTwo}</p></div></div></section>

      <section className="nd-background nd-section" id="bakgrunn"><div className="nd-section-head"><p className="nd-eyebrow">{t.backgroundLabel}</p><h2>{t.backgroundTitle}</h2><p>{t.backgroundIntro}</p></div><div className="nd-cert-grid">{certificates.map((certificate) => <figure key={certificate.file}><a href={`${basePath}/ny-side/${certificate.file.replace(".jpg", "-clean.webp")}`} target="_blank" rel="noreferrer" aria-label={`${t.open}: ${language === "nb" ? certificate.nb : certificate.en}`}><Image src={`${basePath}/ny-side/${certificate.file.replace(".jpg", "-thumb.webp")}`} alt={language === "nb" ? certificate.nb : certificate.en} width={960} height={720} sizes="(max-width: 700px) 90vw, 42vw" /></a><figcaption><strong>{language === "nb" ? certificate.nb : certificate.en}</strong><span>{language === "nb" ? certificate.detailNb : certificate.detailEn}</span><span className="nd-open">{t.open} ↗</span></figcaption></figure>)}</div></section>

      <section className="nd-music nd-section" id="musikkprosjekt"><div className="nd-music-copy"><p className="nd-eyebrow">{t.musicLabel}</p><h2>{t.musicTitle}</h2><p>{t.musicText}</p><a className="nd-primary nd-light" href={spotify} target="_blank" rel="noreferrer">{t.spotify}<span aria-hidden="true">↗</span></a></div><div className="nd-music-art"><Image src={`${basePath}/ny-side/tonewolf.png`} alt={t.logo} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 46vw" /></div></section>

      <section className="nd-contact nd-section" id="kontakt"><p className="nd-eyebrow">{t.endLabel}</p><h2>{t.endTitle}</h2><p>{t.endText}</p><ContactForm className="nd-primary" label={t.contact} language={language} /><a className="nd-email" href="mailto:bhstockmann@gmail.com">bhstockmann@gmail.com</a></section>
      <footer className="nd-footer"><span>{t.footer}</span><a href={`${basePath}/`}>{t.old} ↗</a></footer>
    </main>
  );
}

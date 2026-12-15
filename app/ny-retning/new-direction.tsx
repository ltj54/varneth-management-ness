"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ContactForm } from "../contact-form";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const spotify = "https://open.spotify.com/artist/5zRR3NkwjB5FIPG1FgME17";

const certificates = [
  { file: "eft-tft", nb: "EFT/TFT", en: "EFT/TFT", detailNb: "The Priority Academy · september 2025", detailEn: "The Priority Academy · September 2025" },
  { file: "emotional-intelligence", nb: "Emosjonell intelligens", en: "Emotional intelligence", detailNb: "The Priority Academy · september 2025", detailEn: "The Priority Academy · September 2025" },
  { file: "cbt-coach", nb: "CBT coaching", en: "CBT coaching", detailNb: "The Priority Academy · september 2025", detailEn: "The Priority Academy · September 2025" },
  { file: "membership", nb: "CTAA-medlemsbevis", en: "CTAA membership certificate", detailNb: "Medlemsperiode 2025–2026", detailEn: "Membership period 2025–2026" },
];

const copy = {
  nb: {
    skip: "Hopp til innhold",
    draft: "Forslag til ny nettside · ikke publisert",
    nav: ["Tilbud", "Om meg", "Kurs", "KI-musikk", "Kontakt"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Sosial terapeut",
    intro: "Jeg arbeider som sosial terapeut. Ta kontakt hvis du vil vite mer om tilbudet.",
    contact: "Skriv til meg",
    portrait: "Portrett av Henning Stockmann Ness",
    serviceTitle: "Tilbudet",
    serviceIntro: "Henning arbeider som sosial terapeut. Før siden publiseres, trenger vi en presis beskrivelse av tilbudet fra ham.",
    pendingTitle: "Må avklares før publisering",
    pending: ["Hvem tilbudet passer for", "Hva en time innebærer og hvor lenge den varer", "Hvor vi møtes, eller om det foregår digitalt", "Pris", "Hvordan en time bestilles"],
    aboutTitle: "Om meg",
    aboutText: "Jeg heter Henning Stockmann Ness. Jeg har tidligere arbeidet med egne musikkprosjekter. Nå er arbeidet mitt som sosial terapeut hovedtemaet her.",
    coursesTitle: "Kurs",
    coursesIntro: "Jeg har gjennomført disse kursene ved The Priority Academy. CTAA-dokumentet viser et medlemskap for perioden 2025–2026.",
    open: "Se bevis",
    musicTitle: "KI-musikk",
    musicText: "Jeg lager også KI-musikk. Prosjektet har jeg beskrevet som terapeutisk KI-musikk, og det ligger på Spotify.",
    logoAlt: "Tonewolf, logo for KI-musikkprosjektet",
    spotify: "Åpne på Spotify",
    contactTitle: "Kontakt",
    contactText: "Skriv til meg hvis du vil spørre om tilbudet eller avtale videre kontakt.",
    footer: "Utkast for Varneth Management Ness",
    old: "Tilbake til dagens side",
  },
  en: {
    skip: "Skip to content",
    draft: "Website proposal · not published",
    nav: ["Services", "About me", "Courses", "AI music", "Contact"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Social therapist",
    intro: "I work as a social therapist. Get in touch if you would like to know more about what I offer.",
    contact: "Write to me",
    portrait: "Portrait of Henning Stockmann Ness",
    serviceTitle: "What I offer",
    serviceIntro: "Henning works as a social therapist. Before publication, we need his precise description of the service.",
    pendingTitle: "To confirm before publication",
    pending: ["Who the service is for", "What happens in a session and how long it lasts", "Where we meet, or whether sessions are online", "Price", "How to book a session"],
    aboutTitle: "About me",
    aboutText: "My name is Henning Stockmann Ness. I have previously worked on my own music projects. My work as a social therapist is now the main focus of this page.",
    coursesTitle: "Courses",
    coursesIntro: "I completed these courses with The Priority Academy. The CTAA document records membership for 2025–2026.",
    open: "View certificate",
    musicTitle: "AI music",
    musicText: "I also make music with AI. I have described this as a therapeutic AI music project. You can find it on Spotify.",
    logoAlt: "Tonewolf, logo for the AI music project",
    spotify: "Open on Spotify",
    contactTitle: "Contact",
    contactText: "Write to me if you have a question about my work or would like to discuss getting in touch.",
    footer: "Draft for Varneth Management Ness",
    old: "Back to the current website",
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
        <a className="nd-brand" href="#top">Henning Stockmann Ness</a>
        <nav aria-label={language === "nb" ? "Hovedmeny" : "Main menu"}>
          <a href="#tilbud">{t.nav[0]}</a>
          <a href="#om">{t.nav[1]}</a>
          <a href="#kurs">{t.nav[2]}</a>
          <a href="#musikkprosjekt">{t.nav[3]}</a>
          <a href="#kontakt">{t.nav[4]}</a>
        </nav>
        <div className="nd-language">
          <button type="button" onClick={() => setLanguage("nb")} aria-pressed={language === "nb"}>NO</button>
          <span>/</span>
          <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
        </div>
      </header>

      <section className="nd-hero" id="content">
        <div className="nd-hero-copy">
          <h1>{t.firstName}<span>{t.lastName}</span></h1>
          <p className="nd-role">{t.role}</p>
          <p className="nd-lead">{t.intro}</p>
          <a className="nd-primary nd-hero-action" href="#kontakt">{t.contact}</a>
        </div>
        <figure className="nd-portrait">
          <Image src={`${basePath}/henning-stockmann-ness-portrait.png`} alt={t.portrait} width={1086} height={1448} loading="eager" fetchPriority="high" sizes="(max-width: 800px) 100vw, 42vw" />
        </figure>
      </section>

      <section className="nd-services nd-section" id="tilbud">
        <div className="nd-services-inner">
          <h2>{t.serviceTitle}</h2>
          <div>
            <p>{t.serviceIntro}</p>
            <div className="nd-pending">
              <h3>{t.pendingTitle}</h3>
              <ul>{t.pending.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="nd-about nd-section" id="om">
        <div className="nd-about-grid"><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
      </section>

      <section className="nd-background nd-section" id="kurs">
        <div className="nd-section-head"><h2>{t.coursesTitle}</h2><p>{t.coursesIntro}</p></div>
        <ul className="nd-course-list">
          {certificates.map((certificate) => (
            <li key={certificate.file}>
              <span><strong>{language === "nb" ? certificate.nb : certificate.en}</strong><small>{language === "nb" ? certificate.detailNb : certificate.detailEn}</small></span>
              <a href={`${basePath}/ny-side/${certificate.file}-clean.webp`} target="_blank" rel="noreferrer">{t.open}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="nd-music nd-section" id="musikkprosjekt">
        <div className="nd-music-copy">
          <h2>{t.musicTitle}</h2>
          <p>{t.musicText}</p>
          <figure className="nd-music-logo">
            <Image src={`${basePath}/ny-side/tonewolf.png`} alt={t.logoAlt} width={1536} height={1024} sizes="(max-width: 600px) 256px, 320px" />
          </figure>
          <a className="nd-primary" href={spotify} target="_blank" rel="noreferrer">{t.spotify}</a>
        </div>
      </section>

      <section className="nd-contact nd-section" id="kontakt">
        <div className="nd-contact-inner">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <ContactForm className="nd-primary" label={t.contact} language={language} />
          <a className="nd-email" href="mailto:bhstockmann@gmail.com">bhstockmann@gmail.com</a>
        </div>
      </section>
      <footer className="nd-footer"><span>{t.footer}</span><a href={`${basePath}/`}>{t.old}</a></footer>
    </main>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ContactForm } from "../contact-form";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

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
    nav: ["Tilbud", "Timebestilling", "Om meg", "Kurs", "Kontakt"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Sosial terapeut",
    intro: "Jeg jobber mobilt som sosial terapeut og møter også kunder på nett via Teams.",
    contact: "Skriv til meg",
    logo: "Lonewolf Nest",
    portrait: "Portrett av Henning Stockmann Ness",
    serviceTitle: "Tilbudet",
    serviceIntro: "Jeg jobber mobilt og møter kunder på nett via Teams. Ta kontakt hvis du vil vite mer eller avtale en time.",
    pendingTitle: "Må avklares før publisering",
    pending: ["Hvem tilbudet passer for", "Hva en time innebærer og hvor lenge den varer", "Hvilke områder jeg reiser til", "Pris", "Løsning for timebestilling på nettsiden"],
    bookingTitle: "Timebestilling",
    bookingNote: "Eksempel på hvordan bestilling kan se ut. Varighet og tider er ikke fastsatt, og ingen time kan bestilles her ennå.",
    bookingDuration: "Eksempel: 60 minutter",
    bookingMethod: "Velg møteform",
    bookingMethods: ["Nettmøte via Teams", "Mobilt møte"],
    bookingTime: "Eksempler på ledige tider",
    bookingSlots: ["Mandag 10.00", "Onsdag 13.00", "Fredag 11.00"],
    aboutTitle: "Om meg",
    aboutText: "Jeg heter Henning Stockmann Ness og arbeider som sosial terapeut. Jeg tilbyr møter både mobilt og på nett via Teams.",
    coursesTitle: "Kurs",
    coursesIntro: "Jeg har gjennomført disse kursene ved The Priority Academy. CTAA-dokumentet viser et medlemskap for perioden 2025–2026.",
    open: "Se bevis",
    contactTitle: "Kontakt",
    contactText: "Ta kontakt hvis du vil spørre om tilbudet eller avtale en time. Timebestilling på nettsiden er ikke klar ennå.",
    footer: "Utkast for Varneth Management Ness",
    old: "Tilbake til dagens side",
  },
  en: {
    skip: "Skip to content",
    draft: "Website proposal · not published",
    nav: ["Services", "Booking", "About me", "Courses", "Contact"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Social therapist",
    intro: "I work as a mobile social therapist and also meet clients online through Teams.",
    contact: "Write to me",
    logo: "Lonewolf Nest",
    portrait: "Portrait of Henning Stockmann Ness",
    serviceTitle: "What I offer",
    serviceIntro: "I work on a mobile basis and meet clients online through Teams. Get in touch to learn more or arrange a session.",
    pendingTitle: "To confirm before publication",
    pending: ["Who the service is for", "What happens in a session and how long it lasts", "Which areas I travel to", "Price", "A website booking solution"],
    bookingTitle: "Book a session",
    bookingNote: "An example of how booking could work. Duration and times have not been confirmed, and no session can be booked here yet.",
    bookingDuration: "Example: 60 minutes",
    bookingMethod: "Choose how to meet",
    bookingMethods: ["Online via Teams", "Mobile meeting"],
    bookingTime: "Example available times",
    bookingSlots: ["Monday 10:00", "Wednesday 13:00", "Friday 11:00"],
    aboutTitle: "About me",
    aboutText: "My name is Henning Stockmann Ness, and I work as a social therapist. I offer both mobile and online meetings through Teams.",
    coursesTitle: "Courses",
    coursesIntro: "I completed these courses with The Priority Academy. The CTAA document records membership for 2025–2026.",
    open: "View certificate",
    contactTitle: "Contact",
    contactText: "Get in touch to ask about the service or arrange a session. Online booking is not available yet.",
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
          <a href="#bestilling">{t.nav[1]}</a>
          <a href="#om">{t.nav[2]}</a>
          <a href="#kurs">{t.nav[3]}</a>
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
          <div className="nd-hero-title">
            <h1>{t.firstName}<span>{t.lastName}</span></h1>
            <figure className="nd-logo">
              <Image src={`${basePath}/lonewolf-nest-logo.png`} alt={t.logo} width={1536} height={1024} sizes="(max-width: 760px) 180px, 190px" />
            </figure>
          </div>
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

      <section className="nd-booking nd-section" id="bestilling">
        <div className="nd-booking-inner">
          <h2>{t.bookingTitle}</h2>
          <p>{t.bookingNote}</p>
          <div className="nd-booking-preview">
            <p className="nd-booking-duration">{t.bookingDuration}</p>
            <div className="nd-booking-group">
              <h3>{t.bookingMethod}</h3>
              <ul className="nd-booking-options">{t.bookingMethods.map((method) => <li key={method}>{method}</li>)}</ul>
            </div>
            <div className="nd-booking-group">
              <h3>{t.bookingTime}</h3>
              <ul className="nd-booking-options">{t.bookingSlots.map((slot) => <li key={slot}>{slot}</li>)}</ul>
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

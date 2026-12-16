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
    draft: "Forslag til ny forside",
    nav: ["Tilbud", "Timebestilling", "Om meg", "Kurs", "Kontakt"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Sosial terapeut",
    intro: "Jeg jobber mobilt som sosial terapeut og møter også kunder på nett via Teams.",
    contact: "Skriv til meg",
    logo: "Terapeut Ness – terapi og veiledning",
    portrait: "Portrett av Henning Stockmann Ness",
    serviceTitle: "Tilbudet",
    serviceIntro: "Tilbudet er for deg som ønsker noen å snakke med eller trenger støtte i sosiale spørsmål. Jeg møter kunder mobilt eller på nett via Teams.",
    serviceFacts: [
      { label: "Område", value: "Møre og Romsdal og nordlige deler av Vestland" },
      { label: "Varighet", value: "45 minutter" },
      { label: "Pris", value: "500 kr per avtale" },
    ],
    pendingTitle: "Må avklares før publisering",
    pending: ["Hva som skjer i en time", "Hvilke steder i Vestland jeg reiser til", "Hvilke dager og tider som kan bestilles", "Oppsett av timebestilling på nettsiden"],
    bookingTitle: "Timebestilling",
    bookingNote: "Tidslukene nedenfor er eksempler. Ingen time kan bestilles her ennå.",
    bookingDuration: "45 minutter · 500 kr",
    bookingMethod: "Velg møteform",
    bookingMethods: ["Nettmøte via Teams", "Mobilt møte"],
    bookingTime: "Eksempler på ledige tider",
    bookingSlots: ["Mandag 10.00", "Onsdag 13.00", "Fredag 11.00"],
    aboutTitle: "Om meg",
    aboutText: "Jeg heter Henning Stockmann Ness og arbeider som sosial terapeut. Jeg har 15 års erfaring med sosiale og atferdsmessige utfordringer. Jeg tar videreutdanning innen psykologi. Jeg tilbyr møter både mobilt og på nett via Teams.",
    illustrationAlt: "KI-illustrasjon av Henning Stockmann Ness i et kontormiljø",
    illustrationCaption: "KI-illustrasjon",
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
    draft: "Proposed new homepage",
    nav: ["Services", "Booking", "About me", "Courses", "Contact"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Social therapist",
    intro: "I work as a mobile social therapist and also meet clients online through Teams.",
    contact: "Write to me",
    logo: "Terapeut Ness – therapy and guidance",
    portrait: "Portrait of Henning Stockmann Ness",
    serviceTitle: "What I offer",
    serviceIntro: "This service is for anyone who wants someone to talk to or support with social concerns. I meet clients in person on a mobile basis or online through Teams.",
    serviceFacts: [
      { label: "Area", value: "Møre og Romsdal and northern parts of Vestland" },
      { label: "Duration", value: "45 minutes" },
      { label: "Price", value: "NOK 500 per appointment" },
    ],
    pendingTitle: "To confirm before publication",
    pending: ["What happens in a session", "Which places in Vestland I travel to", "Which days and times can be booked", "Setting up website booking"],
    bookingTitle: "Book a session",
    bookingNote: "The time slots below are examples. No session can be booked here yet.",
    bookingDuration: "45 minutes · NOK 500",
    bookingMethod: "Choose how to meet",
    bookingMethods: ["Online via Teams", "Mobile meeting"],
    bookingTime: "Example available times",
    bookingSlots: ["Monday 10:00", "Wednesday 13:00", "Friday 11:00"],
    aboutTitle: "About me",
    aboutText: "My name is Henning Stockmann Ness, and I work as a social therapist. I have 15 years of experience with social and behavioural challenges. I am undertaking further education in psychology. I offer both mobile and online meetings through Teams.",
    illustrationAlt: "AI illustration of Henning Stockmann Ness in an office setting",
    illustrationCaption: "AI illustration",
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
              <Image src={`${basePath}/terapeut-ness-logo.png`} alt={t.logo} width={1308} height={1202} sizes="(max-width: 900px) 180px, 240px" />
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
            <dl className="nd-service-facts">
              {t.serviceFacts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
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
        <div className="nd-about-grid">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <figure className="nd-about-illustration">
            <Image src={`${basePath}/henning-terapeut-illustrasjon.png`} alt={t.illustrationAlt} width={1202} height={1309} sizes="(max-width: 600px) 100vw, 540px" />
            <figcaption>{t.illustrationCaption}</figcaption>
          </figure>
        </div>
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
      <footer className="nd-footer">
        <div>
          <figure className="nd-varneth-logo">
            <Image src={`${basePath}/varneth-logo.jpg`} alt="Varneth Management" width={879} height={809} sizes="208px" />
          </figure>
          <span>{t.footer}</span>
        </div>
        <a href={`${basePath}/`}>{t.old}</a>
      </footer>
    </main>
  );
}

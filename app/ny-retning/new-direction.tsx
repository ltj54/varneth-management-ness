"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ContactForm } from "../contact-form";
import { certificates } from "../certificates";
import { BookPreview } from "./book-preview";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const liftUpUrl = "https://open.spotify.com/playlist/4oVSFjTjRKEowuHdfMS1R3";
const bookMusicUrl = "https://open.spotify.com/playlist/2yZdd4p0V3w4EYH8YBAaUE";

const copy = {
  nb: {
    skip: "Hopp til innhold",
    nav: ["Tilbud", "Avtal en samtale", "Om meg", "Kurs", "Kontakt"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Sosial terapeut",
    intro: "Jeg jobber mobilt som sosial terapeut og møter også klienter på nett via Zoom.",
    logo: "Terapeut Ness – terapi og veiledning",
    portrait: "Portrett av Henning Stockmann Ness",
    serviceTitle: "Tilbudet",
    serviceIntro: "Dette er et lavterskeltilbud for deg som ønsker noen å snakke med eller trenger hjelp med sosiale utfordringer. Du trenger ikke henvisning fra lege. Vi snakker om det du ønsker å ta opp, innenfor mine fagområder. Jeg møter klienter mobilt eller på nett via Zoom.",
    serviceFacts: [
      { label: "Område", value: "Fra Molde i nord til Førde i sør, og fra Måløy i vest til Sogndal i øst" },
      { label: "Tid", value: "Mandag–fredag kl. 10–21" },
      { label: "Varighet", value: "45 minutter" },
      { label: "Pris", value: "500 kr per avtale" },
      { label: "Ved besøk", value: "Reise og eventuelt opphold kommer i tillegg" },
    ],
    dogTitle: "Hundetrening",
    dogText: "Jeg er også hundeinstruktør og tilbyr trening av hunder som skal fungere som emosjonell støtte (ESA). Ta kontakt hvis du vil vite mer om dette tilbudet.",
    dogPhoto: "Henning sammen med hunden sin",
    aikiroPhoto: "Aikiro med Terapeut Ness-logoen",
    musicTitle: "LIFT UP",
    musicText: "Klienter kan lytte til LIFT UP-musikken gratis på Spotify.",
    musicLink: "Hør musikken på Spotify",
    bookingTitle: "Avtal en samtale",
    bookingNote: "Send meg en melding hvis du ønsker et nettmøte via Zoom eller at jeg kommer til deg. Skriv gjerne hvilke dager og tider som passer. Så avtaler vi tidspunkt og praktiske detaljer direkte. Du kan også nå meg på Zoom i arbeidstiden med møte-ID 576 960 6271.",
    bookingAction: "Ta kontakt om en samtale",
    aboutTitle: "Om meg",
    aboutText: "Jeg heter Henning Stockmann Ness og arbeider som sosial terapeut. Jeg har 15 års erfaring med sosiale og atferdsmessige utfordringer. Jeg tar videreutdanning innen psykologi. Jeg tilbyr møter både mobilt og på nett via Zoom. Jeg planlegger å åpne et fysisk kontor i Førde i Sunnfjord i løpet av 2027.",
    illustrationAlt: "Illustrert portrett av Henning Stockmann Ness i et kontormiljø",
    bookTitle: "I pappas trygge armer",
    bookText: "Jeg skriver på en bok om en vanskelig barndom, skjulte sannheter og veien til trygghet. Temaene har også sammenheng med arbeidet mitt som sosial terapeut. Boken er under arbeid.",
    bookPreviewLink: "Se en smakebit fra kapittel 1",
    bookMusicText: "Musikken gir et innblikk i bokens alvorlige temaer.",
    bookMusicLink: "Hør spillelisten på Spotify",
    bookAlt: "Omslag til boken I pappas trygge armer av Henning Stockmann Ness",
    coursesTitle: "Kurs og dokumenter",
    coursesIntro: "Her finner du kursbevisene mine, medlemsbeviset fra CTAA og registreringsdokumentet for Aikiro.",
    ctaaExplanation: "CTAA står for Complementary Therapists Accredited Association. Den britiske bransjeorganisasjonen tilbyr medlemskap og vurdering av utøvere innen alternativ, komplementær og holistisk behandling, coaching og velvære. CTAA akkrediterer også kurs og kursleverandører. Beviset nedenfor viser mitt medlemskap som utøver for 2026–2027.",
    ctaaLink: "Les mer hos CTAA",
    ctaaInsurance: "CTAA opplyser at medlemmer kan få tilgang til forsikringstilbud gjennom samarbeidspartnere. Ansvarsforsikring er ikke inkludert i medlemskapet, og mulighetene avhenger blant annet av hvor man bor.",
    ctaaInsuranceLink: "Se CTAAs informasjon om forsikring",
    ctaaLogoAlt: "CTAA-logo med teksten Approved Practitioner",
    open: "Se dokument",
    contactTitle: "Kontakt",
    contactText: "Har du spørsmål om tilbudet? Du kan skrive til meg på e-post.",
    discordText: "Du kan også snakke med meg på Discord.",
    footer: "Henning Stockmann Ness · Sosial terapeut",
  },
  en: {
    skip: "Skip to content",
    nav: ["Services", "Arrange a session", "About me", "Courses", "Contact"],
    firstName: "Henning",
    lastName: "Stockmann Ness",
    role: "Social therapist",
    intro: "I work as a mobile social therapist and also meet clients online through Zoom.",
    logo: "Terapeut Ness – therapy and guidance",
    portrait: "Portrait of Henning Stockmann Ness",
    serviceTitle: "What I offer",
    serviceIntro: "This is a low-threshold service for anyone who wants someone to talk to or help with social challenges. You do not need a doctor's referral. We talk about what you want to discuss, within my areas of practice. I meet clients in person on a mobile basis or online through Zoom.",
    serviceFacts: [
      { label: "Area", value: "From Molde in the north to Førde in the south, and from Måløy in the west to Sogndal in the east" },
      { label: "Hours", value: "Monday–Friday, 10:00–21:00" },
      { label: "Duration", value: "45 minutes" },
      { label: "Price", value: "NOK 500 per appointment" },
      { label: "In-person visits", value: "Travel and any accommodation are charged separately" },
    ],
    dogTitle: "Dog training",
    dogText: "I am also a dog trainer and offer training for dogs intended to provide emotional support (ESA). Contact me if you would like to know more about this service.",
    dogPhoto: "Henning with his dog",
    aikiroPhoto: "Aikiro with the Terapeut Ness logo",
    musicTitle: "LIFT UP",
    musicText: "Clients can listen to LIFT UP music for free on Spotify.",
    musicLink: "Listen on Spotify",
    bookingTitle: "Arrange a session",
    bookingNote: "Send me a message if you would like to meet online through Zoom or have me come to you. You can suggest days and times that suit you. We will agree on a time and the practical details directly. You can also reach me on Zoom during working hours using meeting ID 576 960 6271.",
    bookingAction: "Ask about a session",
    aboutTitle: "About me",
    aboutText: "My name is Henning Stockmann Ness, and I work as a social therapist. I have 15 years of experience with social and behavioural challenges. I am undertaking further education in psychology. I offer both mobile and online meetings through Zoom. I plan to open an office in Førde, Sunnfjord, during 2027.",
    illustrationAlt: "Illustrated portrait of Henning Stockmann Ness in an office setting",
    bookTitle: "I pappas trygge armer",
    bookText: "I am writing a book about a difficult childhood, hidden truths and the path to safety. Its themes also relate to my work as a social therapist. The book is still in progress.",
    bookPreviewLink: "See a preview of chapter 1",
    bookMusicText: "The music offers an introduction to the book's serious themes.",
    bookMusicLink: "Listen to the playlist on Spotify",
    bookAlt: "Cover of I pappas trygge armer by Henning Stockmann Ness",
    coursesTitle: "Courses and documents",
    coursesIntro: "Here you can view my course certificates, CTAA membership certificate and the registration document for Aikiro.",
    ctaaExplanation: "CTAA stands for Complementary Therapists Accredited Association. The UK-based professional association offers membership and assessment for practitioners in alternative, complementary and holistic therapies, coaching and wellness. CTAA also accredits courses and training providers. The certificate below shows my practitioner membership for 2026–2027.",
    ctaaLink: "Read more at CTAA",
    ctaaInsurance: "CTAA says members may have access to insurance offers through its partners. Liability insurance is not included in membership, and availability depends in part on location.",
    ctaaInsuranceLink: "See CTAA's insurance information",
    ctaaLogoAlt: "CTAA logo with the words Approved Practitioner",
    open: "View document",
    contactTitle: "Contact",
    contactText: "Have a question about the service? You can email me.",
    discordText: "You can also talk with me on Discord.",
    footer: "Henning Stockmann Ness · Social therapist",
  },
};

export function NewDirection() {
  const [language, setLanguage] = useState<"nb" | "en">("nb");
  const t = copy[language];

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  return (
    <main className="new-direction" id="top">
      <a className="nd-skip" href="#content">{t.skip}</a>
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
          <a className="nd-primary nd-hero-action" href="#bestilling">{t.bookingTitle}</a>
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
            <div className="nd-dog-service">
              <h3>{t.dogTitle}</h3>
              <p>{t.dogText}</p>
              <div className="nd-dog-photos">
                <Image className="nd-dog-photo" src={`${basePath}/henning-med-hund.jpg`} alt={t.dogPhoto} width={1152} height={1152} sizes="(max-width: 800px) 100vw, 400px" />
                <Image className="nd-dog-photo" src={`${basePath}/aikiro-terapeut-ness.png`} alt={t.aikiroPhoto} width={1086} height={1448} sizes="(max-width: 800px) 100vw, 400px" />
              </div>
            </div>
            <div className="nd-music-service">
              <h3>{t.musicTitle}</h3>
              <p>{t.musicText}</p>
              <a href={liftUpUrl} target="_blank" rel="noreferrer">{t.musicLink} ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="nd-booking nd-section" id="bestilling">
        <div className="nd-booking-inner">
          <h2>{t.bookingTitle}</h2>
          <p>{t.bookingNote}</p>
          <ContactForm className="nd-primary nd-booking-action" label={t.bookingAction} language={language} />
        </div>
      </section>

      <section className="nd-about nd-section" id="om">
        <div className="nd-about-grid">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <figure className="nd-about-illustration">
            <Image src={`${basePath}/henning-terapeut-illustrasjon.png`} alt={t.illustrationAlt} width={1202} height={1309} sizes="(max-width: 600px) 100vw, 540px" />
          </figure>
        </div>
      </section>

      <section className="nd-book nd-section" id="bok">
        <div className="nd-book-inner">
          <div>
            <h2>{t.bookTitle}</h2>
            <p>{t.bookText}</p>
            <BookPreview label={t.bookPreviewLink} language={language} />
            <p className="nd-book-music-note">{t.bookMusicText}</p>
            <a className="nd-book-music-link" href={bookMusicUrl} target="_blank" rel="noopener noreferrer">{t.bookMusicLink} ↗</a>
          </div>
          <Image src={`${basePath}/i-pappas-trygge-armer-cover.png`} alt={t.bookAlt} width={1024} height={1536} sizes="(max-width: 700px) 80vw, 300px" />
        </div>
      </section>

      <section className="nd-background nd-section" id="kurs">
        <div className="nd-section-head">
          <h2>{t.coursesTitle}</h2>
          <p>{t.coursesIntro}</p>
          <p className="nd-ctaa-explanation">{t.ctaaExplanation} <a href="https://www.ctaamembers.com/aboutctaa" target="_blank" rel="noopener noreferrer">{t.ctaaLink} ↗</a></p>
          <p className="nd-ctaa-explanation">{t.ctaaInsurance} <a href="https://www.ctaamembers.com/faqs" target="_blank" rel="noopener noreferrer">{t.ctaaInsuranceLink} ↗</a></p>
          <Image className="nd-ctaa-mark" src={`${basePath}/ctaa-approved-practitioner.png`} alt={t.ctaaLogoAlt} width={500} height={500} sizes="176px" />
        </div>
        <ul className="nd-course-list">
          {certificates.map((certificate) => (
            <li key={certificate.file}>
              <span><strong>{language === "nb" ? certificate.nb : certificate.en}</strong><small>{language === "nb" ? certificate.detailNb : certificate.detailEn}</small></span>
              <a href={`${basePath}/dokument/${certificate.slug}/`} target="_blank" rel="noopener noreferrer">{t.open}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="nd-contact nd-section" id="kontakt">
        <div className="nd-contact-inner">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="nd-email" href="mailto:bhstockmann@gmail.com">bhstockmann@gmail.com</a>
          <p>{t.discordText} <a href="https://discord.gg/Br6gMfUx" target="_blank" rel="noopener noreferrer">Discord ↗</a></p>
        </div>
      </section>
      <footer className="nd-footer">
        <div>
          <figure className="nd-varneth-logo">
            <Image src={`${basePath}/varneth-logo.jpg`} alt="Varneth Management" width={879} height={809} sizes="208px" />
          </figure>
          <span>{t.footer}</span>
        </div>
      </footer>
    </main>
  );
}

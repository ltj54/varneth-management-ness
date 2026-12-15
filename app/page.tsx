"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ContactForm } from "./contact-form";

const copy = {
  nb: {
    nav: ["Musikken", "Om Henning", "Kontakt"], label: "KI-musikkproduksjon · Egne utgivelser · Musikk som terapi",
    title: "Musikk.", italic: "Historier. Muligheter.",
    intro: "Varneth Management Ness arbeider med KI-musikkproduksjon, utgivelse av egen KI-musikk og noveller basert på sangtekstene. Henning Stockmann Ness står bak virksomheten og tilbyr erfaringsbasert veiledning om musikk som støtte og terapeutisk verktøy.",
    genreLabel: "Musikalsk retning", genre: "Melodic Metalcore / Alternative Metal, med elementer av post-hardcore og moderne hardrock.",
    listen: "Utforsk musikken", contact: "Ta kontakt",
    projects: "Varneth Management Ness", projectTitle: "Prosjekter og utgivelser.", projectIntro: "Foretakets egne musikkprosjekter. Finn riktig prosjekt på Facebook.", projectLink: "Se prosjektet på Facebook", brokenVisualLabel: "Broken Veil – tidligere og nåværende bandmedlemmer", brokenBandMembers: "Bildet samler tidligere og nåværende medlemmer av Broken Veil. Nye medlemmer er Jan «Iron» Kalland (68), gitarist, og Amy (26), gitarist.", brokenStoryLink: "Les første fortelling om Broken Veil", brokenBook3Link: "Les bok 3 – Cruiset", brokenBook2Music: "Hør musikken til bok 2", brokenBook2Label: "Bok under arbeid", brokenBook2Title: "Broken Veil – bok 2", brokenBook2Text: "Henning arbeider nå med neste bok i Broken Veil-fortellingen. Omslaget er klart, mens historien fortsatt er under utvikling.", brokenBook2Alt: "Omslag til Broken Veil bok 2, skrevet av Henning Stockmann Ness", brokenBook2MusicAlt: "Musikkcoveret The Short Story Score til Broken Veil bok 2", brokenBandDescription: "HENNING – grunnlegger og tidligere management-CEO, nå gitarist og en av grunnleggerne av Broken Veil. EMMELY – tredjegenerasjons vokalist og nåværende vokalist i Broken Veil, datter av Henning og Karianne. KARIANNE – Hennings kone og nåværende management-CEO. MARA – andregenerasjons vokalist, nå reservegitarist og bandsjef. EMIL – trommeslager og bror til Emma, førstegenerasjons vokalist og medgrunnlegger av Broken Veil. Alt er fiktivt og introduserer KI-bandet Broken Veil.", upcomingLabel: "Under planlegging", upcomingTitle: "Ashes Before Dawn / After We Burn", upcomingText: "To nye Broken Veil-produksjoner er under planlegging med musikalsk inspirasjon fra Arch Enemy. Utgivelsesdatoene er foreløpig ikke bestemt. Følg Broken Veil på Facebook for oppdateringer.", upcomingLink: "Se siste nytt på Facebook", upcomingAltOne: "Broken Veil – Ashes Before Dawn, et forspill til After We Burn", upcomingAltTwo: "Broken Veil – After We Burn", featuredLabel: "Utvalgt låt", featuredText: "Crown of Cracks fra Black Veil Hearts.", featuredLink: "Hør låten på Spotify", storyLabel: "Nytt prosjekt", storyTitle: "KI-storytelling musikkprosjekt", storyCaption: "Et nytt musikkprosjekt der sangene forteller historien.", storyAltOne: "KI-musikkillustrasjon med tittelen The Dark Romance", storyAltTwo: "KI-musikkillustrasjon med tittelen Kiss Me When the World Ends", storyAltThree: "Teaserbilde til KI-storytellingprosjektet The Dead Romance",
    covers: "Coverbilder", coversTitle: "Utvalgte coverbilder.", coversIntro: "Tre coverbilder hører til Broken Veil. «Home to You» hører til Black Veil Hearts.", coverOpen: "Åpne omslaget i full størrelse",
    ai: "Eget KI-musikkprosjekt", search: "Søk på Spotify",
    human: "Bak uttrykket", humanTitle: "Henning", humanLast: "Stockmann Ness.", portraitAlt: "Presentasjonsbilde av Henning Stockmann Ness", portraitCaption: "Henning Stockmann Ness · Varneth Management Ness", illustrationAlt: "KI-illustrasjon av Henning og Varneth Management Ness", illustrationCaption: "KI-illustrasjon av Henning og Varneth Management Ness – kreativitet, musikk og teknologi i utvikling.",
    bio: "Henning driver med KI-musikkproduksjon og utgir egen KI-musikk og noveller basert på sangtekstene. Gjennom Varneth Management Ness deler han også egne erfaringer med musikk som støtte og terapeutisk verktøy.", trainingTitle: "Relevant bakgrunn", training: ["Grunnkurs i AI engineering – pågående", "Grunnkurs i music management – pågående", "Grunnkurs i musikkproduksjon – pågående", "Egen produksjonserfaring: 2 album, 5 EP-er og 12 singler"],
    approach: "Kreativitet møter teknologi", approachText: "Egne musikkprosjekter. Nye verktøy. Et personlig uttrykk.",
    craft: "Tjenestene", craftTitle: "Dette arbeider Henning med.", managementOverviewAlt: "Varneth Management – oversikt over support, musikkproduksjon og publisering", managementOverviewCaption: "Planlagt oversikt for Varneth Management: support, musikkproduksjon og publisering.",
    services: [{ title: "KI-musikkproduksjon", text: "Utvikling og produksjon av egne musikkprosjekter med KI som kreativt verktøy." }, { title: "Egne utgivelser", text: "Utgivelse av egen KI-musikk og noveller som bygger videre på historiene i sangtekstene." }, { title: "Musikk som terapi", text: "Erfaringsbasert veiledning om hvordan musikk kan brukes som støtte og terapeutisk verktøy." }],
    inspiration: "På Hennings spilleliste", inspirationNote: "Musikalsk inspirasjon · uavhengige artister", inspirationLink: "Spotify-søk",
    end: "Har du et", endItalic: "spørsmål?", endText: "Vil du snakke om KI-musikkproduksjon, egne utgivelser eller erfaringsbasert bruk av musikk? Ta kontakt med Henning.", email: "Skriv til Henning", facebook: "Følg Varneth", footer: "KI-musikkproduksjon · Egne utgivelser · Musikk som terapi",
  },
  en: {
    nav: ["The music", "About Henning", "Contact"], label: "AI music production · Original releases · Music as therapy",
    title: "Music.", italic: "Stories. Opportunities.",
    intro: "Varneth Management Ness works with AI music production, original AI music releases and short stories based on song lyrics. Henning Stockmann Ness leads the company and offers experience-based guidance on music as support and a therapeutic tool.",
    genreLabel: "Musical direction", genre: "Melodic Metalcore / Alternative Metal, with elements of post-hardcore and modern hard rock.",
    listen: "Explore the music", contact: "Get in touch",
    projects: "Varneth Management Ness", projectTitle: "Projects and releases.", projectIntro: "The company’s original music projects. Find the right project on Facebook.", projectLink: "View project on Facebook", brokenVisualLabel: "Broken Veil – former and current band members", brokenBandMembers: "The image brings together former and current members of Broken Veil. New members are Jan “Iron” Kalland (68), guitarist, and Amy (26), guitarist.", brokenStoryLink: "Read the first Broken Veil story", brokenBook3Link: "Read book 3 – The Cruise", brokenBook2Music: "Listen to the music for book 2", brokenBook2Label: "Book in progress", brokenBook2Title: "Broken Veil – book 2", brokenBook2Text: "Henning is currently working on the next book in the Broken Veil story. The cover is ready while the story is still in development.", brokenBook2Alt: "Cover of Broken Veil book 2, written by Henning Stockmann Ness", brokenBook2MusicAlt: "The Short Story Score music cover for Broken Veil book 2", brokenBandDescription: "HENNING – founder and former management CEO, now guitarist and one of Broken Veil’s founders. EMMELY – third-generation vocalist and current Broken Veil vocalist, daughter of Henning and Karianne. KARIANNE – Henning’s wife and current management CEO. MARA – second-generation vocalist, now reserve guitarist and band leader. EMIL – drummer and brother of Emma, first-generation vocalist and co-founder of Broken Veil. Everything is fictional and introduces the AI band Broken Veil.", upcomingLabel: "In planning", upcomingTitle: "Ashes Before Dawn / After We Burn", upcomingText: "Two new Broken Veil productions are in planning, with musical inspiration from Arch Enemy. Release dates have not yet been decided. Follow Broken Veil on Facebook for updates.", upcomingLink: "See the latest news on Facebook", upcomingAltOne: "Broken Veil – Ashes Before Dawn, a prelude to After We Burn", upcomingAltTwo: "Broken Veil – After We Burn", featuredLabel: "Featured track", featuredText: "Crown of Cracks by Black Veil Hearts.", featuredLink: "Listen on Spotify", storyLabel: "New project", storyTitle: "AI storytelling music project", storyCaption: "A new music project where the songs tell the story.", storyAltOne: "AI music artwork titled The Dark Romance", storyAltTwo: "AI music artwork titled Kiss Me When the World Ends", storyAltThree: "Teaser artwork for the AI storytelling project The Dead Romance",
    covers: "Cover artwork", coversTitle: "Selected artwork.", coversIntro: "Three covers belong to Broken Veil. «Home to You» belongs to Black Veil Hearts.", coverOpen: "Open full-size artwork",
    ai: "Original AI music project", search: "Search on Spotify",
    human: "Behind the sound", humanTitle: "Henning", humanLast: "Stockmann Ness.", portraitAlt: "Portrait of Henning Stockmann Ness", portraitCaption: "Henning Stockmann Ness · Varneth Management Ness", illustrationAlt: "AI illustration of Henning and Varneth Management Ness", illustrationCaption: "AI illustration of Henning and Varneth Management Ness – creativity, music and technology in development.",
    bio: "Henning works with AI music production and releases original AI music and short stories based on song lyrics. Through Varneth Management Ness, he also shares his experience of music as support and a therapeutic tool.", trainingTitle: "Relevant background", training: ["Foundation course in AI engineering – in progress", "Foundation course in music management – in progress", "Foundation course in music production – in progress", "Independent production experience: 2 albums, 5 EPs and 12 singles"],
    approach: "Creativity meets technology", approachText: "Original music projects. New tools. A personal expression.",
    craft: "Services", craftTitle: "What Henning works with.", managementOverviewAlt: "Varneth Management – overview of support, music production and publishing", managementOverviewCaption: "Planned overview for Varneth Management: support, music production and publishing.",
    services: [{ title: "AI music production", text: "Developing and producing original music projects with AI as a creative tool." }, { title: "Original releases", text: "Releasing original AI music and short stories that expand on the stories told in the song lyrics." }, { title: "Music as therapy", text: "Experience-based guidance on how music can be used as support and a therapeutic tool." }],
    inspiration: "On Henning’s playlist", inspirationNote: "Musical inspiration · independent artists", inspirationLink: "Spotify search",
    end: "Have a", endItalic: "question?", endText: "Want to talk about AI music production, original releases or the experience-based use of music? Get in touch with Henning.", email: "Write to Henning", facebook: "Follow Varneth", footer: "AI music production · Original releases · Music as therapy",
  },
};
const search = (name: string) => `https://open.spotify.com/search/${encodeURIComponent(name)}`;
const featuredTrack = "https://open.spotify.com/track/4G7Vy4gDtq8GbPiS72hXqZ";
const covers = [
  { file: "home-to-you", title: "Home to You", project: "Black Veil Hearts", socialUrl: "https://www.facebook.com/share/1U9urN8ys5/", size: 1254 },
  { file: "scars-dont-lie", title: "Scars Don’t Lie", project: "Broken Veil", socialUrl: "https://www.facebook.com/share/14ktmModUdV/", size: 724 },
  { file: "until-you-return", title: "Until You Return", project: "Broken Veil", socialUrl: "https://www.facebook.com/share/14ktmModUdV/", size: 1254 },
  { file: "abyssal", title: "Abyssal", project: "Broken Veil", socialUrl: "https://www.facebook.com/share/14ktmModUdV/", size: 1254 },
];
const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

export default function Home() {
  const [language, setLanguage] = useState<"nb" | "en">("nb");
  const [selectedCover, setSelectedCover] = useState<(typeof covers)[number] | null>(null);
  const coverDialog = useRef<HTMLDialogElement>(null);
  const t = copy[language];
  useEffect(() => {
    if (!selectedCover) return;
    const dialog = coverDialog.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [selectedCover]);
  useEffect(() => { document.documentElement.lang = language; }, [language]);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Varneth Management Ness"><strong>VARNETH</strong><small>MANAGEMENT NESS</small></a>
        <nav aria-label={language === "nb" ? "Hovedmeny" : "Main navigation"}>
          <a href="#musikk">{t.nav[0]}</a><a href="#henning">{t.nav[1]}</a><a href="#kontakt">{t.nav[2]} <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="languages">
          <button onClick={() => setLanguage("nb")} aria-pressed={language === "nb"} lang="nb">NO</button><span>/</span><button onClick={() => setLanguage("en")} aria-pressed={language === "en"} lang="en">EN</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="atmosphere" aria-hidden="true"><i /><i /><i /></div>
        <div className="hero-copy"><p className="eyebrow">{t.label}</p><h1>{t.title}<em>{t.italic}</em></h1><p className="intro">{t.intro}</p><p className="genre-line"><span>{t.genreLabel}</span>{t.genre}</p><div className="hero-actions"><a className="button" href="#musikk">{t.listen}<span aria-hidden="true">↘</span></a><a className="text-link" href="#kontakt">{t.contact} ↗</a></div><a className="new-direction-link" href={`${basePath}/ny-retning/`}>{language === "nb" ? "Se forslag til ny side" : "Preview the new direction"} ↗</a></div>
        <div className="emblem"><div className="halo" aria-hidden="true" /><Image src={`${basePath}/varneth-logo.jpg`} alt="Varneth Management — Music, People, Opportunities, Together. Building a Brighter Tomorrow." width={879} height={809} loading="eager" fetchPriority="high" sizes="(max-width: 900px) 90vw, 48vw" /></div>
        <div className="hero-bottom"><span>INDEPENDENT SOUND / NORWAY</span><a href="#musikk" aria-label={t.listen}>↓</a></div>
      </section>

      <section className="music section" id="musikk">
        <div className="section-heading"><div><p className="eyebrow">{t.projects}</p><h2>{t.projectTitle}</h2></div><p>{t.projectIntro}</p></div>
        <div className="project-grid">
          {[{ name: "Broken Veil", url: "https://www.facebook.com/share/14ktmModUdV/", image: "broken-veil-project-card.png", width: 240, height: 201, className: "project-broken-veil" }, { name: "Black Veil Hearts", url: "https://www.facebook.com/share/1U9urN8ys5/", image: "black-veil-hearts-project-card.png", width: 240, height: 160, className: "project-black-veil-hearts" }].map(({ name, url, image, width, height, className }) => <a className={`project ${className}`} href={url} target="_blank" rel="noreferrer" key={name}><div className="project-art project-band-art"><Image src={`${basePath}/${image}`} alt={`${name} – ${language === "nb" ? "KI-band" : "AI band"}`} width={width} height={height} sizes="(max-width: 700px) 90vw, 672px" /></div><div className="project-content"><p className="eyebrow">{t.ai}</p><h3>{name}</h3><span className="project-link">{t.projectLink}<b aria-hidden="true">↗</b></span></div></a>)}
        </div>
        <figure className="project-feature-image"><Image src={`${basePath}/broken-veil-band.png`} alt={t.brokenVisualLabel} width={1374} height={1145} sizes="(max-width: 900px) 90vw, 70vw" /><figcaption>{t.brokenVisualLabel}</figcaption><p className="project-feature-copy">{t.brokenBandMembers}</p><a className="project-story-link" href={`${basePath}/broken-veil`}>{t.brokenStoryLink} <span aria-hidden="true">↗</span></a><a className="project-story-link" href={`${basePath}/broken-veil/book-3`}>{t.brokenBook3Link} <span aria-hidden="true">↗</span></a></figure>
        <article className="book-preview"><div className="book-preview-media"><figure><Image src={`${basePath}/broken-veil-book-2-cover.png`} alt={t.brokenBook2Alt} width={1024} height={1536} sizes="(max-width: 700px) 90vw, 360px" /><figcaption>{language === "nb" ? "Bokomslag · Broken Veil bok 2" : "Book cover · Broken Veil book 2"}</figcaption></figure><figure><Image src={`${basePath}/broken-veil-book-2-music-cover.png`} alt={t.brokenBook2MusicAlt} width={1024} height={1536} sizes="(max-width: 700px) 90vw, 360px" /><figcaption>{language === "nb" ? "Musikken til bok 2 · The Short Story Score" : "Music for book 2 · The Short Story Score"}</figcaption></figure></div><div className="book-preview-content"><p className="eyebrow">{t.brokenBook2Label}</p><h3>{t.brokenBook2Title}</h3><p className="book-preview-copy">{t.brokenBook2Text}</p><a className="button outline story-music-link" href="https://open.spotify.com/playlist/1EDMImA1bqtromfgivFvij" target="_blank" rel="noreferrer">{t.brokenBook2Music} <span aria-hidden="true">↗</span></a></div></article>
        <figure className="project-feature-image management-feature-image"><Image src={`${basePath}/broken-veil-management.png`} alt="Broken Veil sammen med managementet" width={1374} height={1145} sizes="(max-width: 900px) 90vw, 70vw" /><figcaption>Broken Veil sammen med managementet.</figcaption><p className="project-feature-copy">{t.brokenBandDescription}</p></figure>
        <section className="upcoming-production" aria-labelledby="upcoming-production-title">
          <div className="section-heading"><div><p className="eyebrow">{t.upcomingLabel}</p><h2 id="upcoming-production-title">{t.upcomingTitle}</h2></div><p>{t.upcomingText}</p></div>
          <div className="upcoming-production-grid"><figure><Image src={`${basePath}/broken-veil-ashes-before-dawn.png`} alt={t.upcomingAltOne} width={1254} height={1254} sizes="(max-width: 700px) 90vw, 45vw" /><figcaption>Ashes Before Dawn</figcaption></figure><figure><Image src={`${basePath}/broken-veil-after-we-burn.png`} alt={t.upcomingAltTwo} width={1254} height={1254} sizes="(max-width: 700px) 90vw, 45vw" /><figcaption>After We Burn</figcaption></figure></div>
          <a className="project-story-link upcoming-production-link" href="https://www.facebook.com/share/14ktmModUdV/" target="_blank" rel="noreferrer">{t.upcomingLink} <span aria-hidden="true">↗</span></a>
        </section>
      <div className="cover-gallery" id="coverbilder" aria-labelledby="covers-title">
        <div className="section-heading"><div><p className="eyebrow">{t.covers}</p><h2 id="covers-title">{t.coversTitle}</h2></div><p>{t.coversIntro}</p></div>
        <div className="cover-grid">
          {covers.map(cover => <figure className="cover-card" key={cover.file}>
            <button className="cover-trigger" type="button" onClick={() => setSelectedCover(cover)} aria-label={`${t.coverOpen}: ${cover.title}`}>
              <Image src={`${basePath}/covers/${cover.file}.png`} alt={`${cover.project} — ${cover.title}`} width={cover.size} height={cover.size} sizes="(max-width: 600px) 88vw, 43vw" />
              <span className="cover-open">{t.coverOpen} <span aria-hidden="true">↗</span></span>
            </button>
            <figcaption><p className="eyebrow">{cover.project}</p><h3>{cover.title}</h3></figcaption>
          </figure>)}
        </div>
        {selectedCover && <dialog ref={coverDialog} className="cover-modal" aria-labelledby="cover-modal-title" onCancel={() => setSelectedCover(null)} onClose={() => setSelectedCover(null)}>
          <div className="cover-modal-content">
            <button className="cover-close" type="button" onClick={() => setSelectedCover(null)} aria-label={language === "nb" ? "Lukk coverbildet" : "Close cover artwork"}>×</button>
            <Image src={`${basePath}/covers/${selectedCover.file}.png`} alt={`${selectedCover.project} — ${selectedCover.title}`} width={selectedCover.size} height={selectedCover.size} loading="eager" sizes="(max-width: 900px) 92vw, 70vw" />
            <div className="cover-modal-caption"><span>{selectedCover.project}</span><h3 id="cover-modal-title">{selectedCover.title}</h3><a className="text-link" href={selectedCover.socialUrl} target="_blank" rel="noreferrer">{t.projectLink} ↗</a></div>
          </div>
        </dialog>}
        </div>
        <div className="featured-track"><div><p className="eyebrow">{t.featuredLabel}</p><h3>{t.featuredText}</h3></div><a className="button outline" href={featuredTrack} target="_blank" rel="noreferrer">{t.featuredLink} <span aria-hidden="true">↗</span></a></div>
        <section className="story-project" aria-labelledby="story-project-title"><div className="section-heading"><div><p className="eyebrow">{t.storyLabel}</p><h2 id="story-project-title">{t.storyTitle}</h2></div></div><div className="story-art-grid"><figure><Image src={`${basePath}/storytelling-1.png`} alt={t.storyAltOne} width={1254} height={1254} sizes="(max-width: 700px) 90vw, 45vw" /></figure><figure><Image src={`${basePath}/storytelling-2.png`} alt={t.storyAltTwo} width={1254} height={1254} sizes="(max-width: 700px) 90vw, 45vw" /></figure><figure><Image src={`${basePath}/the-dead-romance.png`} alt={t.storyAltThree} width={1024} height={1536} sizes="(max-width: 480px) 90vw, 430px" /></figure></div><p className="story-project-caption">{t.storyCaption}</p></section>
      </section>

      <section className="about section" id="henning"><div className="about-content-grid"><div className="about-copy"><p className="eyebrow">{t.human}</p><h2>{t.humanTitle}<br /><em>{t.humanLast}</em></h2><p className="bio">{t.bio}</p><div className="background-list"><p className="eyebrow">{t.trainingTitle}</p><ul>{t.training.map(item => <li key={item}>{item}</li>)}</ul></div><a className="facebook-icon-link" href="https://www.facebook.com/share/1WVwG43WTq/" target="_blank" rel="noreferrer" aria-label="Facebook: Varneth Management Ness"><span className="facebook-icon-crop"><Image src={`${basePath}/facebook-brand.png`} alt="" width={40} height={40} sizes="40px" /></span><span>{t.facebook}</span></a></div><figure className="about-portrait"><Image src={`${basePath}/henning-stockmann-ness-portrait.png`} alt={t.portraitAlt} width={1086} height={1448} sizes="(max-width: 900px) 90vw, 45vw" /><figcaption>{t.portraitCaption}</figcaption></figure></div><figure className="about-illustration about-secondary-illustration"><Image src={`${basePath}/about-ai.png`} alt={t.illustrationAlt} width={1536} height={1152} sizes="(max-width: 900px) 90vw, 768px" /><figcaption>{t.illustrationCaption}</figcaption></figure></section>

      <section className="services section" aria-labelledby="services-title"><div className="section-heading"><div><p className="eyebrow">{t.craft}</p><h2 id="services-title">{t.craftTitle}</h2></div></div><div className="service-grid">{t.services.map(service => <article key={service.title}><h3>{service.title}</h3><p>{service.text}</p></article>)}</div><figure className="management-overview"><Image src={`${basePath}/varneth-management-overview.png`} alt={t.managementOverviewAlt} width={1536} height={1024} sizes="(max-width: 900px) 90vw, 80vw" /><figcaption>{t.managementOverviewCaption}</figcaption></figure></section>


      <aside className="inspiration section"><div><p className="eyebrow">{t.inspiration}</p><small>{t.inspirationNote}</small></div><div className="inspiration-links">{["Gravel N Bones", "Iron West", "Abdysall", "Arch Enemy"].map(name=><a href={search(name)} target="_blank" rel="noreferrer" key={name}>{name}<small>{t.inspirationLink} ↗</small></a>)}</div></aside>

      <section className="contact section" id="kontakt"><p className="eyebrow">Varneth Management Ness</p><h2>{t.end}<br /><em>{t.endItalic}</em></h2><p>{t.endText}</p><ContactForm className="button" label={t.email} language={language} /><a className="email" href="mailto:bhstockmann@gmail.com">bhstockmann@gmail.com</a></section>
      <footer><a className="footer-brand" href="#top">VARNETH</a><span>{t.footer}</span><small>© {new Date().getFullYear()} Varneth Management Ness</small></footer>
    </main>
  );
}

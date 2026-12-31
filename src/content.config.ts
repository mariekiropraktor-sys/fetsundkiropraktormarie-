import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blogginnleggene ligger som Markdown i src/content/blogg/.
// Filnavnet er adressen: hvorfor-blir-jeg-svimmel.md → /hvorfor-blir-jeg-svimmel/
const blogg = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blogg" }),
  schema: z.object({
    title: z.string(),
    seoTittel: z.string().optional(), // kortere tittel for Google (maks ca. 60 tegn), ellers brukes title
    description: z.string().default(""),
    date: z.coerce.date(),
    tema: z.enum(["svimmelhet", "nakke-og-hode", "rygg-og-ledd"]),
    image: z.string().optional(),
    bildeTekst: z.string().optional(), // liten tekst under toppbildet, f.eks. «Illustrasjonen er laget med KI.»
    kortFortalt: z.array(z.string()).default([]), // 3–4 punkter øverst i innlegget
    forfatter: z.string().default("Marie Hermansen"),
    // utkast: true = siden bygges (så Marie kan lese den), men vises ikke i lister,
    // sitemap eller hos Google før den settes til false
    utkast: z.boolean().default(false),
    // forslag: true = utkast laget av den daglige agenten, vises under «Forslag fra agenten» i Kommandosentralen
    forslag: z.boolean().default(false),
  }),
});

// Faste fagsider om svimmelhet: src/content/svimmelhet/<adresse>.md → /svimmelhet/<adresse>/
// Feltene er valgt slik at de kan flyttes 1:1 til et Sanity-skjema («svimmelhetsside»).
const svimmelhet = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/svimmelhet" }),
  schema: z.object({
    tittel: z.string(), // overskriften på siden
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    ingress: z.string(), // første avsnitt øverst på siden
    kortTekst: z.string(), // kort tekst på kortet på svimmelhetssiden
    rekkefolge: z.number().default(10),
    bilde: z.string().optional(),
    bildeAlt: z.string().optional(), // beskrivelse av motivet for skjermlesere
    bildeTekst: z.string().optional(), // synlig, pasientrettet bildetekst
    bildeKilde: z.string().optional(), // f.eks. KI-generert illustrasjonsfoto
    kortFortalt: z.array(z.string()).default([]), // 3–4 punkter øverst på siden
    kjennetegn: z.array(z.string()).default([]), // «Kjenner du deg igjen?»-listen
    faq: z.array(z.object({ sporsmal: z.string(), svar: z.string() })).default([]),
    kilder: z.array(z.object({ tekst: z.string(), lenke: z.string().optional() })).default([]),
    oppdatert: z.coerce.date(),
  }),
});

// Diagnosesider om skulder: src/content/skulder/<adresse>.md → /skuldersmerter/<adresse>/
const skulder = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/skulder" }),
  schema: z.object({
    tittel: z.string(), // overskriften på siden
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    ingress: z.string(), // første avsnitt øverst på siden
    kortTekst: z.string(), // kort tekst på kortet under «Andre skulderplager»
    rekkefolge: z.number().default(10),
    bilde: z.string().optional(),
    bildeAlt: z.string().optional(), // beskrivelse av motivet for skjermlesere
    bildeTekst: z.string().optional(), // synlig, pasientrettet bildetekst
    bildeKilde: z.string().optional(), // f.eks. KI-generert illustrasjonsfoto
    kortFortalt: z.array(z.string()).default([]), // 3–4 punkter øverst på siden
    kjennetegn: z.array(z.string()).default([]), // «Kjenner du deg igjen?»-listen
    faq: z.array(z.object({ sporsmal: z.string(), svar: z.string() })).default([]),
    kilder: z.array(z.object({ tekst: z.string(), lenke: z.string().optional() })).default([]),
    oppdatert: z.coerce.date(),
  }),
});

// Sider om behandlingsmetoder som ikke finnes på klinikksiden:
// src/content/behandlingsmetode/<adresse>.md → /behandlingsmetode/<adresse>/
const behandlingsmetode = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/behandlingsmetode" }),
  schema: z.object({
    tittel: z.string(), // overskriften på siden
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    ingress: z.string(), // første avsnitt øverst på siden
    kortTekst: z.string(), // kort tekst på kortene under «Andre metoder»
    rekkefolge: z.number().default(10),
    bilde: z.string().optional(),
    bildeAlt: z.string().optional(), // beskrivelse av motivet for skjermlesere
    bildeTekst: z.string().optional(), // synlig, pasientrettet bildetekst
    bildeKilde: z.string().optional(), // f.eks. KI-generert illustrasjonsfoto
    kortFortalt: z.array(z.string()).default([]), // 3–4 punkter øverst på siden
    brukesVed: z.array(z.string()).default([]), // «Brukes ofte ved»-listen i toppen
    faq: z.array(z.object({ sporsmal: z.string(), svar: z.string() })).default([]),
    kilder: z.array(z.object({ tekst: z.string(), lenke: z.string().optional() })).default([]),
    oppdatert: z.coerce.date(),
  }),
});

// Interessefeltene etter svimmelhet: hodepine og kjeve. Én fil per side:
// src/content/fagomrade/hodepine.md → /hodepine/, kjevesmerter.md → /kjevesmerter/
// (sidene ligger i src/pages/<adresse>/index.astro og bruker komponenten Fagomrade.astro)
const fagomrade = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/fagomrade" }),
  schema: z.object({
    tittel: z.string(),
    seoTittel: z.string(),
    beskrivelse: z.string(),
    ingress: z.string(),
    bilde: z.string().optional(),
    bildeAlt: z.string().optional(), // beskrivelse av motivet for skjermlesere
    bildeTekst: z.string().optional(), // synlig, pasientrettet bildetekst
    bildeKilde: z.string().optional(), // f.eks. KI-generert illustrasjonsfoto
    kortFortalt: z.array(z.string()).default([]),
    kjennetegn: z.array(z.string()).default([]), // «Kjenner du deg igjen?»-listen
    typerTittel: z.string(), // overskrift over kortene, f.eks. «Typer hodepine»
    typer: z.array(z.object({ navn: z.string(), tekst: z.string(), lenke: z.string().optional() })).default([]),
    innlegg: z.array(z.string()).default([]), // blogginnlegg som vises nederst (filnavn uten .md)
    faq: z.array(z.object({ sporsmal: z.string(), svar: z.string() })).default([]),
    kilder: z.array(z.object({ tekst: z.string(), lenke: z.string().optional() })).default([]),
    oppdatert: z.coerce.date(),
  }),
});

// Faste sider der koden styrer oppsettet, men tekstene ligger her (redigeres i Kommandosentralen).
// Én mappe per side: src/content/faste/<side>/innhold.md. Felt merket .describe("markdown")
// er Markdown-tekst (overskrifter med ##, lister, lenker). Koder som {klinikk} og
// {pris:Svimmelhetsundersøkelse} byttes ut fra src/data/site.ts (se src/lib/md.ts).
const sporsmal = z.array(z.object({ sporsmal: z.string(), svar: z.string() })).default([]);
const fast = (mappe: string) => glob({ pattern: "innhold.md", base: `./src/content/faste/${mappe}` });

const sideKrystallsyke = defineCollection({
  loader: fast("krystallsyke"),
  schema: z.object({
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    tittel: z.string(), // overskriften øverst på siden
    ingress: z.string(), // teksten under overskriften ({klinikk} blir klinikknavnet)
    kompetanse: z.string().describe("markdown"), // boksen med bilde av Marie rett under toppen
    omKrystallsyke: z.string().describe("markdown"), // fra «Hva er krystallsyke?» til bestillingsknappen
    behandling: z.string().describe("markdown"), // etter bestillingsknappen
    lesMer: z.string().describe("markdown"), // den lyse boksen med lenker til Krystallsykehjelpen
    narHjelp: z.string().describe("markdown"), // «Når bør du oppsøke hjelp?»
    faq: sporsmal,
    kilder: z.string().describe("markdown"), // nummerert liste med kildene
    bestillTittel: z.string(), // overskrift i bestillingsfeltet nederst
    bestillTekst: z.string().optional(), // tekst i bestillingsfeltet nederst
  }),
});

const sideSvimmelhet = defineCollection({
  loader: fast("svimmelhet"),
  schema: z.object({
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    tittel: z.string(), // overskriften øverst på siden
    ingress: z.string(), // teksten under overskriften ({klinikk} blir klinikknavnet)
    typer: z.array(z.object({ navn: z.string(), tekst: z.string(), lenke: z.string() })).default([]), // kortene under toppen
    forklaring: z.string().describe("markdown"), // den hvite delen under kortene
    undersokelse: z.string().describe("markdown"), // ved siden av bildet. {pris:Svimmelhetsundersøkelse} viser prisen fra prislisten
    narUndersokt: z.string().describe("markdown"), // «Når bør du få svimmelheten undersøkt?»
    akutt: z.string().describe("markdown"), // den oransje boksen (ring 113)
    faq: sporsmal,
    bestillTittel: z.string(), // overskrift i bestillingsfeltet nederst
    bestillTekst: z.string().optional(), // tekst i bestillingsfeltet nederst
  }),
});

const sideOmMarie = defineCollection({
  loader: fast("om-marie"),
  schema: z.object({
    seoTittel: z.string(), // tittelen Google viser
    beskrivelse: z.string(), // teksten Google viser under tittelen
    tittel: z.string(), // overskriften øverst på siden
    ingress: z.string(), // teksten under overskriften ({klinikk} blir klinikknavnet)
    hvemErJeg: z.string().describe("markdown"), // første hvite del
    vng: z.string().describe("markdown"), // ved siden av bildet med VNG-briller
    allmenn: z.string().describe("markdown"), // «Også allmennkiropraktor» (listen over metoder kommer etter)
    slikJobber: z.string().describe("markdown"), // ved siden av bildet fra behandlingsrommet
    etterutdanning: z.string().describe("markdown"), // før kurslisten
    kurs: z.array(z.object({ ar: z.string(), tekst: z.string() })).default([]), // kurslisten med årstall
    etterKurs: z.string().describe("markdown"), // etter kurslisten
    utenfor: z.string().describe("markdown"), // «Utenfor klinikken»
    bestillTittel: z.string(), // overskrift i bestillingsfeltet nederst
    bestillTekst: z.string().optional(), // tekst i bestillingsfeltet nederst
  }),
});

// Kort beskjed øverst på forsiden (components/Beskjed.astro)
const beskjed = defineCollection({
  loader: fast("beskjed"),
  schema: z.object({
    aktiv: z.boolean().default(false), // slå beskjeden av og på
    tekst: z.string(), // én kort setning
    lenkeTekst: z.string().optional(), // valgfri lenke etter teksten
    lenke: z.string().optional(),
    fra: z.coerce.date().optional(), // første dag beskjeden vises (tom = med en gang)
    til: z.coerce.date(), // siste dag beskjeden vises, så forsvinner den av seg selv
  }),
});

export const collections = { blogg, svimmelhet, skulder, behandlingsmetode, fagomrade, sideKrystallsyke, sideSvimmelhet, sideOmMarie, beskjed };

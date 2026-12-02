import { marked } from "marked";
import { site, pris } from "../data/site";

// Gjør tekst fra innholdsfilene (src/content/faste/) om til HTML.
// Tekstene skrives som Markdown (redigeres i Kommandosentralen).
// Faste koder som byttes ut automatisk, så de alltid stemmer med src/data/site.ts:
//   {klinikk}         → navnet på klinikken
//   {telefon}         → telefonnummeret
//   {pris:Timetype}   → prisen fra prislisten, f.eks. {pris:Svimmelhetsundersøkelse}
export function fyllInn(tekst: string): string {
  return tekst
    .replace(/\{klinikk\}/g, site.klinikk)
    .replace(/\{telefon\}/g, site.telefon)
    .replace(/\{pris:([^}]+)\}/g, (_, navn: string) => pris(navn.trim()));
}

export function md(tekst: string | undefined): string {
  if (!tekst) return "";
  return marked.parse(fyllInn(tekst), { async: false, gfm: true }) as string;
}

// For små bokser med ett avsnitt: uten <p> rundt, så boksen ser ut som før.
// Har teksten flere avsnitt, blir den vanlig Markdown.
export function mdKort(tekst: string | undefined): string {
  if (!tekst) return "";
  const t = fyllInn(tekst).trim();
  if (/\n\s*\n/.test(t)) return md(t);
  return marked.parseInline(t, { async: false, gfm: true }) as string;
}

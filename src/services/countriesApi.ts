import { Country } from "@/types/country";

const BASE_URL = "https://restcountries.com/v3.1";

// API limits to 10 fields per request
const LIST_FIELDS = [
  "name",
  "translations",
  "cca3",
  "capital",
  "region",
  "subregion",
  "population",
  "flags",
  "languages",
  "continents",
].join(",");

const DETAIL_FIELDS = [
  "name",
  "translations",
  "cca3",
  "capital",
  "region",
  "subregion",
  "population",
  "flags",
  "languages",
  "currencies",
].join(",");

export async function getAllCountries(): Promise<Country[]> {
  const url = `${BASE_URL}/all?fields=${LIST_FIELDS}`;
  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Falha ao buscar países (status: ${res.status})`);
  }

  return res.json();
}

export async function getCountryByCode(code: string): Promise<Country> {
  // For detail page, we make two requests to get all data we need
  // since the API limits to 10 fields per request
  const [detailRes, extraRes] = await Promise.all([
    fetch(`${BASE_URL}/alpha/${code}?fields=${DETAIL_FIELDS}`, {
      next: { revalidate: 3600 },
    }),
    fetch(
      `${BASE_URL}/alpha/${code}?fields=continents,maps,coatOfArms`,
      {
        next: { revalidate: 3600 },
      }
    ),
  ]);

  if (!detailRes.ok) {
    throw new Error(`Falha ao buscar país com código: ${code}`);
  }

  const detail = await detailRes.json();
  const extra = extraRes.ok ? await extraRes.json() : {};

  return { ...detail, ...extra };
}

export function getPortugueseName(country: Country): string {
  return country.translations?.por?.common || country.name.common;
}

export function getPortugueseOfficialName(country: Country): string {
  return country.translations?.por?.official || country.name.official;
}

export function getCapital(country: Country): string {
  return country.capital?.[0] || "N/A";
}

export function getLanguages(country: Country): string {
  if (!country.languages) return "N/A";
  return Object.values(country.languages).join(", ");
}

export function getCurrencies(country: Country): string {
  if (!country.currencies) return "N/A";
  return Object.values(country.currencies)
    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`)
    .join(", ");
}

export function getRegionLabel(region: string): string {
  const labels: Record<string, string> = {
    Africa: "África",
    Americas: "Américas",
    Asia: "Ásia",
    Europe: "Europa",
    Oceania: "Oceania",
    Antarctic: "Antártica",
  };
  return labels[region] || region;
}

export function getSubregionLabel(subregion?: string): string {
  if (!subregion) return "N/A";
  const labels: Record<string, string> = {
    "Northern Africa": "Norte da África",
    "Western Africa": "África Ocidental",
    "Middle Africa": "África Central",
    "Eastern Africa": "África Oriental",
    "Southern Africa": "África Austral",
    "Northern America": "América do Norte",
    "Central America": "América Central",
    Caribbean: "Caribe",
    "South America": "América do Sul",
    "Northern Europe": "Europa Setentrional",
    "Western Europe": "Europa Ocidental",
    "Eastern Europe": "Europa Oriental",
    "Southern Europe": "Europa Meridional",
    "Southeast Europe": "Sudeste Europeu",
    "Central Europe": "Europa Central",
    "Central Asia": "Ásia Central",
    "Western Asia": "Ásia Ocidental",
    "Eastern Asia": "Leste Asiático",
    "Southern Asia": "Sul da Ásia",
    "South-Eastern Asia": "Sudeste Asiático",
    "Australia and New Zealand": "Austrália e Nova Zelândia",
    Melanesia: "Melanésia",
    Micronesia: "Micronésia",
    Polynesia: "Polinésia",
    "Middle East": "Oriente Médio",
  };
  return labels[subregion] || subregion;
}

export function getAllLanguagesFromCountries(countries: Country[]): string[] {
  const languageSet = new Set<string>();
  countries.forEach((country) => {
    if (country.languages) {
      Object.values(country.languages).forEach((lang) =>
        languageSet.add(lang)
      );
    }
  });
  return Array.from(languageSet).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

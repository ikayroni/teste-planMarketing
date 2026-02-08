export interface Country {
  name: {
    common: string;
    official: string;
    nativeName?: Record<
      string,
      {
        official: string;
        common: string;
      }
    >;
  };
  translations: Record<
    string,
    {
      official: string;
      common: string;
    }
  >;
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  population: number;
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  languages?: Record<string, string>;
  currencies?: Record<
    string,
    {
      name: string;
      symbol?: string;
    }
  >;
  continents?: string[];
  maps?: {
    googleMaps: string;
    openStreetMaps: string;
  };
}

export interface CountryCardData {
  name: string;
  officialName: string;
  capital: string;
  region: string;
  flag: string;
  flagAlt: string;
  cca3: string;
}

export type ContinentFilter =
  | "Africa"
  | "North America"
  | "South America"
  | "Asia"
  | "Europe"
  | "Oceania";

export const CONTINENT_LABELS: Record<ContinentFilter, string> = {
  Africa: "África",
  "North America": "América do Norte",
  "South America": "América do Sul",
  Asia: "Ásia",
  Europe: "Europa",
  Oceania: "Oceania",
};

export const REGION_LABELS: Record<string, string> = {
  Africa: "África",
  Americas: "Américas",
  "North America": "América do Norte",
  "South America": "América do Sul",
  Asia: "Ásia",
  Europe: "Europa",
  Oceania: "Oceania",
  Antarctic: "Antártica",
};

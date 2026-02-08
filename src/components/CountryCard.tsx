"use client";

import Image from "next/image";
import Link from "next/link";
import { REGION_LABELS } from "@/types/country";

interface CountryCardProps {
  name: string;
  capital: string;
  flag: string;
  flagAlt: string;
  cca3: string;
  continent: string;
}

function getContinentIcon(continent: string): string {
  const icons: Record<string, string> = {
    Africa: "🌍",
    "North America": "🌎",
    "South America": "🌎",
    Asia: "🌏",
    Europe: "🌍",
    Oceania: "🌏",
  };
  return icons[continent] || "🌐";
}

function getContinentLabel(continent: string): string {
  const labels: Record<string, string> = {
    Africa: "África",
    "North America": "América do Norte",
    "South America": "América do Sul",
    Asia: "Ásia",
    Europe: "Europa",
    Oceania: "Oceania",
    Antarctic: "Antártica",
  };
  return labels[continent] || REGION_LABELS[continent] || continent;
}

export default function CountryCard({
  name,
  capital,
  flag,
  flagAlt,
  cca3,
  continent,
}: CountryCardProps) {
  const continentLabel = getContinentLabel(continent);
  const continentIcon = getContinentIcon(continent);

  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col 
                 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
    >
      {/* Header with continent */}
      <div className="bg-[#666666] text-white px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider">
          {continentLabel}
        </span>
        <span className="text-lg opacity-70" aria-hidden="true">
          {continentIcon}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-col items-center p-5 flex-1">
        {/* Flag */}
        <div className="relative w-16 h-12 mb-3">
          <Image
            src={flag}
            alt={flagAlt || `Bandeira de ${name}`}
            fill
            sizes="64px"
            className="object-contain drop-shadow-md"
          />
        </div>

        {/* Country name */}
        <h2 className="text-base font-bold text-gray-800 text-center mb-1 leading-tight">
          {name}
        </h2>

        {/* Capital */}
        <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 flex-shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          <span>{capital}</span>
        </div>
      </div>

      {/* Button */}
      <div className="px-5 pb-5">
        <Link
          href={`/pais/${cca3}`}
          className="block w-full text-center bg-orange-primary hover:bg-orange-dark 
                     text-white font-semibold py-2.5 rounded-lg text-sm
                     transition-colors duration-200 shadow-md hover:shadow-lg"
          aria-label={`Ver mais sobre ${name}`}
        >
          Ver mais
        </Link>
      </div>
    </div>
  );
}

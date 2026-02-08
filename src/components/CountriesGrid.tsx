"use client";

import { useState, useMemo, useCallback } from "react";
import { Country, ContinentFilter as ContinentFilterType } from "@/types/country";
import {
  getPortugueseName,
  getCapital,
  getAllLanguagesFromCountries,
} from "@/services/countriesApi";
import SearchBar from "./SearchBar";
import ContinentFilter from "./ContinentFilter";
import LanguageSelect from "./LanguageSelect";
import CountryCard from "./CountryCard";
import Pagination from "./Pagination";

interface CountriesGridProps {
  countries: Country[];
}

const ITEMS_PER_PAGE = 8;

export default function CountriesGrid({ countries }: CountriesGridProps) {
  const [search, setSearch] = useState("");
  const [selectedContinents, setSelectedContinents] = useState<
    ContinentFilterType[]
  >([]);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Memoize the available languages
  const allLanguages = useMemo(
    () => getAllLanguagesFromCountries(countries),
    [countries]
  );

  // Sort countries alphabetically by Portuguese name
  const sortedCountries = useMemo(() => {
    return [...countries].sort((a, b) => {
      const nameA = getPortugueseName(a);
      const nameB = getPortugueseName(b);
      return nameA.localeCompare(nameB, "pt-BR");
    });
  }, [countries]);

  // Filter countries
  const filteredCountries = useMemo(() => {
    let result = sortedCountries;

    // Filter by search text
    if (search.trim()) {
      const searchLower = search.toLowerCase().trim();
      result = result.filter((country) => {
        const ptName = getPortugueseName(country).toLowerCase();
        const enName = country.name.common.toLowerCase();
        const officialPt =
          country.translations?.por?.official?.toLowerCase() || "";
        return (
          ptName.includes(searchLower) ||
          enName.includes(searchLower) ||
          officialPt.includes(searchLower)
        );
      });
    }

    // Filter by continents
    if (selectedContinents.length > 0) {
      result = result.filter((country) => {
        const continents = country.continents || [];
        return continents.some((c) =>
          selectedContinents.includes(c as ContinentFilterType)
        );
      });
    }

    // Filter by language
    if (selectedLanguage && selectedLanguage !== "all") {
      result = result.filter(
        (country) =>
          country.languages &&
          Object.values(country.languages).includes(selectedLanguage)
      );
    }

    return result;
  }, [sortedCountries, search, selectedContinents, selectedLanguage]);

  // Pagination
  const totalPages = Math.ceil(filteredCountries.length / ITEMS_PER_PAGE);
  const paginatedCountries = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCountries.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCountries, currentPage]);

  // Reset to page 1 when filters change
  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);

  const handleContinentChange = useCallback(
    (selected: ContinentFilterType[]) => {
      setSelectedContinents(selected);
      setCurrentPage(1);
    },
    []
  );

  const handleLanguageChange = useCallback((value: string) => {
    setSelectedLanguage(value);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="w-full">
      {/* Filters section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
        {/* Search and language select */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-5">
          <SearchBar value={search} onChange={handleSearchChange} />
          <LanguageSelect
            languages={allLanguages}
            selected={selectedLanguage}
            onChange={handleLanguageChange}
          />
        </div>

        {/* Continent checkboxes */}
        <ContinentFilter
          selected={selectedContinents}
          onChange={handleContinentChange}
        />
      </div>

      {/* Results count */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-4">
        <p className="text-white/80 text-sm text-center">
          {filteredCountries.length}{" "}
          {filteredCountries.length === 1
            ? "país encontrado"
            : "países encontrados"}
        </p>
      </div>

      {/* Countries grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {paginatedCountries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedCountries.map((country) => (
              <CountryCard
                key={country.cca3}
                name={getPortugueseName(country)}
                capital={getCapital(country)}
                flag={country.flags.svg || country.flags.png}
                flagAlt={
                  country.flags.alt || `Bandeira de ${getPortugueseName(country)}`
                }
                cca3={country.cca3}
                continent={country.continents?.[0] || country.region}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Nenhum país encontrado
            </h3>
            <p className="text-white/70">
              Tente ajustar os filtros para encontrar o que procura.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-8">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}

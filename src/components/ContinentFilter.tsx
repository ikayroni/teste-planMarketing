"use client";

import { ContinentFilter as ContinentFilterType, CONTINENT_LABELS } from "@/types/country";

interface ContinentFilterProps {
  selected: ContinentFilterType[];
  onChange: (selected: ContinentFilterType[]) => void;
}

const CONTINENTS: ContinentFilterType[] = [
  "Africa",
  "North America",
  "South America",
  "Asia",
  "Europe",
  "Oceania",
];

export default function ContinentFilter({
  selected,
  onChange,
}: ContinentFilterProps) {
  const handleToggle = (continent: ContinentFilterType) => {
    if (selected.includes(continent)) {
      onChange(selected.filter((c) => c !== continent));
    } else {
      onChange([...selected, continent]);
    }
  };

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
      role="group"
      aria-label="Filtrar por continente"
    >
      {CONTINENTS.map((continent) => (
        <label
          key={continent}
          className="flex items-center gap-1.5 cursor-pointer text-white text-sm 
                     hover:text-yellow-100 transition-colors select-none"
        >
          <input
            type="checkbox"
            checked={selected.includes(continent)}
            onChange={() => handleToggle(continent)}
            className="w-4 h-4 rounded border-white text-orange-primary 
                       focus:ring-2 focus:ring-white focus:ring-offset-0
                       accent-orange-primary cursor-pointer"
          />
          <span className="font-medium">{CONTINENT_LABELS[continent]}</span>
        </label>
      ))}
    </div>
  );
}

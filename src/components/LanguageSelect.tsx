"use client";

interface LanguageSelectProps {
  languages: string[];
  selected: string;
  onChange: (value: string) => void;
}

export default function LanguageSelect({
  languages,
  selected,
  onChange,
}: LanguageSelectProps) {
  return (
    <div className="relative w-full max-w-xs">
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filtrar por idioma"
        className="w-full px-4 py-3 rounded-lg border-2 border-white bg-white/90 
                   text-gray-700 text-sm appearance-none cursor-pointer
                   focus:outline-none focus:ring-2 focus:ring-orange-primary focus:border-transparent
                   shadow-md transition-all duration-200"
      >
        <option value="">Selecione o idioma</option>
        <option value="all">Todos</option>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5 text-gray-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>
    </div>
  );
}

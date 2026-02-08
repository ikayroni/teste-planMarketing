"use client";

import { useCallback } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Informe o país que deseja conhecer..."
        aria-label="Buscar país por nome"
        className="w-full pl-4 pr-12 py-3 rounded-full border-2 border-white bg-white/90 
                   text-gray-700 placeholder-gray-400 text-sm
                   focus:outline-none focus:ring-2 focus:ring-orange-primary focus:border-transparent
                   shadow-md transition-all duration-200"
      />
      <button
        type="button"
        aria-label="Buscar"
        className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-primary hover:bg-orange-dark 
                   text-white rounded-full w-9 h-9 flex items-center justify-center 
                   transition-colors duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </button>
    </div>
  );
}

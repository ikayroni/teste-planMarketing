"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f7941d] via-[#f9a825] to-[#fbb040] px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Ops! Algo deu errado
        </h2>
        <p className="text-gray-600 mb-6">
          {error.message || "Não foi possível carregar as informações."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="bg-orange-primary hover:bg-orange-dark text-white font-semibold 
                       py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Tentar novamente
          </button>
          <Link
            href="/"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold 
                       py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

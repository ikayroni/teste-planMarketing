import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f7941d] via-[#f9a825] to-[#fbb040] px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
        <div className="text-6xl mb-4">🌎</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Página não encontrada
        </h2>
        <p className="text-gray-600 mb-6">
          O país ou página que você procura não foi encontrado.
        </p>
        <Link
          href="/"
          className="inline-block bg-orange-primary hover:bg-orange-dark text-white font-semibold 
                     py-3 px-6 rounded-lg transition-colors duration-200"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

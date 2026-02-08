import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  getCountryByCode,
  getPortugueseName,
  getPortugueseOfficialName,
  getCapital,
  getLanguages,
  getCurrencies,
  getRegionLabel,
  getSubregionLabel,
} from "@/services/countriesApi";

interface PageProps {
  params: Promise<{ code: string }>;
}

export default async function CountryDetailPage({ params }: PageProps) {
  const { code } = await params;
  const country = await getCountryByCode(code);

  const name = getPortugueseName(country);
  const officialName = getPortugueseOfficialName(country);
  const capital = getCapital(country);
  const languages = getLanguages(country);
  const currencies = getCurrencies(country);
  const region = getRegionLabel(country.region);
  const subregion = getSubregionLabel(country.subregion);
  const population = country.population.toLocaleString("pt-BR");

  const continentLabel = (() => {
    const labels: Record<string, string> = {
      Africa: "África",
      "North America": "América do Norte",
      "South America": "América do Sul",
      Asia: "Ásia",
      Europe: "Europa",
      Oceania: "Oceania",
      Antarctic: "Antártica",
    };
    const cont = country.continents?.[0];
    return cont ? labels[cont] || cont : region;
  })();

  const continentIcon = (() => {
    const icons: Record<string, string> = {
      Africa: "🌍",
      "North America": "🌎",
      "South America": "🌎",
      Asia: "🌏",
      Europe: "🌍",
      Oceania: "🌏",
    };
    const cont = country.continents?.[0];
    return cont ? icons[cont] || "🌐" : "🌐";
  })();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f7941d] via-[#f9a825] to-[#fbb040]">
      <Header />

      <main className="flex-1 flex items-center justify-center py-8 px-4 md:px-8">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Card header */}
          <div className="bg-[#666666] text-white px-6 py-3 flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-wider">
              {continentLabel}
            </span>
            <span className="text-xl opacity-70" aria-hidden="true">
              {continentIcon}
            </span>
          </div>

          {/* Card content */}
          <div className="p-6 md:p-10">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Flag section */}
              <div className="w-full md:w-1/3 flex flex-col items-center">
                <div className="relative w-full aspect-[4/3] border border-gray-200 rounded-lg overflow-hidden shadow-md">
                  <Image
                    src={country.flags.svg || country.flags.png}
                    alt={country.flags.alt || `Bandeira de ${name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <span className="text-sm text-gray-500 mt-2 italic">
                  Bandeira
                </span>
              </div>

              {/* Info section */}
              <div className="flex-1 w-full">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center md:text-left">
                  {name}
                </h1>

                <dl className="space-y-3">
                  <InfoRow label="Nome oficial" value={officialName} />
                  <InfoRow label="Capital" value={capital} />
                  <InfoRow label="População" value={population} />
                  <InfoRow label="Moeda" value={currencies} />
                  <InfoRow label="Idiomas" value={languages} />
                  <InfoRow label="Região" value={region} />
                  <InfoRow label="Sub-Região" value={subregion} />
                </dl>
              </div>
            </div>

            {/* Back button */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-orange-primary hover:bg-orange-dark 
                           text-white font-semibold py-3 px-8 rounded-lg text-sm
                           transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Voltar
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-1 border-b border-gray-100 last:border-0">
      <dt className="text-sm font-semibold text-gray-500 sm:w-32 sm:text-right flex-shrink-0">
        {label}:
      </dt>
      <dd className="text-base text-gray-800 font-medium">{value}</dd>
    </div>
  );
}

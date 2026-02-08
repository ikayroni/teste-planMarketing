import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountriesGrid from "@/components/CountriesGrid";
import { getAllCountries } from "@/services/countriesApi";

export const dynamic = "force-dynamic";

export default async function Home() {
  const countries = await getAllCountries();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#f7941d] via-[#f9a825] to-[#fbb040]">
      <Header />

      <main className="flex-1 py-6">
        <CountriesGrid countries={countries} />
      </main>

      <Footer />
    </div>
  );
}

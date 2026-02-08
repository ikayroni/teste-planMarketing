import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#1a1a1a] text-white py-6 px-4 md:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Image
          src="/logo-footer.svg"
          alt="Grupo Plan Marketing"
          width={150}
          height={50}
          className="h-10 w-auto"
        />
        <p className="text-sm text-gray-400 text-center md:text-right">
          Grupo Plan Marketing (C) Todos os direitos reservados - {currentYear}
        </p>
      </div>
    </footer>
  );
}

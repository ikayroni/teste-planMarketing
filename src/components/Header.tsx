"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full py-4 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/" aria-label="Ir para página inicial">
          <Image
            src="/logo.svg"
            alt="Plan Marketing Digital"
            width={120}
            height={50}
            priority
            className="h-10 md:h-12 w-auto"
          />
        </Link>
      </div>
    </header>
  );
}

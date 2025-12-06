import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-[var(--color-border)] bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-4">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center">
            <Image
              src="https://secretariaplus.com.br/wp-content/uploads/2025/07/logo-blk.svg"
              alt="SecretáriaPLUS"
              width={160}
              height={40}
              className="h-8 w-auto sm:h-10"
              priority
            />
          </Link>

          <div className="flex items-center gap-4 text-sm font-medium text-gray-600 sm:gap-5">
            <Link href="/" className="transition-colors hover:text-gray-900">
              Explorar
            </Link>
            <a
              href="https://secretariaplus.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="brand-outline-button whitespace-nowrap"
            >
              Conhecer o SecretáriaPLUS
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

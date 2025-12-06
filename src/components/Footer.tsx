export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-center text-sm text-gray-500">
          © {year} SecretáriaPLUS • Agenda inteligente, CRM e automação de WhatsApp para clínicas.
        </p>
      </div>
    </footer>
  );
}

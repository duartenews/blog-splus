import Link from "next/link";
import { getPosts } from "@/lib/supabase";
import PostCard from "@/components/PostCard";

// Revalidar a cada 60 segundos para pegar novos posts
export const revalidate = 60;

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className="bg-[var(--color-bg-page)]">
      {/* Hero Section - Full Width */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-white via-white to-[var(--color-accent-soft)]">
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-10 h-40 w-40 rounded-full bg-[var(--color-accent-soft)] opacity-60 blur-3xl sm:h-56 sm:w-56" />
          <div className="absolute -bottom-5 right-0 h-32 w-32 rounded-full bg-[var(--color-accent)] opacity-10 blur-3xl sm:h-48 sm:w-48" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-18 lg:py-20">
          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold shadow-sm backdrop-blur sm:text-sm">
            <span className="text-[var(--color-accent)]">🏆</span>
            <span className="text-[var(--color-text-primary)]">Eleita a melhor IA para clínicas de 2025</span>
          </div>

          {/* Headline */}
          <h1 className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-[2.75rem]">
            Transforme leads do WhatsApp em pacientes usando IA
          </h1>

          {/* Subheadline */}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            Converta pacientes em agendamentos 24/7 sem ninguém perceber que é inteligência
            artificial.
          </p>

          {/* Feature pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {["Não perca Leads", "Aumente a conversão", "Agende no automático", "CRM integrado com I.A.", "I.A. Humanizada", "Notificações Personalizadas"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--color-border)] bg-white/70 px-3 py-1 text-xs font-medium text-gray-700 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="#posts"
              className="brand-button-primary w-full justify-center sm:w-auto"
            >
              Explorar conteúdos
              <span aria-hidden>→</span>
            </Link>
            <a
              href="https://secretariaplus.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="brand-outline-button w-full justify-center sm:w-auto"
            >
              Conhecer o SecretáriaPLUS
            </a>
          </div>
        </div>
      </section>

      {/* Posts Section */}
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <section id="posts" className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Explorar</p>
            <h2 className="mt-1 text-2xl font-semibold text-gray-900">Últimas publicações</h2>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-white px-6 py-12 text-center">
              <p className="text-lg font-semibold text-gray-700 mb-2">Nada por aqui (ainda).</p>
              <p className="text-sm text-gray-500">
                Assim que o fluxo do SecretáriaPLUS gerar o primeiro texto, ele aparece neste painel sem você
                precisar fazer nada.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
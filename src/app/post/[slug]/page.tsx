import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/supabase";
import { formatDate, calculateReadingTime } from "@/lib/utils";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

// Revalidar a cada 60 segundos
export const revalidate = 60;

// Gerar rotas estáticas para os slugs existentes
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Metadata dinâmica
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return { title: 'Post não encontrado' };
  }

  return {
    title: `${post.title} | Blog S+`,
    description: post.excerpt || post.title,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-[var(--color-bg-page)]">
      {/* Back navigation */}
      <div className="mx-auto max-w-3xl px-5 pt-8 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
        >
          <span aria-hidden>←</span>
          Voltar
        </Link>
      </div>

      {/* Article header */}
      <header className="mx-auto max-w-3xl px-5 pb-8 pt-6 sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-500 shadow-sm">
          <span className="text-[var(--color-accent)]">✦</span>
          Conteúdo gerado por IA
        </div>

        <h1 className="mt-5 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
          <span>•</span>
          <span>{calculateReadingTime(post.content)}</span>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Cover image */}
      {post.cover_image_url && (
        <figure className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              width={1280}
              height={720}
              sizes="(max-width: 768px) 100vw, 896px"
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </figure>
      )}

      {/* Content area */}
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        {/* Excerpt/Lead */}
        {post.excerpt && (
          <p className="mb-8 border-l-4 border-[var(--color-accent)] pl-5 text-lg leading-relaxed text-gray-600">
            {post.excerpt}
          </p>
        )}

        {/* Main content */}
        <div
          className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-[var(--color-accent)] prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-600 prose-ol:text-gray-600 prose-li:marker:text-gray-400"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Source */}
        {post.source_url && (
          <div className="mt-10 rounded-xl bg-gray-50 p-5 text-sm text-gray-500">
            <p>
              <span className="font-medium text-gray-700">Fonte:</span>{" "}
              <a
                href={post.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] hover:underline"
              >
                {post.source_url}
              </a>
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 rounded-2xl border border-[var(--color-border)] bg-white p-6 text-center sm:p-8">
          <p className="text-sm font-medium uppercase tracking-widest text-gray-400">
            Gostou do conteúdo?
          </p>
          <p className="mt-2 text-xl font-semibold text-gray-900">
            Conheça a IA que gera pacientes reais para sua clínica
          </p>
          <a
            href="https://secretariaplus.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="brand-button-primary mt-5 inline-flex"
          >
            Conhecer o SecretáriaPLUS
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}

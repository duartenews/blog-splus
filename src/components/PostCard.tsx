import Link from "next/link";
import { Post } from "@/lib/supabase";
import { formatDate, calculateReadingTime } from "@/lib/utils";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="font-semibold uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">
          IA S+
        </span>
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-[var(--color-text-primary)]">
          <time dateTime={post.published_at} className="text-xs font-medium">
            {formatDate(post.published_at)}
          </time>
          <span className="hidden text-[var(--color-accent)] sm:inline">•</span>
          <span className="hidden text-xs font-medium text-gray-500 sm:inline">
            {calculateReadingTime(post.content)}
          </span>
        </div>
      </div>

      <Link href={`/post/${post.slug}`} className="block">
        <h2 className="mt-4 text-2xl font-semibold text-gray-900 transition-colors group-hover:text-[var(--color-accent)]">
          {post.title}
        </h2>
      </Link>

      {post.excerpt && (
        <p className="mt-3 text-base text-[var(--color-text-secondary)] line-clamp-3">
          {post.excerpt}
        </p>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-page)] px-3 py-1 text-xs font-medium text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <Link
        href={`/post/${post.slug}`}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-900"
      >
        Ler matéria completa
        <span aria-hidden className="transition group-hover:translate-x-1">
          →
        </span>
      </Link>
    </article>
  );
}

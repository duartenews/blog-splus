import { createClient } from '@supabase/supabase-js';

// Tipagem dos posts
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  tags: string[];
  source_url: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
}

// Validação das variáveis de ambiente
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variáveis NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY são obrigatórias'
  );
}

// Cliente Supabase para uso no frontend (apenas leitura)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Funções utilitárias para buscar posts

/**
 * Busca todos os posts publicados (ordenados por data)
 */
export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from('public_posts')
    .select('*')
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Erro ao buscar posts:', error);
    return [];
  }

  return data || [];
}

/**
 * Busca um post específico pelo slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await supabase
    .from('public_posts')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Erro ao buscar post:', error);
    return null;
  }

  return data;
}

/**
 * Busca todos os slugs (para geração estática)
 */
export async function getAllSlugs(): Promise<string[]> {
  const { data, error } = await supabase
    .from('public_posts')
    .select('slug');

  if (error) {
    console.error('Erro ao buscar slugs:', error);
    return [];
  }

  return data?.map((post) => post.slug) || [];
}

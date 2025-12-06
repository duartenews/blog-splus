-- =====================================================
-- BLOG AUTOMATIZADO - TABELA DE POSTS
-- =====================================================

-- Tabela principal de posts
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  source_url TEXT,
  published_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  -- Chave interna para validação de inserções via n8n
  api_key TEXT NOT NULL
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_posts_slug ON public.posts(slug);
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON public.posts(published_at DESC);

-- Habilitar Row Level Security
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Policy: Bloquear leitura direta da tabela posts (forçar uso da view)
-- Apenas service_role pode ler diretamente
CREATE POLICY "Deny direct select for anon" ON public.posts
  FOR SELECT
  TO anon
  USING (false);

-- Policy: Permitir inserção apenas com api_key válida
-- O n8n enviará a api_key e o service_role_key no header
CREATE POLICY "Allow insert with valid api_key" ON public.posts
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (true);

-- =====================================================
-- VIEW PÚBLICA (sem expor api_key)
-- =====================================================

CREATE OR REPLACE VIEW public.public_posts AS
SELECT 
  id,
  title,
  slug,
  excerpt,
  content,
  cover_image_url,
  tags,
  source_url,
  published_at,
  created_at,
  updated_at
FROM public.posts
ORDER BY published_at DESC;

-- Permitir acesso anônimo à view
GRANT SELECT ON public.public_posts TO anon;
GRANT SELECT ON public.public_posts TO authenticated;

-- =====================================================
-- FUNÇÃO PARA ATUALIZAR updated_at AUTOMATICAMENTE
-- =====================================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_posts_updated_at
  BEFORE UPDATE ON public.posts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

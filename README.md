# 📝 Blog Automatizado com IA + Supabase + n8n

Blog 100% automatizado que usa IA para gerar conteúdo e publica automaticamente no Supabase.

## 🚀 Visão Geral

Este projeto é um blog moderno construído com:

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL)
- **Automação**: n8n + OpenAI GPT-4o-mini
- **Deploy**: Vercel (recomendado)

### Funcionalidades

- ✅ Listagem de posts na página inicial
- ✅ Página individual de post com slug
- ✅ Geração automática de posts via IA
- ✅ Agendamento diário (08:00)
- ✅ Row Level Security (RLS) no Supabase
- ✅ View pública que não expõe dados sensíveis

---

## 📦 Estrutura do Projeto

```
blog-splus/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Página inicial (lista de posts)
│   │   ├── layout.tsx         # Layout principal
│   │   ├── globals.css        # Estilos globais
│   │   ├── health/
│   │   │   └── page.tsx       # Health check
│   │   └── post/
│   │       └── [slug]/
│   │           ├── page.tsx   # Página do post
│   │           ├── loading.tsx
│   │           └── not-found.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── PostCard.tsx
│   │   └── Loading.tsx
│   └── lib/
│       ├── supabase.ts        # Cliente Supabase
│       └── utils.ts           # Utilitários
├── supabase/
│   └── migrations/
│       └── 20251205215613_create_posts_table.sql
├── n8n_workflow_blog_auto.json  # Workflow para importar no n8n
├── .env.example               # Template de variáveis de ambiente
└── README.md
```

---

## ⚡ Início Rápido

### 1. Clonar e Instalar

```bash
git clone <seu-repo>
cd blog-splus
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Preencha os valores:

```bash
# SUPABASE - Obter em: Supabase Dashboard > Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...

# Gere com: openssl rand -hex 32
BLOG_INSERT_API_KEY=sua-chave-secreta-aqui
```

### 3. Configurar Supabase

#### Opção A: Via Supabase CLI (recomendado)

```bash
# Login no Supabase
supabase login

# Linkar projeto
supabase link --project-ref SEU_PROJECT_REF

# Aplicar migrations
supabase db push
```

#### Opção B: Via Dashboard

1. Acesse o [Supabase Dashboard](https://app.supabase.com)
2. Vá em **SQL Editor**
3. Cole e execute o conteúdo de `supabase/migrations/20251205215613_create_posts_table.sql`

### 4. Rodar Localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## 🔧 Configuração do n8n

O workflow do n8n gera posts automaticamente usando IA.

### Passo 1: Importar o Workflow

1. Acesse seu n8n
2. Vá em **Workflows** → **Import from File**
3. Selecione o arquivo `n8n_workflow_blog_auto.json`

### Passo 2: Configurar Credenciais OpenAI

1. No n8n, vá em **Credentials**
2. Adicione uma nova credencial **OpenAI API**
3. Cole sua `OPENAI_API_KEY`
4. No node "Gerar Post com IA", selecione a credencial criada

### Passo 3: Configurar Variáveis de Ambiente no n8n

No n8n, vá em **Settings** → **Variables** e adicione:

| Variável | Descrição |
|----------|-----------|
| `SUPABASE_URL` | URL do seu projeto Supabase (ex: `https://xxx.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Service Role Key (⚠️ NÃO use a anon key) |
| `BLOG_INSERT_API_KEY` | Mesma chave configurada no Supabase |

### Passo 4: Personalizar o Tema

No node "Definir Tema do Post", altere:

- **tema**: O assunto principal dos posts
- **nicho**: O público-alvo do blog

### Passo 5: Ajustar Horário (Opcional)

No node "Agendamento Diário", a expressão cron `0 8 * * *` significa:
- Todos os dias às 08:00 (horário de São Paulo)

Para alterar:
- `0 9 * * *` → 09:00
- `0 8 * * 1-5` → Apenas dias úteis às 08:00
- `0 */6 * * *` → A cada 6 horas

### Passo 6: Testar

1. Clique em **Execute Workflow** para testar manualmente
2. Verifique se o post aparece no frontend após recarregar a página
3. Se funcionar, **ative o workflow** para execução automática

---

## 🗄️ Estrutura do Banco de Dados

### Tabela `posts`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | ID único (auto-gerado) |
| `title` | TEXT | Título do post |
| `slug` | TEXT | URL amigável (único) |
| `excerpt` | TEXT | Resumo curto |
| `content` | TEXT | Conteúdo em Markdown |
| `cover_image_url` | TEXT | URL da imagem de capa |
| `tags` | TEXT[] | Array de tags |
| `source_url` | TEXT | URL de referência (opcional) |
| `published_at` | TIMESTAMPTZ | Data de publicação |
| `created_at` | TIMESTAMPTZ | Data de criação |
| `updated_at` | TIMESTAMPTZ | Última atualização |
| `api_key` | TEXT | Chave de validação (não exposta) |

### View `public_posts`

A view `public_posts` expõe todos os campos **exceto** `api_key`, garantindo segurança.

---

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte o repositório no [Vercel](https://vercel.com)
2. Configure as variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy!

### Railway / Render

O projeto é compatível com qualquer plataforma que suporte Node.js 18+.

---

## 🧪 Testando

### Verificar se o blog está funcionando

```bash
# Health check
curl http://localhost:3000/health

# Deve retornar: {"status":"ok","timestamp":"..."}
```

### Testar inserção manual

```bash
# Via Supabase Dashboard > SQL Editor
INSERT INTO posts (title, slug, excerpt, content, api_key)
VALUES (
  'Meu Primeiro Post',
  'meu-primeiro-post',
  'Este é um resumo curto',
  '# Título\n\nConteúdo do post...',
  'SUA_BLOG_INSERT_API_KEY'
);
```

---

## 🔒 Segurança

- A `api_key` nunca é exposta no frontend
- O frontend usa apenas a `anon key` do Supabase
- Inserções só são permitidas com a `api_key` correta
- A view `public_posts` filtra campos sensíveis

---

## 📝 Customização

### Alterar o modelo da IA

No node "Gerar Post com IA", altere `modelId` para:
- `gpt-4o` (mais inteligente, mais caro)
- `gpt-4o-mini` (padrão, bom custo-benefício)
- `gpt-3.5-turbo` (mais barato, menos qualidade)

### Alterar o prompt

Edite o conteúdo do node "Gerar Post com IA" para personalizar:
- Estilo de escrita
- Estrutura do post
- Tom de voz
- Tamanho do conteúdo

---

## 🆘 Troubleshooting

### Posts não aparecem no frontend

1. Verifique se a migration foi aplicada
2. Confirme que `NEXT_PUBLIC_SUPABASE_ANON_KEY` está correta
3. Teste a conexão: acesse `/health`

### Erro no n8n ao inserir

1. Verifique se `SUPABASE_SERVICE_ROLE_KEY` está configurada
2. Confirme que a URL do Supabase está correta
3. Verifique se `BLOG_INSERT_API_KEY` é a mesma no n8n e no banco

### Workflow não executa automaticamente

1. Verifique se o workflow está **ativo** (toggle verde)
2. Confirme que o timezone está correto (America/Sao_Paulo)
3. Verifique os logs de execução no n8n

---

## 📄 Licença

MIT

---

## 🔗 Links Úteis

- [Supabase Dashboard](https://app.supabase.com)
- [n8n Documentation](https://docs.n8n.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API](https://platform.openai.com)

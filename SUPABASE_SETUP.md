# Guia Passo a Passo: Configurar Supabase

## 📋 Pré-requisitos

- Conta GitHub, Google ou Email
- Projeto Node.js com npm instalado

## 🔧 Passo 1: Criar Projeto no Supabase

1. Acesse [https://supabase.com](https://supabase.com)
2. Clique em **"Sign up"** ou **"Log in"**
3. Escolha sua opção de login (GitHub, Google ou Email)
4. Após fazer login, clique em **"New Project"**
5. Preencha os dados:
   - **Organization**: Selecione uma existente ou crie nova
   - **Project name**: `movies-app` (ou outro nome)
   - **Database password**: Crie uma senha forte
   - **Region**: Selecione a região mais próxima (ex: `São Paulo`)
   - **Pricing Plan**: Escolha `Free` para começar
6. Clique em **"Create new project"** e aguarde (~2 minutos)

## 🗄️ Passo 2: Criar Tabela de Filmes

1. No dashboard do projeto, clique em **"SQL Editor"** na barra lateral esquerda
2. Clique em **"New Query"**
3. Cole o script SQL abaixo:

```sql
-- Create the movies table
create table if not exists movies (
  id bigint generated always as identity primary key,
  nome text not null,
  genero text not null,
  nota integer check (nota >= 0 and nota <= 10) default 5,
  assistido boolean default false,
  created_at timestamptz default now()
);

-- Create indexes for better query performance
create index if not exists idx_movies_created_at on movies(created_at desc);
create index if not exists idx_movies_assistido on movies(assistido);

-- Enable Row Level Security
alter table movies enable row level security;

-- Create policies for public access (no authentication required)
create policy "Allow read" on movies
  for select
  using (true);

create policy "Allow insert" on movies
  for insert
  with check (true);

create policy "Allow update" on movies
  for update
  using (true);

create policy "Allow delete" on movies
  for delete
  using (true);

-- Grant permissions to authenticated and anonymous users
grant all on table movies to anon;
grant all on table movies to authenticated;
grant usage on schema public to anon;
grant usage on schema public to authenticated;
```

4. Clique em **"Run"** (ou pressione `Ctrl+Enter`)
5. Aguarde a execução do script
6. Você deve ver a mensagem de sucesso na parte inferior

## 🔑 Passo 3: Obter Credenciais

1. No dashboard, clique em **"Settings"** na barra lateral esquerda
2. Clique em **"API"** no submenu
3. Na seção **"Project URL"**, copie a URL (vai aparecer como `https://seu-projeto.supabase.co`)
4. Na seção **"Project API keys"**, você verá:
   - **anon public**: Copie esta chave
   - **service_role**: Ignore por enquanto (apenas público)

## 📝 Passo 4: Configurar Arquivo .env

1. Na raiz do projeto (`movie-system/`), crie um arquivo chamado `.env`
2. Copie as credenciais do Supabase:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

Substitua:
- `https://seu-projeto.supabase.co` pela sua URL do Supabase
- `sua-chave-anonima-aqui` pela chave anon public

**Exemplo real:**
```env
VITE_SUPABASE_URL=https://abcdefg123456.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## ✅ Passo 5: Testar Conexão

1. No terminal, na raiz do projeto, execute:

```bash
npm install
npm run dev
```

2. Abra [http://localhost:5173](http://localhost:5173) no navegador
3. Clique em **"Adicionar Filme"**
4. Preencha os dados:
   - Nome: `Inception`
   - Gênero: `Ficção Científica`
   - Nota: `10`
   - Assistido: ✓ (marque)
5. Clique em **"Adicionar Filme"**
6. Se aparecer uma notificação de sucesso, a conexão funcionou! 🎉

## 🔍 Verificar Dados no Supabase

1. No dashboard do Supabase, clique em **"Table Editor"** na barra lateral
2. Clique em **"movies"** na lista
3. Você deve ver o filme adicionado lá!

## 🆘 Solução de Problemas

### Erro: "Supabase credentials are not set"
- Verifique se o arquivo `.env` existe na raiz do projeto
- Verifique se as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` estão preenchidas
- Reinicie o servidor (`npm run dev`)

### Erro: "RLS policy violation"
- Vá ao Supabase Dashboard
- Clique em "Authentication" > "Policies"
- Verifique se as 4 políticas (Allow read, insert, update, delete) estão ativas
- Execute o script SQL novamente se necessário

### Erro: "Table movies not found"
- Vá ao Supabase Dashboard
- Clique em "Table Editor"
- Verifique se a tabela "movies" aparece na lista
- Se não, execute novamente o script SQL no SQL Editor

### A aplicação carrega mas não salva dados
- Abra o DevTools (F12) > Console
- Procure por mensagens de erro
- Verifique se as credenciais do `.env` são as mesmas do Supabase

## 📚 Recursos Úteis

- [Documentação Supabase](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Políticas de Segurança no Supabase](https://supabase.com/docs/guides/auth/row-level-security)

## ✨ Pronto!

Seu projeto está configurado! Agora você pode:
- ✅ Adicionar filmes
- ✅ Editar filmes
- ✅ Deletar filmes
- ✅ Ver estatísticas

Divirta-se gerenciando sua coleção de filmes! 🎬

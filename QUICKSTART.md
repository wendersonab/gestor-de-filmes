# ⚡ QuickStart - Sistema de Cadastro de Filmes

## 🚀 Em 5 Minutos

### 1️⃣ Instalar (30 segundos)
```bash
npm install
```

### 2️⃣ Configurar Supabase (3 minutos)

#### a) Criar Projeto Supabase
- Acesse https://supabase.com
- Faça login/cadastro
- Crie novo projeto
- Aguarde carregamento

#### b) Executar SQL
No SQL Editor do Supabase, execute:

```sql
create table if not exists movies (
  id bigint generated always as identity primary key,
  nome text not null,
  genero text not null,
  nota integer check (nota >= 0 and nota <= 10) default 5,
  assistido boolean default false,
  created_at timestamptz default now()
);

create index if not exists idx_movies_created_at on movies(created_at desc);
create index if not exists idx_movies_assistido on movies(assistido);

alter table movies enable row level security;

create policy "Allow read" on movies for select using (true);
create policy "Allow insert" on movies for insert with check (true);
create policy "Allow update" on movies for update using (true);
create policy "Allow delete" on movies for delete using (true);

grant all on table movies to anon;
grant all on table movies to authenticated;
grant usage on schema public to anon;
grant usage on schema public to authenticated;
```

#### c) Copiar Credenciais
Settings → API → Copie:
- Project URL
- anon public key

#### d) Criar .env
Crie arquivo `.env` na raiz:
```env
VITE_SUPABASE_URL=sua-url-aqui
VITE_SUPABASE_ANON_KEY=sua-chave-aqui
```

### 3️⃣ Rodar (20 segundos)
```bash
npm run dev
```

### 4️⃣ Usar
- Abra http://localhost:5173
- Clique "+ Adicionar Filme"
- Preencha o formulário
- Clique "Adicionar Filme"
- Pronto! 🎬

---

## 🎯 Operações Básicas

### ➕ Adicionar Filme
```
1. Clique "+ Adicionar Filme"
2. Preencha:
   - Nome: ex. "Inception"
   - Gênero: ex. "Ficção Científica"
   - Nota: 1-10
   - Assistido: marque se já viu
3. Clique "Adicionar Filme"
```

### 📝 Editar Filme
```
1. Clique "Editar" no card do filme
2. Modifique os dados
3. Clique "Atualizar Filme"
```

### 🗑️ Deletar Filme
```
1. Clique "Deletar" no card
2. Confirme a exclusão
```

### 📊 Ver Estatísticas
```
Scroll até o final da página para ver:
- Total de filmes
- Filmes assistidos
- Nota média
```

---

## 🔧 Comandos Úteis

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Visualizar build
npm run preview
```

---

## 📁 Arquivos Importantes

```
.env                    ← CONFIGURE AQUI
SUPABASE_SETUP.md      ← Guia detalhado Supabase
README.md              ← Documentação completa
INSTRUÇÕES.md          ← Instruções passo a passo
```

---

## ⚠️ Troubleshooting Rápido

### ❌ "Supabase credentials are not set"
→ Verifique se `.env` existe e tem as credenciais

### ❌ "Table movies not found"
→ Execute o SQL novamente no Supabase

### ❌ "Erro ao salvar"
→ Verifique DevTools (F12) → Console para erro específico

---

## ✅ Verificação

```bash
# Teste build
npm run build

# Se aparecer ✓ built, está tudo OK!
```

---

## 📱 Compatibilidade

- ✅ Desktop
- ✅ Tablet
- ✅ Mobile
- ✅ Todos navegadores modernos

---

## 🎉 Pronto!

Seu sistema de filmes está funcionando! 

Próximas expansões possíveis:
- Busca por nome
- Filtro por gênero
- Upload de posters
- Compartilhar listas
- E muito mais...

Boa sorte! 🚀

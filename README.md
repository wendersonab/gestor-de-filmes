# Sistema de Cadastro de Filmes

Um CRUD completo de filmes construído com React, Vite, Supabase e shadcn/ui.

## 🎬 Funcionalidades

- ✅ **Create**: Adicionar novos filmes
- ✅ **Read**: Listar todos os filmes cadastrados
- ✅ **Update**: Editar informações de filmes
- ✅ **Delete**: Remover filmes da coleção
- ✅ **Loading States**: Estados de carregamento visuais
- ✅ **Toast Notifications**: Feedback visual com Sonner
- ✅ **Empty States**: Telas vazias bem formatadas
- ✅ **Error Handling**: Tratamento completo de erros
- ✅ **Responsive Design**: Interface responsiva e moderna
- ✅ **Dark Mode**: Suporte para modo escuro

## 📋 Estrutura de Dados

Cada filme possui:
- `id`: Identificador único (gerado automaticamente)
- `nome`: Título do filme
- `genero`: Gênero do filme (ex: Drama, Ação, Comédia)
- `nota`: Avaliação de 0 a 10
- `assistido`: Booleano indicando se já foi assistido
- `created_at`: Data de criação do registro

## 🚀 Como Rodar o Projeto

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Acesse a aba "SQL Editor" e execute o script SQL abaixo:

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

grant all on table movies to anon;
grant all on table movies to authenticated;
grant usage on schema public to anon;
grant usage on schema public to authenticated;
```

4. Copie suas credenciais do Supabase:
   - Acesse "Project Settings" > "API"
   - Copie `Project URL` e `anon public key`

5. Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 3. Executar em Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### 4. Build para Produção

```bash
npm run build
```

### 5. Visualizar Build em Produção

```bash
npm run preview
```

## 📁 Estrutura de Pastas

```
src/
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── switch.tsx
│   │   └── dialog.tsx
│   ├── MovieCard.tsx
│   └── MovieForm.tsx
├── lib/
│   └── supabase.ts
├── pages/
│   └── Home.tsx
├── services/
│   └── movies.ts
├── types/
│   └── movie.ts
├── utils/
│   └── cn.ts
├── App.tsx
├── index.css
└── main.tsx

supabase/
└── migrations/
    └── 001_create_movies_table.sql
```

## 🛠️ Stack Utilizado

- **Frontend**: React 19 + Vite 7
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Backend**: Supabase (PostgreSQL)
- **Language**: TypeScript
- **UI Components**: Radix UI
- **Notifications**: Sonner
- **Icons**: Lucide React

## 📱 Responsividade

A aplicação é totalmente responsiva:
- **Mobile**: 1 coluna de cards
- **Tablet**: 2 colunas de cards
- **Desktop**: 3-4 colunas de cards

## 🎨 UI/UX

- Cards elegantes com hover effects
- Diálogos modais suaves
- Feedback visual instantâneo com toasts
- Empty states bem formatados
- Loading states com spinners
- Estatísticas na página principal

## 🔒 Segurança

- Row Level Security (RLS) ativado no Supabase
- Políticas abertas para leitura, criação, atualização e deleção (público)
- Variáveis de ambiente para credenciais
- Validação de entrada no formulário

## 🐛 Tratamento de Erros

- Try-catch em todas as operações de banco de dados
- Toast notifications para feedback de erro
- Console logging para debugging
- Validação de campos obrigatórios

## 📝 Notas Importantes

- O projeto está configurado para usar credenciais públicas do Supabase (sem autenticação)
- As políticas RLS permitem acesso público a todas as operações
- Para adicionar autenticação futura, atualize as políticas RLS conforme necessário
- O arquivo `.env` nunca deve ser commitado (está em `.gitignore`)

## 🚀 Próximos Passos (Expansão Futura)

Possíveis melhorias:
- [ ] Implementar autenticação com email/senha
- [ ] Adicionar filtros e busca avançada
- [ ] Implementar paginação
- [ ] Adicionar upload de imagens (posters)
- [ ] Integração com APIs de filmes (OMDB, TMDb)
- [ ] Sistema de ratings com comentários
- [ ] Listas personalizadas
- [ ] Compartilhamento de listas
- [ ] Análise de estatísticas avançadas

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Desenvolvido com ❤️

Feito com React, Vite e Supabase.

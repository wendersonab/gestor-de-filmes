# 📁 Estrutura Completa do Projeto

## Árvore de Arquivos

```
movie-system/
│
├── 📂 src/
│   ├── 📂 components/
│   │   ├── 📂 ui/
│   │   │   ├── button.tsx           # Button component (variant, size)
│   │   │   ├── input.tsx            # Input component
│   │   │   ├── label.tsx            # Label component
│   │   │   ├── switch.tsx           # Switch toggle component
│   │   │   └── dialog.tsx           # Modal dialog component
│   │   │
│   │   ├── MovieCard.tsx            # Card do filme (exibição)
│   │   │   └── Props: movie, onEdit, onDelete
│   │   │
│   │   └── MovieForm.tsx            # Formulário criar/editar
│   │       └── Props: open, onOpenChange, movie, onSuccess
│   │
│   ├── 📂 lib/
│   │   └── supabase.ts              # Cliente Supabase
│   │       └── Exporta: supabase
│   │
│   ├── 📂 pages/
│   │   └── Home.tsx                 # Página principal
│   │       ├── useState: movies, loading, deleting, formOpen
│   │       ├── useEffect: loadMovies()
│   │       └── Handlers: add, edit, delete
│   │
│   ├── 📂 services/
│   │   └── movies.ts                # API service CRUD
│   │       ├── getAll()
│   │       ├── getById(id)
│   │       ├── create(movie)
│   │       ├── update(id, movie)
│   │       └── delete(id)
│   │
│   ├── 📂 types/
│   │   └── movie.ts                 # Tipos TypeScript
│   │       ├── Movie (interface)
│   │       └── MovieInput (type)
│   │
│   ├── 📂 utils/
│   │   └── cn.ts                    # Class merge utility
│   │
│   ├── App.tsx                      # Componente raiz
│   │   └── Renderiza: Home + Toaster
│   │
│   ├── main.tsx                     # Entry point React
│   │   └── Monta App em #root
│   │
│   └── index.css                    # Estilos Tailwind
│
├── 📂 supabase/
│   └── 📂 migrations/
│       └── 001_create_movies_table.sql
│           ├── CREATE TABLE movies
│           ├── CREATE INDEXes
│           ├── ALTER TABLE RLS
│           ├── CREATE POLICies (4)
│           └── GRANT permissions
│
├── .env                             # Variáveis ambiente
│   ├── VITE_SUPABASE_URL=...
│   └── VITE_SUPABASE_ANON_KEY=...
│
├── .env.example                     # Template .env
│
├── .gitignore                       # Git ignore
│
├── package.json                     # Dependências NPM
│   ├── dependencies:
│   │   ├── react 19.2.6
│   │   ├── react-dom 19.2.6
│   │   ├── @supabase/supabase-js
│   │   ├── sonner (toasts)
│   │   ├── react-router-dom
│   │   ├── @radix-ui/* (ui)
│   │   ├── lucide-react (icons)
│   │   ├── clsx
│   │   └── tailwind-merge
│   │
│   └── devDependencies:
│       ├── vite 7.3.2
│       ├── @vitejs/plugin-react
│       ├── @tailwindcss/vite
│       ├── tailwindcss 4.1.17
│       ├── typescript
│       └── vite-plugin-singlefile
│
├── vite.config.ts                  # Configuração Vite
│   ├── plugins: [react, tailwindcss, viteSingleFile]
│   └── alias: @ -> src/
│
├── tsconfig.json                   # Configuração TypeScript
│   ├── target: ES2020
│   └── moduleResolution: bundler
│
├── index.html                      # HTML principal
│   └── <div id="root"></div>
│
├── README.md                       # Documentação geral
├── SUPABASE_SETUP.md               # Guia passo a passo Supabase
├── INSTRUÇÕES.md                   # Instruções completas
└── ESTRUTURA_PROJETO.md            # Este arquivo
```

---

## 🔄 Fluxo de Dados

```
┌─────────────────────────────────────────────────────┐
│                     App.tsx                         │
│         (Renderiza Home + Toaster)                  │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│                   Home.tsx                          │
│  ┌──────────────────────────────────────────────┐   │
│  │ Estado:                                      │   │
│  │ - movies: Movie[]                            │   │
│  │ - loading: boolean                           │   │
│  │ - deleting: number | null                    │   │
│  │ - formOpen: boolean                          │   │
│  │ - selectedMovie: Movie | null                │   │
│  └──────────────────────────────────────────────┘   │
│                     │                                │
│  ┌──────────────────┼──────────────────┐            │
│  │                  │                  │            │
│  ▼                  ▼                  ▼            │
│ MovieCard       MovieCard         MovieForm       │
│ (lista)         (lista)           (modal)          │
│                                                    │
│  ┌──────────────┐        ┌──────────────┐        │
│  │ onEdit()     │        │ onSuccess()  │        │
│  │ onDelete()   │        └──────────────┘        │
│  └──────────────┘                                 │
└──────────────┬─────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│              services/movies.ts                     │
│  ┌────────────────────────────────────────────┐    │
│  │ getAll() -> Promise<Movie[]>               │    │
│  │ getById(id) -> Promise<Movie | null>       │    │
│  │ create(movie) -> Promise<Movie>            │    │
│  │ update(id, movie) -> Promise<Movie>        │    │
│  │ delete(id) -> Promise<void>                │    │
│  └────────────────────────────────────────────┘    │
└──────────────┬─────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│              lib/supabase.ts                        │
│      (Cliente Supabase PostgreSQL)                  │
└──────────────┬─────────────────────────────────────┘
               │
               ▼
        ┌──────────────┐
        │  Supabase    │
        │ PostgreSQL   │
        │              │
        │ movies table │
        └──────────────┘
```

---

## 📊 Componentes e Seus Responsáveis

| Componente | Responsabilidade | Pronto |
|-----------|------------------|--------|
| `App.tsx` | Render principal | ✅ |
| `Home.tsx` | Lógica CRUD | ✅ |
| `MovieForm.tsx` | Formulário | ✅ |
| `MovieCard.tsx` | Exibição filme | ✅ |
| `MovieService` | API calls | ✅ |
| `Button` | UI Button | ✅ |
| `Input` | UI Input | ✅ |
| `Label` | UI Label | ✅ |
| `Switch` | UI Toggle | ✅ |
| `Dialog` | UI Modal | ✅ |

---

## 🔌 Integração com Supabase

```
                  ┌─────────────────┐
                  │   App Browser   │
                  └────────┬────────┘
                           │
                           ▼ HTTP/HTTPS
        ┌──────────────────────────────────┐
        │      Supabase API Gateway        │
        │  (REST + Real-time WebSocket)    │
        └────────────┬─────────────────────┘
                     │
                     ▼
        ┌──────────────────────────────────┐
        │    PostgreSQL Database           │
        │                                  │
        │  CREATE TABLE movies (           │
        │    id BIGINT PRIMARY KEY         │
        │    nome TEXT NOT NULL            │
        │    genero TEXT NOT NULL          │
        │    nota INTEGER (0-10)           │
        │    assistido BOOLEAN             │
        │    created_at TIMESTAMPTZ        │
        │  )                               │
        │                                  │
        │  Policies (RLS):                 │
        │  - Allow read                    │
        │  - Allow insert                  │
        │  - Allow update                  │
        │  - Allow delete                  │
        └──────────────────────────────────┘
```

---

## 🎬 Ciclo de Vida de um Filme

### CREATE (Adicionar)
```
User clica "Adicionar Filme"
        ↓
MovieForm abre (modal)
        ↓
User preenche formulário
        ↓
User clica "Adicionar Filme"
        ↓
MovieForm valida dados
        ↓
moviesService.create(data)
        ↓
Supabase INSERT
        ↓
Toast sucesso
        ↓
Home recarrega (loadMovies)
        ↓
MovieCard aparece na tela
```

### READ (Listar)
```
Home monta (useEffect)
        ↓
moviesService.getAll()
        ↓
Supabase SELECT *
        ↓
Data retorna
        ↓
setMovies(data)
        ↓
Grid de MovieCards renderiza
```

### UPDATE (Editar)
```
User clica "Editar" em MovieCard
        ↓
setSelectedMovie(movie)
        ↓
MovieForm abre com dados
        ↓
User modifica dados
        ↓
User clica "Atualizar Filme"
        ↓
moviesService.update(id, data)
        ↓
Supabase UPDATE
        ↓
Toast sucesso
        ↓
Home recarrega
        ↓
MovieCard atualizado
```

### DELETE (Deletar)
```
User clica "Deletar" em MovieCard
        ↓
Confirma dialog
        ↓
moviesService.delete(id)
        ↓
Supabase DELETE
        ↓
Toast sucesso
        ↓
setMovies(prev => prev.filter(...))
        ↓
Card desaparece da tela
```

---

## 🎨 Estrutura de Estilo

```
src/index.css
    ↓
Importa: @import "tailwindcss"
    ↓
Tailwind v4 @tailwindcss/vite plugin
    ↓
Vite compila durante build
    ↓
Classes aplicadas nos componentes:
    ├── button: "bg-red-600 hover:bg-red-700"
    ├── input: "border border-gray-300 focus:ring-red-500"
    ├── card: "bg-white border border-gray-300 shadow-sm"
    ├── modal: "fixed inset-0 z-50 bg-black/80"
    ├── responsive: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    └── icons: Lucide React inline SVGs
```

---

## 📦 Dependências e Versões

```json
{
  "dependencies": {
    "react": "19.2.6",                    // UI Framework
    "react-dom": "19.2.6",                // DOM rendering
    "@supabase/supabase-js": "2.x",       // Backend
    "react-router-dom": "latest",         // Routing (prep)
    "sonner": "latest",                   // Toasts
    "@radix-ui/react-dialog": "latest",   // Modal
    "@radix-ui/react-switch": "latest",   // Toggle
    "@radix-ui/react-label": "latest",    // Label
    "@radix-ui/react-slot": "latest",     // Slot
    "lucide-react": "latest",             // Icons
    "clsx": "2.1.1",                      // Class utils
    "tailwind-merge": "3.4.0"             // Merge utility
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.17",        // Tailwind plugin
    "tailwindcss": "4.1.17",              // Styling
    "typescript": "5.9.3",                // Type safety
    "vite": "7.3.2",                      // Build tool
    "@vitejs/plugin-react": "5.1.1",      // React support
    "vite-plugin-singlefile": "2.3.0"     // Single HTML build
  }
}
```

---

## ✅ Verificação de Completude

Todos os arquivos criados:
- ✅ `src/components/ui/button.tsx`
- ✅ `src/components/ui/input.tsx`
- ✅ `src/components/ui/label.tsx`
- ✅ `src/components/ui/switch.tsx`
- ✅ `src/components/ui/dialog.tsx`
- ✅ `src/components/MovieCard.tsx`
- ✅ `src/components/MovieForm.tsx`
- ✅ `src/lib/supabase.ts`
- ✅ `src/pages/Home.tsx`
- ✅ `src/services/movies.ts`
- ✅ `src/types/movie.ts`
- ✅ `src/App.tsx`
- ✅ `supabase/migrations/001_create_movies_table.sql`
- ✅ `.env` (com instruções de preenchimento)
- ✅ `.env.example`
- ✅ `.gitignore`
- ✅ `README.md`
- ✅ `SUPABASE_SETUP.md`
- ✅ `INSTRUÇÕES.md`
- ✅ `ESTRUTURA_PROJETO.md`

**Total: 20 arquivos criados**

---

## 🚀 Próximo Passo

```bash
1. npm install
2. Configurar .env (Supabase)
3. npm run dev
4. Testar CRUD
5. npm run build
```

**Pronto para usar!** 🎉

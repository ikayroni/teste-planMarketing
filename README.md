# Catálogo de Países - Teste Técnico Front-End

Aplicação web desenvolvida com **Next.js** que consome a [REST Countries API](https://restcountries.com), permitindo explorar e visualizar informações sobre países de forma interativa e responsiva.

## Tecnologias

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **ESLint** + **Prettier**

## Funcionalidades

### Página Inicial
- Lista de países com nome (em português), bandeira, capital e região
- Busca textual por nome do país
- Filtro por continente (checkboxes)
- Filtro por idioma (select)
- Paginação
- Responsividade completa

### Página de Detalhes
- Nome oficial (em português)
- Capital
- População
- Moeda(s)
- Idiomas falados
- Bandeira
- Região / Sub-região

## Como Executar

### Pré-requisitos
- Node.js 18+
- npm

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

### Build de Produção

```bash
npm run build
npm start
```

### Lint e Formatação

```bash
npm run lint
npm run format
```

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página inicial (lista de países)
│   ├── loading.tsx         # Loading state
│   ├── error.tsx           # Error boundary
│   ├── not-found.tsx       # Página 404
│   ├── globals.css         # Estilos globais + Tailwind
│   └── pais/
│       └── [code]/
│           ├── page.tsx    # Página de detalhes do país
│           └── loading.tsx # Loading state
├── components/
│   ├── Header.tsx          # Cabeçalho
│   ├── Footer.tsx          # Rodapé
│   ├── SearchBar.tsx       # Campo de busca
│   ├── ContinentFilter.tsx # Checkboxes de continente
│   ├── LanguageSelect.tsx  # Select de idiomas
│   ├── CountryCard.tsx     # Card de país
│   ├── CountriesGrid.tsx   # Grid com filtros e paginação
│   └── Pagination.tsx      # Componente de paginação
├── services/
│   └── countriesApi.ts     # Serviço de integração com a API
└── types/
    └── country.ts          # Tipos TypeScript
```

## API Utilizada

- [REST Countries API v3.1](https://restcountries.com)
- Informações exibidas em português via campo `translations.por`

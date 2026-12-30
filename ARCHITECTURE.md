# Arquitetura do Portfolio

## Visão Geral

Este documento descreve as decisões arquiteturais, padrões e estrutura do portfolio do Dánrley Ximenes.

## Decisões Técnicas (ADRs)

### ADR-001: Astro como Framework Principal

**Status**: Aceito
**Data**: 2026-12-30

**Contexto**: Necessidade de um site estático performático, com boa DX, suporte nativo a MDX, otimização de imagens e deploy simples na Vercel.

**Decisão**: Usar Astro 5.x com:
- Output estático (`output: "static"`)
- Content Collections para projetos e about
- Islands para interatividade mínima (theme toggle, mobile menu, tabs)
- Integração nativa com Vercel

**Consequências**:
- ✅ Performance extrema (HTML estático, JS mínimo)
- ✅ Type safety com Content Collections + Zod
- ✅ Deploy simples na Vercel
- ✅ Ecossistema crescente
- ⚠️ Curva de aprendizado para quem vem de Next.js/React
- ⚠️ Menos componentes prontos que React

### ADR-002: Tailwind CSS 4 + Shadcn/ui

**Status**: Aceito
**Data**: 2026-12-30

**Contexto**: Necessidade de design system consistente, responsivo nativo, dark mode, e componentes acessíveis.

**Decisão**: Tailwind CSS 4 (novo engine) + Shadcn/ui (componentes copiados para o projeto).

**Consequências**:
- ✅ Utility-first, sem CSS customizado excessivo
- ✅ Design tokens via CSS variables
- ✅ Componentes acessíveis (Radix UI por baixo)
- ✅ Totalmente customizável
- ✅ Tree-shaking automático
- ⚠️ Classes verbose no HTML
- ⚠️ Curva de aprendizado para quem não conhece

### ADR-003: Conteúdo Local (MDX + JSON) vs CMS Headless

**Status**: Aceito
**Data**: 2026-12-30

**Contexto**: Portfolio pessoal com projetos versionados, sem necessidade de painel admin não-técnico.

**Decisão**: Arquivos locais (MDX para projetos/about, JSON/TS para skills/social) versionados no Git.

**Consequências**:
- ✅ Zero custo, zero dependência externa
- ✅ Versionamento nativo (Git history = content history)
- ✅ Type-safe com Zod + Content Collections
- ✅ Deploy atômico (código + conteúdo juntos)
- ✅ Funciona offline
- ⚠️ Requer conhecimento de Git/Markdown
- ⚠️ Sem preview visual de conteúdo

### ADR-004: Static Site Generation (SSG) vs SSR

**Status**: Aceito
**Data**: 2026-12-30

**Contexto**: Portfolio é conteúdo-majoritariamente-estático, não precisa de dados em tempo real.

**Decisão**: SSG puro (`output: "static"`), sem servidor.

**Consequências**:
- ✅ Performance máxima (CDN global, cache infinito)
- ✅ Segurança (sem servidor para atacar)
- ✅ Custo zero (Vercel free tier)
- ✅ Escalabilidade infinita
- ⚠️ Rebuild necessário para mudanças de conteúdo
- ⚠️ Não suporta dados dinâmicos por usuário

### ADR-005: Vercel como Plataforma de Deploy

**Status**: Aceito
**Data**: 2026-12-30

**Contexto**: Necessidade de CI/CD simples, preview deployments, analytics grátis, edge network.

**Decisão**: Vercel com GitHub Actions para validação prévia.

**Consequências**:
- ✅ Native Astro support (zero config)
- ✅ Preview deployments automáticos em PRs
- ✅ Analytics grátis (Vercel Analytics)
- ✅ Edge Functions se necessário no futuro
- ✅ Domínios customizados grátis
- ⚠️ Vendor lock-in (mitigado: Astro é portável)

## Padrões de Código

### Estrutura de Componentes

```
components/
├── ui/           # Primitivas (Button, Card, Badge, etc) - Shadcn/ui
├── layout/       # Layout global (Header, Footer, Layout)
├── sections/     # Seções da página (Hero, About, Skills, Projects, Contact)
└── project/      # Específicos de projeto (ProjectCard, ProjectDetail)
```

### Convenções de Nomenclatura

- **Arquivos**: PascalCase para componentes (`Button.astro`), kebab-case para páginas (`[slug].astro`)
- **Props**: Interface `Props` com JSDoc
- **CSS**: Tailwind utilities, `@apply` apenas em `global.css`
- **TypeScript**: Strict mode, tipos explícitos em APIs públicas

### Content Collections Schema

```typescript
// src/content/config.ts
const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string().min(1).max(100),
    description: z.string().min(10),
    shortDescription: z.string().max(160), // SEO
    image: z.string().startsWith("/projects/"),
    gallery: z.array(z.string().startsWith("/projects/")).optional(),
    tags: z.array(z.string()).min(1),
    category: z.enum(["web", "mobile", "fullstack", "opensource", "other"]),
    status: z.enum(["completed", "in-progress", "archived"]).default("completed"),
    featured: z.boolean().default(false),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    links: z.object({
      live: z.string().url().optional().or(z.literal("")),
      github: z.string().url().optional().or(z.literal("")),
      caseStudy: z.string().url().optional().or(z.literal("")),
    }),
    highlights: z.array(z.string()).optional(),
    role: z.string().optional(),
  }),
});
```

### Acessibilidade (a11y)

- Semantic HTML obrigatório
- Skip link no topo
- Focus visible em todos os elementos interativos
- ARIA labels em ícones e botões sem texto
- Contraste WCAG AA (verificado no Tailwind)
- `prefers-reduced-motion` respeitado
- Imagens com `alt` descritivo

### Performance

- Imagens otimizadas via `astro:assets` (Sharp)
- Fontes: `font-display: swap`, preload crítico
- CSS crítico inlineado (`inlineStylesheets: "auto"`)
- JS mínimo (apenas islands: theme toggle, mobile menu, tabs, filters)
- Compressão Brotli/Gzip na Vercel
- Cache headers otimizados

## Fluxo de Dados

```
GitHub Push → GitHub Actions → Vercel Deploy
                ↓
         1. npm ci
         2. npm run check  (TypeScript + Astro)
         3. npm run lint   (ESLint)
         4. npm run build  (Astro build)
         5. Deploy
```

## Segurança

- Content Security Policy via headers (Vercel)
- Sanitização de HTML em MDX (remark/rehype)
- Validação Zod em build time
- Dependências auditadas (`npm audit` no CI)
- Secrets apenas no Vercel/GitHub (não no código)

## Escalabilidade Futura

### Possíveis Evoluções

1. **Blog técnico**: Adicionar collection `posts` com paginação
2. **i18n**: Astro i18n routing para PT/EN
3. **Analytics customizado**: Vercel Analytics + eventos customizados
4. **Newsletter**: Integração Buttondown/ConvertKit
5. **Search**: Algolia DocSearch ou client-side (Fuse.js)
6. **PWA**: Service Worker + Manifest para instalação

### Migração de Stack

Astro é framework-agnostic para UI. Migração futura para React/Solid/Vue/Svelte seria:
- Manter Content Collections + Astro para roteamento/build
- Substituir componentes `.astro` por ilhas do framework desejado
- Zero mudança no conteúdo (MDX)

## Diagramas

### Arquitetura de Deploy

```mermaid
graph LR
    A[Git Push] --> B[GitHub Actions]
    B --> C{Main Branch?}
    C -->|Sim| D[Vercel Production]
    C -->|Não| E[Vercel Preview]
    D --> F[https://danrleyximenes.vercel.app]
    E --> G[https://portfolio-xxx.vercel.app]
```

### Estrutura de Páginas

```mermaid
graph TD
    A[index.astro] --> B[Layout.astro]
    B --> C[Header.astro]
    B --> D[Main]
    D --> E[Hero.astro]
    D --> F[About.astro]
    D --> G[Skills.astro]
    D --> H[Projects.astro]
    D --> I[Contact.astro]
    B --> J[Footer.astro]
    H --> K[ProjectCard.astro]
    K --> L[projects/[slug].astro]
```

## Métricas de Qualidade

| Check | Ferramenta | Frequência |
|-------|------------|------------|
| Type Safety | `astro check` + `tsc` | Every commit |
| Linting | ESLint + plugins | Every commit |
| Formatting | Prettier | Every commit |
| A11y | axe-core (manual) | Pre-deploy |
| Performance | Lighthouse CI | PRs |
| Bundle Size | `astro build` output | Every build |

## Referências

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Shadcn/ui](https://ui.shadcn.com)
- [Vercel Astro Deploy](https://vercel.com/docs/frameworks/astro)
- [Conventional Commits](https://www.conventionalcommits.org)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
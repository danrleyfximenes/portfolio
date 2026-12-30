# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-30

### Adicionado
- **Setup inicial do projeto** com Astro 5, Tailwind CSS 4, Shadcn/ui
- **Design System** completo com tokens de design (cores, tipografia, spacing, border-radius)
- **Dark/Light mode** persistido no localStorage + prefers-color-scheme
- **Layout base**: Header responsivo (com menu mobile), Footer, Layout wrapper
- **Seções da Home**:
  - Hero com avatar placeholder, CTAs, links sociais, stats
  - About com bio, stack badges, valores
  - Skills com abas por categoria (Frontend, Backend, Mobile, Tools, Soft Skills) e níveis
  - Projects com grid responsivo, filtros por categoria, cards com overlay
  - Contact com WhatsApp clicável, email, LinkedIn, GitHub, disponibilidade
- **Sistema de Projetos**:
  - Content Collections com validação Zod
  - Páginas de detalhe dinâmicas (`/projetos/[slug]/`)
  - Galeria de imagens, highlights, tech stack, links
  - Projeto EmbalaPDV Android como primeiro case
- **Componentes UI** (Shadcn/ui adaptados para Astro):
  - Button, Card, Badge, Separator, Avatar, Dialog, Tooltip
  - DropdownMenu, ScrollArea, Skeleton, HoverCard
  - Tabs, Accordion, Pagination
- **SEO & Performance**:
  - Meta tags, Open Graph, Twitter Cards
  - JSON-LD Structured Data (Person)
  - Sitemap, robots.txt, RSS feed
  - Otimização de imagens (Sharp), fonts, critical CSS
- **Acessibilidade (WCAG 2.1 AA)**:
  - Skip link, focus visible, semantic HTML
  - ARIA labels, reduced motion support
  - Contraste verificado
- **CI/CD**:
  - GitHub Actions workflow (check, lint, build, deploy)
  - Deploy automático na Vercel (prod + preview)
  - TypeScript strict, ESLint, Prettier, Husky
- **Documentação**:
  - README completo
  - ARCHITECTURE.md (ADRs, decisões técnicas)
  - CONTENT_GUIDE.md (como adicionar projetos)
  - DEPLOY.md (Vercel + GitHub Actions)

### Configuração
- TypeScript strict mode
- Path aliases (@/, @components/, @lib/, @data/, @content/)
- Tailwind config com design tokens customizados
- CSS variables para theming
- Lucide React icons via sprite SVG

## [Unreleased]

### Planejado
- [ ] Blog técnico (collection `posts` + paginação)
- [ ] i18n (PT/EN) com Astro i18n
- [ ] Newsletter signup (Buttondown/ConvertKit)
- [ ] Analytics custom events (Vercel Analytics)
- [ ] PWA (Service Worker + Manifest)
- [ ] Search client-side (Fuse.js)
- [ ] Testimonials section
- [ ] Timeline de experiência
- [ ] Open source contributions graph
- [ ] Speaking/Articles section

---

## Legenda

- **Adicionado** para novas funcionalidades
- **Alterado** para mudanças em funcionalidades existentes
- **Removido** para funcionalidades removidas
- **Corrigido** para correções de bugs
- **Segurança** para correções de vulnerabilidades

## Como Contribuir no Changelog

Ao fazer um PR, adicione uma entrada na seção `[Unreleased]` seguindo o formato:

```markdown
### Adicionado
- Descrição da feature (#PR)

### Corrigido
- Descrição do fix (#PR)
```

No release, o maintainer move as entradas para a nova versão.
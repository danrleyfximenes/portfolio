# Portfolio - Dánrley Ximenes

> Portfolio pessoal de desenvolvedor Full-Stack, construído com **Astro 5**, **Tailwind CSS 4** e **Shadcn/ui**. Deploy automático na **Vercel** com CI/CD via **GitHub Actions**.

## 🚀 Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| **Framework** | [Astro 5](https://astro.build) (SSG, Islands, Content Collections) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) + [Shadcn/ui](https://ui.shadcn.com) |
| **Conteúdo** | MDX + JSON (Astro Content Collections + Zod validation) |
| **Ícones** | [Lucide React](https://lucide.dev) |
| **Animações** | CSS nativo + Motion One |
| **Deploy** | [Vercel](https://vercel.com) (Native Astro support) |
| **CI/CD** | GitHub Actions |
| **Qualidade** | ESLint + Prettier + TypeScript strict + Husky |

## ✨ Features

- 🎨 **Design System** — Tokens de design, dark/light mode persistido, tipografia fluida
- 📱 **Totalmente Responsivo** — Mobile-first (375px → 1440px+)
- ♿ **Acessibilidade** — WCAG 2.1 AA, skip links, focus visible, reduced motion
- ⚡ **Performance** — Lighthouse 95+, otimização de imagens, critical CSS
- 🔍 **SEO Completo** — Meta tags, Open Graph, JSON-LD, sitemap, RSS
- 📦 **Content Collections** — Projetos e About em MDX com validação Zod
- 🔗 **Links Sociais** — WhatsApp (clicável), LinkedIn, GitHub, Email
- 🌙 **Dark/Light Mode** — Persistido no localStorage + prefers-color-scheme
- 📝 **Documentação Viva** — README, ARCHITECTURE, CONTENT_GUIDE, DEPLOY

## 📁 Estrutura do Projeto

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── projects/              # Imagens dos projetos
├── src/
│   ├── components/
│   │   ├── ui/                # Componentes Shadcn/ui (copiados)
│   │   ├── layout/            # Header, Footer, Layout
│   │   ├── sections/          # Hero, About, Skills, Projects, Contact
│   │   └── project/           # ProjectCard, ProjectDetail
│   ├── content/
│   │   ├── config.ts          # Content Collections config
│   │   ├── projects/          # .mdx files (um por projeto)
│   │   └── about.mdx          # Sobre mim
│   ├── data/
│   │   ├── skills.ts          # Skills categorizadas
│   │   ├── social.ts          # Links sociais
│   │   └── constants.ts       # Constantes do site
│   ├── lib/
│   │   ├── utils.ts           # Helpers (cn, formatDate, etc)
│   │   └── validations.ts     # Zod schemas
│   ├── styles/
│   │   └── global.css         # Tailwind + CSS variables
│   └── pages/
│       ├── index.astro        # Home
│       └── projects/
│           ├── index.astro    # Lista (redirect para home#projetos)
│           └── [slug].astro   # Detail page
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── .github/workflows/deploy.yml
├── .gitignore
└── README.md
```

## 🛠 Desenvolvimento Local

### Pré-requisitos

- Node.js 20+
- npm 10+

### Instalação

```bash
# Clone o repositório
git clone https://github.com/danrleyfximenes/portfolio.git
cd portfolio

# Instale dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:4321`

### Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção (com type check)
npm run preview      # Preview do build local
npm run check        # Type check (astro check + tsc)
npm run lint         # ESLint
npm run format       # Prettier (write)
npm run format:check # Prettier (check only)
```

## 📝 Adicionando Novos Projetos

1. Crie um arquivo `.mdx` em `src/content/projects/`:

```mdx
---
title: "Nome do Projeto"
description: "Descrição completa para a página do projeto..."
shortDescription: "Breve descrição para cards e SEO (máx 160 chars)"
image: "/projects/meu-projeto/cover.png"
gallery:
  - "/projects/meu-projeto/screen1.png"
  - "/projects/meu-projeto/screen2.png"
tags: ["React", "TypeScript", "Tailwind", "Vercel"]
category: "web"                    # web | mobile | fullstack | opensource | other
status: "completed"                # completed | in-progress | archived
featured: true                     # Destaque no topo
startDate: "2024-01-15"
endDate: "2024-03-20"
links:
  live: "https://meuprojeto.vercel.app"
  github: "https://github.com/usuario/meu-projeto"
  caseStudy: ""
highlights:
  - "Performance 100/100 no Lighthouse"
  - "Totalmente responsivo e acessível"
role: "Full-Stack Developer"
---

## Sobre o Projeto

Conteúdo rico em **Markdown/MDX**...

## Desafios

- Desafio 1
- Desafio 2

## Soluções

- Solução 1
- Solução 2
```

2. Adicione as imagens em `public/projects/seu-projeto/`
3. Commit e push — o deploy é automático!

### Validação de Schema

O frontmatter é validado automaticamente via **Zod** em build time. Campos obrigatórios:
- `title`, `description`, `shortDescription`, `image`, `tags`, `category`, `startDate`

## 🎨 Personalização

### Cores (Design Tokens)

Edite `src/styles/global.css` — variáveis CSS para light/dark mode:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... */
}

.dark {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... */
}
```

### Fontes

Configure em `tailwind.config.mjs`:

```js
fontFamily: {
  sans: ["var(--font-sans)", "system-ui", "sans-serif"],
  mono: ["var(--font-mono)", "monospace"],
  display: ["var(--font-display)", "system-ui", "sans-serif"],
}
```

Atualmente: **Geist/Inter** (sans), **Geist Mono** (mono), **Space Grotesk** (display).

### Skills

Edite `src/data/skills.ts` — array de objetos com `name`, `level`, `category`, `description`.

### Links Sociais

Edite `src/data/social.ts`:

```ts
export const socialLinks = {
  whatsapp: "https://wa.me/5585997308534",
  github: "https://github.com/danrleyfximenes",
  linkedin: "https://www.linkedin.com/in/danrleyximenes",
  email: "danrleyfximenes@gmail.com",
};
```

## 🚀 Deploy na Vercel

### Configuração Inicial

1. Conecte o repositório na [Vercel](https://vercel.com/new)
2. Framework Preset: **Astro** (detectado automaticamente)
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Adicione as variáveis de ambiente (se necessário)

### Secrets do GitHub Actions

Configure em **Settings → Secrets and variables → Actions**:

| Secret | Descrição |
|--------|-----------|
| `VERCEL_TOKEN` | Token de acesso da Vercel |
| `VERCEL_ORG_ID` | ID da organização Vercel |
| `VERCEL_PROJECT_ID` | ID do projeto Vercel |

Obtenha com: `vercel inspect <deployment-url> --token=<token>`

### Deploy Automático

- **Push para `main`** → Deploy em produção
- **Pull Request** → Deploy de preview (URL temporária)

## 📊 Performance Targets

| Métrica | Target |
|---------|--------|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | 100 |
| LCP (Core Web Vitals) | < 2.5s |
| CLS (Core Web Vitals) | < 0.1 |
| INP (Core Web Vitals) | < 200ms |
| Bundle JS (gzipped) | < 50KB |

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-feature`
3. Commit suas mudanças: `git commit -m 'feat: adiciona nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abra um Pull Request

### Convenção de Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: nova funcionalidade
fix: correção de bug
docs: documentação
style: formatação
refactor: refatoração
test: testes
chore: manutenção
```

## 📄 Licença

MIT License — sinta-se livre para usar como base para seu próprio portfolio!

## 📞 Contato

- **WhatsApp**: [+55 85 99730-8534](https://wa.me/5585997308534)
- **GitHub**: [@danrleyfximenes](https://github.com/danrleyfximenes)
- **LinkedIn**: [Dánrley Ximenes](https://www.linkedin.com/in/danrleyximenes)
- **Email**: danrleyfximenes@gmail.com

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!
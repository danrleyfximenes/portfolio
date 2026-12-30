# Guia de Conteúdo - Como Adicionar Projetos

Este guia explica como adicionar, editar e remover projetos do portfolio.

## Estrutura de Arquivos

```
src/content/projects/
├── embalapdv-android.mdx    # Exemplo: projeto EmbalaPDV
├── meu-projeto.mdx          # Novo projeto
└── outro-projeto.mdx        # ...
```

Cada arquivo `.mdx` representa **um projeto** e contém:
- **Frontmatter** (YAML): Metadados estruturados (validados por Zod)
- **Corpo**: Conteúdo rico em Markdown/MDX

## Criando um Novo Projeto

### 1. Prepare as Imagens

```
public/projects/meu-projeto/
├── cover.png          # Imagem principal (obrigatória, 16:9 recomendado)
├── screen1.png        # Capturas para galeria (opcional)
├── screen2.png
└── ...
```

**Recomendações**:
- Cover: 1200x675px (16:9), WebP/PNG, < 200KB
- Gallery: 800x450px, WebP/PNG, < 150KB cada
- Use nomes descritivos: `cover.png`, `dashboard.png`, `mobile-view.png`

### 2. Crie o Arquivo MDX

Copie o template abaixo para `src/content/projects/meu-projeto.mdx`:

```mdx
---
title: "Nome do Projeto"
description: "Descrição completa que aparece na página do projeto. Pode ter múltiplos parágrafos, listas, código, etc."
shortDescription: "Resumo de até 160 caracteres para cards e SEO meta description."
image: "/projects/meu-projeto/cover.png"
gallery:
  - "/projects/meu-projeto/screen1.png"
  - "/projects/meu-projeto/screen2.png"
tags: ["React", "TypeScript", "Tailwind", "Vercel"]
category: "web"                    # web | mobile | fullstack | opensource | other
status: "completed"                # completed | in-progress | archived
featured: false                    # true = destaque no topo da lista
startDate: "2024-01-15"
endDate: "2024-03-20"              # Omitir se em andamento
links:
  live: "https://meuprojeto.vercel.app"
  github: "https://github.com/usuario/meu-projeto"
  caseStudy: ""                    # Opcional: link para case study/article
highlights:
  - "Performance 100/100 no Lighthouse"
  - "Totalmente responsivo e acessível (WCAG AA)"
  - "Deploy automático com GitHub Actions"
role: "Full-Stack Developer"       # Seu papel no projeto
---

## Sobre o Projeto

Conteúdo em **Markdown/MDX** com suporte a:

- **Textos** com formatação rica
- **Listas** ordenadas e não ordenadas
- **Código** com syntax highlighting
- **Tabelas**
- **Blockquotes**
- **Componentes customizados** (se criados)

### Exemplo de Seção

```typescript
// Código TypeScript com highlight
function saudacao(nome: string): string {
  return `Olá, ${nome}!`;
}
```

## Desafios

- Desafio técnico 1
- Desafio técnico 2

## Soluções

- Solução implementada 1
- Solução implementada 2

## Resultados

- Métrica 1: valor
- Métrica 2: valor
```

### 3. Valide Localmente

```bash
npm run build
```

Se houver erros de validação (Zod), o build falhará com detalhes do campo inválido.

### 4. Commit e Push

```bash
git add src/content/projects/meu-projeto.mdx public/projects/meu-projeto/
git commit -m "feat: adiciona projeto Meu Projeto"
git push
```

O deploy na Vercel é automático!

## Campos do Frontmatter (Referência)

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `title` | string | ✅ | Título do projeto (máx 100 chars) |
| `description` | string | ✅ | Descrição completa (Markdown suportado no corpo) |
| `shortDescription` | string | ✅ | Resumo para SEO/cards (máx 160 chars) |
| `image` | string | ✅ | Caminho da cover: `/projects/meu-projeto/cover.png` |
| `gallery` | string[] | ❌ | Array de caminhos para screenshots |
| `tags` | string[] | ✅ | Tecnologias (ex: `["React", "TypeScript"]`) |
| `category` | enum | ✅ | `web`, `mobile`, `fullstack`, `opensource`, `other` |
| `status` | enum | ❌ | `completed` (padrão), `in-progress`, `archived` |
| `featured` | boolean | ❌ | `false` (padrão) - destaque visual |
| `startDate` | string | ✅ | Formato ISO: `YYYY-MM-DD` |
| `endDate` | string | ❌ | Formato ISO: `YYYY-MM-DD` |
| `links.live` | string | ❌ | URL do demo (deve ser URL válida ou vazio) |
| `links.github` | string | ❌ | URL do repo GitHub |
| `links.caseStudy` | string | ❌ | URL de article/case study |
| `highlights` | string[] | ❌ | Bullet points de conquistas |
| `role` | string | ❌ | Seu papel: "Full-Stack Developer", "Frontend Lead", etc |

## Categorias de Projeto

| Valor | Label | Quando Usar |
|-------|-------|-------------|
| `web` | Web | Sites, webapps, SPAs, SSR |
| `mobile` | Mobile | Apps nativos (iOS/Android), React Native, Capacitor |
| `fullstack` | Full-Stack | Projetos com frontend + backend + banco |
| `opensource` | Open Source | Libs, tools, contribuições públicas |
| `other` | Outros | Scripts, CLI, docs, estudos |

## Status de Projeto

| Valor | Label | Badge Cor |
|-------|-------|-----------|
| `completed` | Concluído | Verde |
| `in-progress` | Em Andamento | Amarelo (com pulse) |
| `archived` | Arquivado | Cinza |

## Dicas e Boas Práticas

### Imagens
- ✅ Use WebP para melhor compressão
- ✅ Mantenha proporção 16:9 para cover
- ✅ Otimize com `sharp` (Astro faz automaticamente no build)
- ❌ Não commit imagens > 500KB
- ❌ Não use espaços ou acentos nos nomes de arquivo

### Descrições
- ✅ `shortDescription` ≤ 160 chars (ideal para SEO meta)
- ✅ `description` no corpo do MDX, não no frontmatter
- ✅ Use headings (`##`, `###`) para estruturar
- ✅ Inclua métricas reais (Lighthouse, bundle size, tempo de resposta)

### Tags
- ✅ Use nomes oficiais: "TypeScript", "React", "Node.js", "PostgreSQL"
- ✅ 5-10 tags por projeto
- ✅ Seja consistente (sempre "Tailwind CSS", não "Tailwind" e "tailwindcss")

### Highlights
- ✅ 3-5 bullets por projeto
- ✅ Foque em resultados mensuráveis
- ✅ Ex: "Lighthouse 100/100", "Bundle 45KB gzipped", "Zero vulnerabilities"

## Editando Projetos Existentes

1. Edite o arquivo `.mdx` correspondente
2. Substitua/adiciona imagens em `public/projects/<slug>/`
3. Rode `npm run build` para validar
4. Commit e push

## Removendo Projetos

```bash
git rm src/content/projects/projeto-antigo.mdx
git rm -r public/projects/projeto-antigo/
git commit -m "chore: remove projeto antigo"
git push
```

## Troubleshooting

### Erro: "Image not found"
- Verifique se o caminho em `image`/`gallery` corresponde ao arquivo em `public/projects/`
- Lembre-se: caminhos começam com `/projects/`

### Erro: "Zod validation failed"
- Leia a mensagem de erro - ela indica qual campo falhou
- Comuns: `shortDescription` > 160 chars, `startDate` formato errado, `tags` vazio

### Erro: "Build failed - TypeScript"
- Verifique imports em componentes `.astro`
- Confira se types do `astro:content` estão atualizados (`npm run check`)

### Imagens não aparecem no dev
- Reinicie o dev server: `Ctrl+C` → `npm run dev`
- Astro Assets otimiza em build; em dev usa arquivos originais
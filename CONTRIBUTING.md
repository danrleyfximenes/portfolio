# Guia de Contribuição

Obrigado por considerar contribuir para este portfolio! 🎉

## Como Contribuir

### Reportando Bugs

1. Verifique se já não existe uma [issue](https://github.com/danrleyfximenes/portfolio/issues) aberta
2. Crie uma nova issue com:
   - Título descritivo
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots (se aplicável)
   - Ambiente (OS, browser, versão)

### Sugerindo Features

1. Abra uma issue com label `enhancement`
2. Descreva a feature e o problema que resolve
3. Discuta a implementação antes de codificar

### Pull Requests

1. **Fork** o repositório
2. Crie uma branch: `git checkout -b feature/nome-da-feature`
3. Faça suas alterações
4. Rode os checks locais:
   ```bash
   npm run check   # TypeScript + Astro
   npm run lint    # ESLint
   npm run build   # Build completo
   ```
5. Commit seguindo [Conventional Commits](#conventional-commits)
6. Push: `git push origin feature/nome-da-feature`
7. Abra um **Pull Request** com:
   - Título claro
   - Descrição do que foi feito
   - Screenshots (se UI)
   - Referência à issue (ex: `Closes #123`)

## Padrões de Código

### TypeScript

- **Strict mode** habilitado
- Tipos explícitos em APIs públicas
- Evite `any` — use `unknown` ou tipos genéricos
- Interfaces para props de componentes

### Astro Components

```astro
---
// 1. Imports
import { cn } from "@/lib/utils";

// 2. Interface Props (com JSDoc)
/** Props do componente X */
interface Props {
  /** Título exibido */
  title: string;
  /** Variante visual */
  variant?: "default" | "outline";
}

// 3. Destructuring com defaults
const { title, variant = "default" } = Astro.props;
---

<!-- 4. Template com class:list para condicionais -->
<div class:list={["base-classes", variant === "outline" && "outline-classes"]}>
  {title}
</div>

<!-- 5. Scripts client-side mínimos (islands) -->
<script>
  // Apenas para interatividade necessária
</script>
```

### CSS / Tailwind

- Use **utilities** do Tailwind preferencialmente
- `@apply` apenas em `src/styles/global.css`
- Design tokens via CSS variables (`--primary`, `--radius`, etc)
- Mobile-first: `sm:`, `md:`, `lg:`, `xl:`
- Dark mode: `dark:` prefix

### Commits - Conventional Commits

```
<type>(<scope>): <descrição curta>

[corpo opcional]

[rodapé opcional]
```

| Type | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (sem mudança de lógica) |
| `refactor` | Refatoração |
| `test` | Testes |
| `chore` | Manutenção (deps, config, etc) |
| `perf` | Performance |

**Exemplos:**
```
feat(hero): adiciona animação de entrada no título
fix(projects): corrige filtro de categoria mobile
docs(readme): atualiza instruções de deploy
refactor(ui): extrai Button para componente separado
chore(deps): atualiza Astro para 5.1
```

### Branch Naming

```
feature/nome-da-feature     # Nova feature
fix/nome-do-bug            # Bug fix
docs/o-que-atualiza        # Documentação
refactor/o-que-refatora    # Refatoração
chore/o-que-faz            # Manutenção
```

## Checks Obrigatórios

Todo PR deve passar:

1. **Type Check**: `npm run check` (Astro + TypeScript)
2. **Lint**: `npm run lint` (ESLint)
3. **Build**: `npm run build` (Produção)
4. **Formatação**: `npm run format:check` (Prettier)

O GitHub Actions roda isso automaticamente.

## Estrutura de Pastas (Recap)

```
src/
├── components/
│   ├── ui/           # Primitivas (Button, Card, etc)
│   ├── layout/       # Header, Footer, Layout
│   ├── sections/     # Hero, About, Skills, Projects, Contact
│   └── project/      # ProjectCard, ProjectDetail
├── content/
│   ├── config.ts     # Collections config
│   ├── projects/     # .mdx files
│   └── about.mdx
├── data/             # skills.ts, social.ts, constants.ts
├── lib/              # utils.ts, validations.ts
├── styles/           # global.css
└── pages/            # index.astro, projects/[slug].astro
```

## Adicionando Componentes UI

1. Copie de [shadcn/ui](https://ui.shadcn.com/docs/components/) ou crie do zero
2. Coloque em `src/components/ui/`
3. Use `cn()` do `lib/utils` para classes condicionais
4. Exporte do arquivo (Astro: `export function ComponentName()`)
5. Documente props com JSDoc

## Adicionando Páginas

1. Crie arquivo em `src/pages/`
2. Use `Layout.astro` como wrapper
3. Importe seções de `components/sections/`
4. Para rotas dinâmicas: `projects/[slug].astro` com `getStaticPaths()`

## Testes Manuais

Antes de PR, teste:

- [ ] `npm run dev` — navegue por todas as páginas
- [ ] Mobile (Chrome DevTools device toolbar: 375px, 768px)
- [ ] Dark/Light mode toggle
- [ ] Navegação por teclado (Tab, Enter, Escape)
- [ ] Links externos (WhatsApp, GitHub, LinkedIn, Email)
- [ ] Formulários (se houver)
- [ ] Build: `npm run build` → `npm run preview`

## Acessibilidade Checklist

- [ ] Semantic HTML (header, main, section, article, nav, footer)
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Alt text em todas as imagens
- [ ] Focus visible em elementos interativos
- [ ] Skip link funcional
- [ ] ARIA labels onde necessário
- [ ] Contraste ≥ 4.5:1 (textos), ≥ 3:1 (UI)
- [ ] Reduced motion respeitado

## Dúvidas?

- Abra uma [Discussion](https://github.com/danrleyfximenes/portfolio/discussions)
- Ou email: danrleyfximenes@gmail.com

---

**Obrigado por contribuir!** ❤️
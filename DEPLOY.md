# Guia de Deploy - Vercel + GitHub Actions

## Visão Geral

Este projeto usa **Vercel** para hospedagem com **GitHub Actions** para CI/CD automatizado.

- **Branch `main`** → Deploy em produção
- **Pull Requests** → Deploy de preview (URL temporária)
- **Validações** → Type check, lint, build em todo push

---

## Configuração Inicial (Uma Vez)

### 1. Vercel CLI (Opcional, para configurar secrets)

```bash
npm i -g vercel
vercel login
```

### 2. Criar Projeto na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Import o repositório GitHub: `danrleyfximenes/portfolio`
3. Framework Preset: **Astro** (detectado automaticamente)
4. Configurações:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm ci`
5. Clique em **Deploy**

### 3. Obter IDs para GitHub Actions

Após o primeiro deploy, obtenha os IDs:

```bash
# Via Vercel CLI
vercel inspect <deployment-url> --token=<seu-token>

# Ou nas configurações do projeto na Vercel:
# Settings → General → Project ID
# Settings → General → Organization ID
```

### 4. Configurar Secrets no GitHub

Vá em: **Repository → Settings → Secrets and variables → Actions → New repository secret**

| Secret | Valor | Onde Encontrar |
|--------|-------|----------------|
| `VERCEL_TOKEN` | Token de acesso | Vercel → Settings → Tokens → Create |
| `VERCEL_ORG_ID` | ID da org | `vercel inspect` ou Settings → General |
| `VERCEL_PROJECT_ID` | ID do projeto | `vercel inspect` ou Settings → General |

#### Criar VERCEL_TOKEN:
1. Acesse [vercel.com/account/tokens](https://vercel.com/account/tokens)
2. "Create Token"
3. Nome: `github-actions-portfolio`
4. Escopo: Selecione sua organização
5. Expiração: No expiration (ou 1 ano)
6. Copie o token **uma única vez**

---

## Fluxo de Deploy

### Deploy em Produção (Automático)

```bash
# Qualquer push para main dispara:
git add .
git commit -m "feat: nova feature"
git push origin main
```

**O que acontece:**
1. GitHub Actions roda o workflow `.github/workflows/deploy.yml`
2. `npm ci` → instala dependências
3. `npm run check` → TypeScript + Astro validation
4. `npm run lint` → ESLint
5. `npm run build` → Build de produção
6. `vercel-action` → Deploy na Vercel (flag `--prod`)

### Deploy de Preview (Pull Requests)

```bash
# Crie uma branch e PR:
git checkout -b feature/nova-secao
git add .
git commit -m "feat: adiciona nova seção"
git push origin feature/nova-secao
# Abra PR no GitHub
```

**O que acontece:**
1. Mesmas validações (check, lint, build)
2. Deploy na Vercel **sem** `--prod`
3. URL de preview gerada (ex: `portfolio-xxx.vercel.app`)
4. Comentário automático no PR com a URL
5. Merge na main → novo deploy de produção

---

## Variáveis de Ambiente

### Vercel Dashboard

Vá em **Project → Settings → Environment Variables**:

| Nome | Valor | Ambiente |
|------|-------|----------|
| `SITE_URL` | `https://danrleyximenes.vercel.app` | Production, Preview |
| `PUBLIC_SITE_URL` | `https://danrleyximenes.vercel.app` | Production, Preview |

> `PUBLIC_` prefixo torna a variável disponível no cliente (Astro).

### GitHub Actions (Secrets)

Já configurados acima: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

---

## Domínio Customizado

### Na Vercel

1. **Project → Settings → Domains**
2. "Add Domain"
3. Digite: `danrleyximenes.dev` (ou seu domínio)
4. Configure DNS conforme instruções:

| Tipo | Nome | Valor |
|------|------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

5. Aguarde propagação (até 24h, geralmente minutos)
6. SSL automático (Let's Encrypt)

### Atualizar Configurações

Após domínio ativo, atualize:

**`astro.config.mjs`**:
```js
export default defineConfig({
  site: "https://danrleyximenes.dev",  // ← seu domínio
  // ...
});
```

**`src/data/constants.ts`**:
```ts
export const siteConfig = {
  url: "https://danrleyximenes.dev",
  // ...
};
```

**Variáveis de ambiente na Vercel**:
- `SITE_URL` → `https://danrleyximenes.dev`

---

## Troubleshooting

### Build Falha no GitHub Actions

**Erro: `npm run check` falhou**
```bash
# Localmente:
npm run check
# Corrija erros de TypeScript/Astro
```

**Erro: `npm run lint` falhou**
```bash
# Localmente:
npm run lint
npm run format  # Auto-fix formatação
```

**Erro: `npm run build` falhou**
- Verifique logs do Astro
- Comum: imagens não encontradas, imports quebrados, MDX inválido

### Deploy na Vercel Falha

**Erro: "Build command failed"**
- Verifique se `package.json` tem `"build": "astro check && astro build"`
- Confira se `astro.config.mjs` está correto
- Verifique logs completos na aba "Deployments" da Vercel

**Erro: "Function RUNTIME_USER_CODE_FAILURE"**
- Geralmente erro em runtime (SSR)
- Este projeto é SSG (`output: "static"`), não deve ocorrer

### Preview Deployment Não Atualiza

1. Verifique se o workflow rodou (aba Actions)
2. Force rebuild: "Re-run jobs" na Vercel
3. Limpe cache: Vercel → Project → Settings → "Clear Build Cache"

### Domínio Não Funciona

1. Verifique DNS: `dig danrleyximenes.dev +short`
2. Deve retornar IP da Vercel (76.76.21.21) ou CNAME
3. Aguarde TTL (geralmente 300s = 5min)
4. Force HTTPS: Vercel → Domains → "Enforce HTTPS"

---

## Monitoramento

### Vercel Analytics (Grátis)

1. Project → Analytics → Enable
2. Métricas: Views, Visitors, Core Web Vitals
3. Zero config, privacy-friendly

### Logs de Build

- GitHub Actions: Aba "Actions" no repositório
- Vercel: Project → Deployments → clique no deploy → "View Build Logs"

### Performance

- Lighthouse CI pode ser adicionado ao workflow
- Core Web Vitals no Vercel Analytics
- `npm run build` mostra bundle sizes

---

## Rollback

### Vercel Dashboard

1. Project → Deployments
2. Encontre deploy anterior funcionando
3. Clique nos 3 pontos → "Promote to Production"

### Git Revert

```bash
git revert <commit-hash>
git push origin main
# Novo deploy automático com código revertido
```

---

## Checklist de Deploy

Antes de merge na main:

- [ ] `npm run check` passa localmente
- [ ] `npm run lint` passa localmente
- [ ] `npm run build` passa localmente
- [ ] `npm run preview` visualiza corretamente
- [ ] Imagens otimizadas (< 200KB cover, < 150KB gallery)
- [ ] Meta tags atualizadas (title, description, OG)
- [ ] Links testados (WhatsApp, GitHub, LinkedIn, Email)
- [ ] Responsivo testado (Chrome DevTools device toolbar)
- [ ] Acessibilidade: tab navigation, screen reader (NVDA/VoiceOver)

---

## Recursos Úteis

- [Vercel Docs - Astro](https://vercel.com/docs/frameworks/astro)
- [GitHub Actions - Vercel Action](https://github.com/amondnet/vercel-action)
- [Astro Deploy Docs](https://docs.astro.build/en/guides/deploy/)
- [Vercel CLI](https://vercel.com/docs/cli)
# Axis Web

SPA React do Axis, plataforma de gestão de redes neutras FTTH. Uma aplicação atende aos três portais, com layouts separados e componentes compartilhados.

## Ambiente e stack

Ambiente validado no bootstrap: Node.js 24.24.0 e npm 11.21.3. Usar o Node.js 24 LTS e o lockfile versionado. Versões efetivamente instaladas na AX-FOUND-002:

| Tecnologia | Versão |
|---|---|
| React / React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| Vite | 8.4.4 |
| Tailwind CSS / plugin Vite | 4.3.5 |
| shadcn | 4.24.1 (Radix Nova) |
| Radix UI | 1.9.0 |
| TanStack Router | 1.171.0 |
| TanStack Router Plugin | 1.170.1 |
| TanStack Query | 5.108.8 |
| Lucide React | 1.94.0 |
| Geist Variable | 5.3.1 |
| ESLint | 10.17.0 |

O `package.json` define os intervalos e versões diretas; `package-lock.json` registra a resolução exata. Não atualizar dependências incidentalmente em tarefas de negócio.

## Executar localmente

A partir da raiz do repositório:

```powershell
cd src/frontend
npm ci
npm run dev
```

Use a URL exibida pelo Vite (normalmente `http://localhost:5173`). Não é necessário conectar a API para navegar na fundação atual.

| Rota | Finalidade |
|---|---|
| `/` | Seletor provisório de portais para desenvolvimento |
| `/admin` | Administração da plataforma |
| `/provider` | Portal do provedor neutro (detentora) |
| `/partner` | Portal do parceiro |

O seletor não autentica usuários nem concede permissões. As rotas não constituem isolamento empresarial ou barreira de segurança.

## Verificações

```powershell
npm run lint
npm run typecheck
npm run build
npm run test
npx playwright install chromium
npm run test:e2e
npm run preview
```

`lint` verifica o código com ESLint; `typecheck` executa `tsc -b`; `build` verifica tipos e gera o bundle em `dist/`; `test` executa Vitest/jsdom; `test:e2e` usa Playwright Chromium para smoke tests das rotas e navegação. `preview` permite inspecionar o bundle localmente, não é servidor de produção. Os comandos detalhados estão em [Testes automatizados](../../docs/development/TESTING.md).

## Organização

```text
src/
  assets/brand/        Recursos da marca
  components/ui/       Componentes shadcn/ui e variantes
  layouts/             PortalShell e layouts específicos
  lib/                 Utilitários e QueryClient
  pages/               Componentes de página por portal
  routes/              Configuração de rotas baseada em arquivos
  App.tsx              Seletor temporário
  index.css            Tokens e estilos globais
  main.tsx             Provedores React, Query e Router
  router.ts            Instância e tipagem do roteador
  routeTree.gen.ts     Árvore de rotas gerada
```

- `@/` resolve para `src/` tanto no TypeScript quanto no Vite.
- `route.tsx` define o layout de um segmento; `index.tsx` define sua página inicial. O `Outlet` renderiza a rota filha. Manter arquivos de rota enxutos e componentes de página separados.
- `routeTree.gen.ts` é gerado pelo plugin TanStack no Vite: não editar manualmente. Versionar e regenerar após alterações de rotas, antes de validar tipos em checkout novo. Apenas o arquivo gerado é excluído do lint, além de `dist`.
- O `QueryClient` compartilhado usa as configurações padrão; não existem consultas reais à API nesta etapa.
- Componentes shadcn/ui são código do projeto. Preservar Fast Refresh; variantes reutilizáveis podem ficar em arquivos `.ts` separados, como `button-variants.ts`.

## Design System e limites

Tema dark, acento verde nos portais Admin/Provedor e amarelo no Parceiro. Usar tokens semânticos em vez de cores fixas nos componentes. Ver [Design System](../../docs/design-system/DESIGN_SYSTEM.md).

A fundação não implementa login, sessão, autorização, API, mapas, funcionalidades de negócio, financeiro, IXC ou Litex. O seletor e as páginas iniciais são estruturas provisórias. Consultar [AGENTS.md](../../AGENTS.md), [arquitetura](../../docs/architecture/ARCHITECTURE.md) e [fluxo de desenvolvimento](../../docs/development/DEVELOPMENT_WORKFLOW.md) antes de alterações.

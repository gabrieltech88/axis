# AX-FOUND-005 — Estruturar testes automatizados

## Rodada 1 — 18/12/2026

- Issue: #8
- Branch/worktree: `feature/M1-technical-foundation` / `..\axis-worktrees\M1-technical-foundation`
- Referência base (commit): `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc` (`origin/dev`)
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: alterações das issues #6 e #7 preservadas na worktree única da M1; nenhuma mudança externa à tarefa identificada.

## Objetivo e escopo

Configurar testes unitários, de integração, de arquitetura e smoke tests para persistência e frontend, documentar sua execução e manter toda a infraestrutura de teste isolada de dados/serviços reais.

## Implementado

- Adicionado projeto xUnit à solução com testes para provider PostgreSQL, mapeamento espacial, dependência entre persistência e processos host, e migration PostGIS.
- Teste de integração usa Testcontainers e a imagem `postgis/postgis:17-3.5`, com banco e credenciais fictícios descartáveis.
- Configurados Vitest/jsdom e Playwright/Chromium, scripts npm, inclusão de arquivos de teste no typecheck e lint, e documentação dos comandos.
- Testes de UI cobrem os três portais, contexto acessível e navegação do seletor. O primeiro E2E encontrou que `/` renderizava a página do Provedor, apesar de a documentação descrever o seletor; a rota foi corrigida para renderizar `App`, e o E2E passou.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `Axis.slnx` | modificado | Inclui o projeto de testes da persistência na solução | Permitir execução e descoberta dos testes pelo runner da solução. |
| `docs/development/PROGRESS.md` | modificado | Registra AX-FOUND-005 concluída para revisão e AX-FOUND-006 como próxima | Manter o acompanhamento da milestone sem antecipar aprovação humana. |
| `docs/development/TESTING.md` | criado | Documenta requisitos, limites e comandos dos testes .NET e frontend | Tornar reproduzíveis os checks locais e de CI. |
| `docs/development/reports/AX-FOUND-005.md` | criado | Registra escopo, arquivos, evidências, critérios e pendências | Cumprir o protocolo de encerramento da issue. |
| `src/frontend/README.md` | modificado | Documenta Vitest, instalação do Chromium e Playwright | Orientar a validação do frontend. |
| `src/frontend/eslint.config.js` | modificado | Aplica globals de Node aos arquivos de configuração e E2E | Lint correto dos arquivos executados em Node. |
| `src/frontend/package-lock.json` | modificado | Registra Vitest, Testing Library, jsdom e Playwright | Fixar a resolução de dependências de teste. |
| `src/frontend/package.json` | modificado | Adiciona dependências de teste e scripts `test`/`test:e2e` | Disponibilizar os runners pelo package manager. |
| `src/frontend/playwright.config.ts` | criado | Configura Chromium e servidor Vite local para E2E | Executar smoke tests de navegador sem backend real. |
| `src/frontend/src/portal-routes.test.tsx` | criado | Valida contexto, navegação acessível e título dos três portais | Cobrir as rotas frontend no nível de componente. |
| `src/frontend/src/routes/index.tsx` | modificado | Renderiza o seletor `App` em `/` no lugar da página do Provedor | Corrigir divergência funcional comprovada pelo E2E e pela documentação existente. |
| `src/frontend/src/test/setup.ts` | criado | Instala matchers jest-dom e substitui `scrollTo` do jsdom | Preparar o ambiente DOM e evitar avisos de API não implementada. |
| `src/frontend/tests/e2e/portals.spec.ts` | criado | Verifica acesso direto aos três portais e navegação do seletor | Cobrir smoke tests reais com Chromium. |
| `src/frontend/tsconfig.node.json` | modificado | Inclui configuração Playwright, Vitest e specs E2E no typecheck | Detectar erros de tipo também nos testes e configs. |
| `src/frontend/vitest.config.ts` | criado | Configura jsdom, arquivos de teste e setup | Executar testes React com Vitest. |
| `src/frontend/src/routeTree.gen.ts` | status reportado como modificado | Arquivo gerado apresenta status `M`, mas o blob normalizado é idêntico ao de `HEAD` e `git diff` não mostra conteúdo | Não houve alteração intencional; registrar a anomalia de status/line endings para revisão. |
| `tests/Axis.Persistence.Tests/Axis.Persistence.Tests.csproj` | criado | Define xUnit, Testcontainers e referência à persistência | Isolar dependências e configuração dos testes .NET. |
| `tests/Axis.Persistence.Tests/AxisPersistenceConfigurationTests.cs` | criado | Testa provider, mapeamento `Point` e ausência de dependência da persistência nos hosts | Validar configuração espacial e limite de camada existente. |
| `tests/Axis.Persistence.Tests/PostgisFixture.cs` | criado | Gerencia container PostGIS descartável para a coleção | Compartilhar infraestrutura sem paralelizar o teste de migração. |
| `tests/Axis.Persistence.Tests/PostgisMigrationTests.cs` | criado | Aplica migration e verifica extensão e histórico EF | Validar PostGIS e migrations contra infraestrutura real descartável. |

## Decisões técnicas e impactos

- Mantido xUnit v2 com VSTest, compatível com o SDK 10.0.400 pinado pelo repositório.
- Testcontainers usa somente `postgis/postgis:17-3.5`; base, usuário e senha são locais e fictícios. Não há conexão com produção.
- O teste arquitetural verifica que o assembly de persistência não depende de API, Worker ou Agent. Como ainda não existem projetos de módulos de domínio, regras específicas entre módulos deverão ser acrescentadas quando esses módulos forem criados.
- A rota raiz agora usa o seletor já existente em `App.tsx`, consistente com `README` e documentação do frontend; não adiciona autenticação ou autorização.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `npm install --save-dev vitest@5.1.2 @testing-library/react@16.3.3 @testing-library/jest-dom@8.0.0 jsdom@31.3.0 @playwright/test@1.66.1` | passou | Instalou 549 pacotes; auditoria reportou 0 vulnerabilidades. |
| `dotnet test tests/Axis.Persistence.Tests/Axis.Persistence.Tests.csproj` | passou | 3 aprovados, 0 falhas; integração Testcontainers/PostGIS executada. |
| `dotnet test Axis.slnx` | passou | 3 aprovados, 0 falhas na solução. |
| `npm run test` | passou | 1 arquivo de teste, 3 aprovados, 0 falhas. |
| Primeira execução de `npm run test:e2e` | falhou parcialmente | 3 aprovados e 1 falha: `/` renderizava a página de Provedor, sem o seletor documentado. Corrigida a rota raiz. |
| `npx playwright install chromium` | passou | Chromium e headless shell instalados localmente. |
| `npm run test:e2e` após correção | passou | 4 smoke tests aprovados; Admin, Provedor, Parceiro e navegação do seletor. |
| `npm run lint` | passou | ESLint concluiu sem erros. |
| `npm run typecheck` | passou | `tsc -b` concluiu sem erros. |
| `npm run build` | passou | Vite produziu bundle de produção após compilação TypeScript. |
| `git diff --check` | passou | Sem erros de whitespace; Git emitiu apenas aviso de line ending em arquivo gerado. |
| `npm ci` | não executado | A instalação de dependências e os testes foram concluídos; instalação limpa será validada no workflow de CI da AX-FOUND-006. |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Configurar xUnit e Testcontainers; prever verificação dos limites | atendido para as camadas existentes | Solução executa testes xUnit; container PostGIS valida migration; teste garante que persistência não referencia hosts. Projetos de módulos ainda não existem e terão regras próprias posteriormente. |
| Configurar Vitest e Playwright para smoke tests frontend | atendido | Vitest 3/3 e Playwright 4/4 aprovados. |
| Executar testes mínimos reais e documentar comandos, sem testes vazios | atendido | Testes de provider/mapping, isolamento de camada, migration e interface executados; comandos em `docs/development/TESTING.md`. |
| Manter testes sem credenciais/infraestrutura de produção | atendido | Testcontainer com valores fictícios e SPA servida localmente; nenhuma integração de produção configurada. |

## Riscos, pendências e próxima etapa

- Limites entre módulos de domínio não podem ser testados antes da criação desses projetos; ampliar as verificações quando eles existirem.
- `git status` indica `src/frontend/src/routeTree.gen.ts` como modificado, embora seu blob normalizado seja idêntico ao de `HEAD` e não haja diff textual. Git também emitiu aviso de line ending; não houve alteração manual no arquivo.
- Compose `axis-m1-validation` permanece ativo para as verificações integradas seguintes e deve ser removido ao encerrar a milestone.
- AX-FOUND-006 (#9) é a próxima tarefa autorizada. Nenhum commit, push, PR ou merge foi realizado; revisão humana permanece pendente.

## Revisão humana

Não realizada.

## Rodada 2 — conferência técnica — 18/12/2026

- Branch/worktree conferidas: `feature/M1-technical-foundation`, fora de `main`/`dev`; `HEAD`, `origin/dev` e merge-base coincidem em `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc`.
- Critérios, diff rastreado, arquivos novos, instruções e resultados foram revisados. Nenhum achado adicional de gravidade alta ou média.
- `npm run lint`, `npm run typecheck` e `git diff --check` repetidos após a normalização final do arquivo de rota: passaram.
- A revisão técnica não substitui aprovação humana. Permanecem a pendência de testes específicos de módulos ainda inexistentes e a anomalia sem diff textual em `src/frontend/src/routeTree.gen.ts`.

## Rodada 3 — validação integrada — 18/12/2026

- `npm ci` passou no Windows e na imagem Linux. Lint, typecheck e build passaram. O estado final do Git não indica alteração em `src/frontend/src/routeTree.gen.ts`.
- .NET 3/3 com PostGIS, Vitest 3/3, Playwright 4/4 no Vite e 4/4 no Nginx. A opção de URL externa foi ajustada para usar o bundle real sem iniciar Vite nesse modo.
- A verificação arquitetural cobre as dependências da persistência sobre os hosts. As regras dos módulos funcionais serão aplicáveis quando esses módulos existirem. Evidências em [AX-FOUND-007](AX-FOUND-007.md). Revisão humana da entrega pendente.

## Revisão técnica final da M1

O Testcontainers constrói a mesma imagem PostGIS do Compose com `deploy/postgis/Dockerfile`. A base PostgreSQL é fixada por digest e os pacotes PostGIS por versão. O Playwright passa a iniciar seu Vite em uma porta livre ou usa somente a URL externa informada. A execução padrão falha se a porta estiver ocupada, evitando resultados de outro checkout. Ver [AX-FOUND-007](AX-FOUND-007.md).

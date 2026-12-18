# AX-FOUND-007 — Validação integrada da fundação técnica

## Rodada 1 — 18/12/2026

- Issue [#10](https://github.com/gabrieltech88/axis/issues/10)
- Branch `feature/M1-technical-foundation` na worktree `axis-worktrees/M1-technical-foundation`
- Base `origin/dev` em `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc`
- Estado local pronto para revisão humana.
- Preservadas as mudanças anteriores de AX-FOUND-003 a AX-FOUND-006.

## Objetivo e escopo

Repetir as validações das issues #6 a #9 na worktree existente e comprovar o funcionamento conjunto da fundação. A auditoria conferiu as implementações, os critérios das issues, o isolamento da stack local e a rastreabilidade de um PR único para `dev`.

## Implementado

Os testes Playwright existentes aceitam uma URL de ambiente explícita para testar o bundle pelo Nginx. O caminho padrão continua testando o Vite. Foram atualizadas as instruções de instalação, operação e teste. O histórico de AX-FOUND-002 e a decisão de persistência foram reconciliados em PROGRESS. Os achados de Compose incompleto na CI, gate de um único ID e cache Python estão registrados em [AX-FOUND-006](AX-FOUND-006.md).

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `src/frontend/playwright.config.ts` | modificado sobre arquivo preexistente na worktree | Usa a URL externa sem iniciar Vite quando solicitada | Executar a suite contra o bundle servido pelo Compose. |
| `README.md` | modificado | Registra os pré-requisitos locais | Dar um ponto de partida reproduzível. |
| `docs/development/DOCKER.md` | modificado sobre arquivo preexistente | Adiciona espera do Compose, rotas e limpeza da variável de conexão | Operar a stack com saúde verificada e migração explícita. |
| `docs/development/TESTING.md` | modificado sobre arquivo preexistente | Registra pré-requisitos e teste contra o proxy | Repetir os testes integrados a partir de um checkout. |
| `docs/development/PROGRESS.md` | modificado | Atualiza AX-FOUND-002, AX-FOUND-006 e AX-FOUND-007 e registra a decisão de persistência | Refletir o estado atual com histórico preservado. |
| `docs/development/reports/AX-FOUND-003.md` | atualizado | Acrescenta a reprodução da migration | Preservar a evidência anterior e registrar a validação atual. |
| `docs/development/reports/AX-FOUND-004.md` | atualizado | Acrescenta a validação Compose em instância separada | Registrar saúde, imagens, proxy e recuperação. |
| `docs/development/reports/AX-FOUND-005.md` | atualizado | Acrescenta a instalação limpa e os testes repetidos | Confirmar as contagens a partir de evidência nova. |
| `docs/development/reports/AX-FOUND-007.md` | criado | Registra o aceite local e o rascunho do PR | Rastrear a issue #10 e preparar a revisão consolidada. |

Os arquivos preexistentes da M1 estão inventariados por tarefa nos relatórios [003](AX-FOUND-003.md), [004](AX-FOUND-004.md), [005](AX-FOUND-005.md) e [006](AX-FOUND-006.md).

## Decisões técnicas e impactos

A stack de revisão `axis-m1-review` usou portas locais 18080 e 55433 e um volume próprio. A instância que já estava em execução foi preservada. A arquitetura consultada define API e Worker separados, um contexto compartilhado e migrations explícitas. O Worker desta fundação foi conferido como processo em execução, e o Agent foi compilado para a topologia privada. A SPA contém as três áreas e usa dados fictícios.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência |
|---|---|---|
| `dotnet restore Axis.slnx` e `dotnet build Axis.slnx -c Release --no-restore` | passou | Incluiu API, Worker, Agent, persistência e testes; zero erros e avisos. |
| `dotnet test Axis.slnx -c Release --no-build --no-restore` | passou | 3 aprovados, 0 ignorados. Inclui provider espacial, dependências entre camadas e migration em Testcontainers. |
| `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` | passou | Instalação limpa Windows com 549 pacotes; análise e bundle aprovados. A imagem Linux também usou `npm ci`. |
| `npm run test` | passou | Vitest 3/3. |
| `npx playwright install chromium` e `npm run test:e2e` | passou | 4/4 no Vite. Houve aviso de precedência entre NO_COLOR e FORCE_COLOR. |
| `CI=1`, `PLAYWRIGHT_BASE_URL=http://127.0.0.1:18080`, `npm run test:e2e` | passou | 4/4 contra o bundle e as rotas do Nginx. |
| `docker compose config --quiet`, `build`, `up --no-build --wait --wait-timeout 120`, `ps` | passou | Três imagens Axis; banco, API, web e proxy saudáveis; Worker em execução com mensagem de inicialização. HTTP e PostgreSQL publicados no loopback. |
| `nginx -t` no proxy e no web; HTTP `/`, `/admin`, `/provider`, `/partner` e `/health` | passou | Configurações válidas, fallback SPA e health verificados. A primeira checagem local interpretou a saída multilinha do PowerShell como lista. A comparação corrigida passou nas quatro rotas. |
| `dotnet tool restore`, `dotnet ef database update` duas vezes e verificação SQL | passou | Não havia histórico EF na partida. Na primeira execução, a consulta inicial registrou que o histórico ainda não existia e o comando terminou com a migration aplicada. Na segunda, o banco estava atualizado. PostgreSQL 17.5, PostGIS 3.5.2 e `20261218135846_EnablePostgis` no histórico público. |
| Health com o banco parado e religado | passou | API retornou HTTP 503 pelo proxy durante a indisponibilidade e recuperou `Healthy` após a subida. |
| Testes do gate, `actionlint` e validação com diff do PR #19 | passou | 11 testes e duas verificações com commits existentes. O corpo consolidado inclui os cinco IDs e relatórios. |
| Git status, diff, whitespace e busca de arquivos indevidos | passou | A primeira checagem de arquivos novos mostrou três linhas vazias no fim de arquivos. A verificação repetida passou após removê-las. Cache Python ignorado e relatórios conferidos. |
| Gitleaks 8.30.1, snapshot da entrega e `git --log-opts=--all` | passou | Zero achados no conjunto candidato e em 11 commits alcançáveis pelas referências locais. |
| GitHub Actions hospedado | pendente | Depende de publicação autorizada. |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Executar builds, testes, Compose e smoke integrado | atendido | Back e frontend compilados, cinco serviços iniciados, migração, proxy, health e Playwright verificados. |
| Verificar arquitetura, segurança inicial, documentação e ausência de credenciais versionadas | atendido localmente | Revisão de topologia, permissões de CI, conexão local, documentação e scan de segredos. |
| Validar rastreabilidade e fluxo PR/worktree | atendido localmente | Base e worktree conferidas, referência das cinco issues e validação do gate com diff de exemplo real. |
| Registrar bloqueios e obter aceite antes dos módulos funcionais | registro atendido | Revisão humana e primeira execução do CI hospedado pendentes. |

## Riscos, pendências e próxima etapa

A fundação não exercita autorização empresarial nem operações da OLT. A execução hospedada da CI e a configuração de checks obrigatórios dependem de autorização. A instância Compose de revisão foi encerrada com seu volume preservado. A instância preexistente permaneceu em execução.

## Revisão humana

Pendente.

## Rodada 2 — revisão técnica final da M1

| Gravidade | Achado | Correção |
|---|---|---|
| Alta | As imagens originalmente validadas incluíam versões de Nginx e PostgreSQL anteriores às correções publicadas. A tag PostGIS 17-3.6 consultada ainda incluía PostgreSQL 17.11. | Nginx 1.30.9 para proxy e web e PostgreSQL oficial 17.12, fixados por digest. O Dockerfile comum instala os pacotes PostGIS com versão explícita. |
| Média | O Nginx resolvia upstreams apenas ao iniciar, e o health do PostgreSQL podia usar o socket do servidor de inicialização antes da escuta TCP. | Atualização de DNS pelo resolvedor da rede Docker e checagem via TCP. O proxy grava os cabeçalhos de origem a partir da conexão recebida. |
| Média | O Playwright podia reaproveitar o servidor de outro checkout na porta 4173. | A execução padrão requer porta livre. O teste integrado recebe a URL do proxy explicitamente. |
| Média | A decisão de persistência havia retirado da arquitetura a exigência de definir fronteiras transacionais e autorização antes dos módulos afetados. | A exigência foi restaurada. O diff de requisitos contém a decisão técnica de persistência e não altera regras de negócio. |

As Actions oficiais foram atualizadas para versões com runtime Node 24 e mantêm as referências fixadas por SHA. As portas publicadas pertencem ao proxy HTTP e ao banco, ambas no loopback. As credenciais compartilhadas de bootstrap são fictícias e restritas à stack local. A implantação exigirá papéis e credenciais próprios.

| Arquivo da revisão | Alteração e motivo |
|---|---|
| `compose.yaml`, `deploy/postgis/Dockerfile` | Compilam a imagem PostgreSQL/PostGIS corrigida e verificam prontidão TCP. |
| `deploy/nginx/default.conf`, `src/frontend/Dockerfile` | Atualizam a imagem web, a resolução dos upstreams e os cabeçalhos do proxy. |
| `tests/Axis.Persistence.Tests/Axis.Persistence.Tests.csproj`, `tests/Axis.Persistence.Tests/PostgisFixture.cs` | Compartilham o Dockerfile com Testcontainers, preservando a criação e o descarte do banco de integração. |
| `src/frontend/playwright.config.ts` | Evita executar os testes sobre um servidor local não selecionado. |
| `.github/workflows/ci.yml`, `docs/development/CI.md` | Atualizam as Actions e documentam os checks da revisão. |
| `docs/architecture/ARCHITECTURE.md`, `docs/development/DOCKER.md`, `docs/development/TESTING.md` | Preservam as decisões arquiteturais e documentam a operação atual. |
| `docs/development/PROGRESS.md` e `docs/development/reports/AX-FOUND-003.md` a `AX-FOUND-007.md` | Registram a revisão, os achados e o fluxo de aprovação. |

Consultas de segurança: [Nginx](https://nginx.org/en/security_advisories.html) e [PostgreSQL 17](https://www.postgresql.org/support/security/17/).

Os cinco containers `axis-m1-validation` foram parados depois de confirmar seus rótulos de projeto, diretório e serviço. Os volumes foram preservados. Os containers de outros projetos mantiveram seus estados.

Na rodada final, o build Release compilou a solução após novas tentativas de cópia do DLL de testes no Windows. Lint, typecheck, Playwright 4/4, auditorias npm/NuGet, actionlint e os 11 testes do gate passaram. A revisão conferiu os cinco IDs na descrição consolidada e a ausência de artefatos no conjunto candidato. O Gitleaks retornou zero achados.

A execução hospedada no PR registra o resultado dos jobs na versão publicada, incluindo a reconstrução da imagem PostgreSQL/PostGIS e a repetição da suite de integração. A aprovação humana permanece pendente.

## Descrição proposta para o Pull Request

Título `[M1] Concluir fundação técnica do Axis`. Base `dev`.

```markdown
## Contexto da tarefa

- Task ID: `AX-FOUND-003`
- Task ID: `AX-FOUND-004`
- Task ID: `AX-FOUND-005`
- Task ID: `AX-FOUND-006`
- Task ID: `AX-FOUND-007`
- Issue: #6, #7, #8, #9 e #10
- Estado: pronta para revisão humana e primeira execução hospedada
- Branch/worktree: `feature/M1-technical-foundation` em `axis-worktrees/M1-technical-foundation`
- Referência base: `origin/dev` em `5f1b0cf`
- Mudanças preexistentes preservadas: persistência, infraestrutura local, testes e início da CI

## Resumo e escopo

- Centraliza a persistência EF em um `AxisDbContext` compartilhado pela API e pelo Worker. Aplica a migration PostGIS por comando explícito.
- Reproduz a instalação central com Compose, Nginx e PostgreSQL/PostGIS. A solução compila o Agent para execução separada.
- Verifica os três portais, a navegação da SPA, a integração com PostGIS e a rastreabilidade dos relatórios no CI.
- Atualiza as imagens Nginx e PostgreSQL/PostGIS, corrige a verificação de prontidão TCP e torna o teste Playwright independente de servidores locais já iniciados.

## Validações

Build Release .NET e build frontend aprovados. Testes .NET 3/3, Vitest 3/3, Playwright 4/4 pelo Vite e 4/4 pelo Nginx, e gate de relatórios 11/11. Na validação integrada, os serviços Compose subiram e a migration explícita foi registrada e a segunda execução não teve alterações. A API respondeu 503 com o banco parado e recuperou o estado saudável após religá-lo.

## Critérios de aceite

Os critérios e evidências por issue estão nos relatórios. A primeira execução hospedada do CI e a revisão humana estão pendentes.

## Arquivos impactados e motivos

Persistência e hosts em `src/backend/`, Compose e Nginx em `compose.yaml` e `deploy/`, suites em `tests/` e `src/frontend/`, workflow e gate em `.github/`. Os relatórios incluem o inventário por tarefa.

## Decisões técnicas e impactos

Persistência compartilhada, migrations explícitas e Agent fora da instalação central. O gate exige os cinco relatórios declarados neste PR.

## Riscos e pendências

Aguardar a primeira execução hospedada e a revisão humana. A fundação cobre infraestrutura e smoke tests. A implementação de identidade, autorização empresarial e funcionalidades de negócio pertence às etapas seguintes.

## Relatórios de execução

- `docs/development/reports/AX-FOUND-003.md`
- `docs/development/reports/AX-FOUND-004.md`
- `docs/development/reports/AX-FOUND-005.md`
- `docs/development/reports/AX-FOUND-006.md`
- `docs/development/reports/AX-FOUND-007.md`

## Checklist de revisão

- [x] Escopo, issues e relatórios vinculados.
- [x] Validações locais executadas e registradas.
- [ ] CI hospedada executada.
- [ ] Revisão humana concluída.
```

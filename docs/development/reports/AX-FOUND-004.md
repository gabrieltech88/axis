# AX-FOUND-004 — Configurar Docker e Docker Compose

## Rodada 1 — 18/12/2026

- Issue: #7
- Branch/worktree: `feature/M1-technical-foundation` / `..\axis-worktrees\M1-technical-foundation`
- Referência base (commit): `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc` (`origin/dev`)
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: nenhuma; mudanças anteriores do mesmo conjunto M1 preservadas na worktree autorizada.

## Objetivo e escopo

Preparar Dockerfiles e Compose para web, API, Worker, PostgreSQL/PostGIS e Nginx; separar o Agent; definir redes, volume, health checks e configuração local sem segredos reais; validar build, inicialização, comunicação e proxy.

## Implementado

- Compose reúne `axis-web`, `axis-api`, `axis-worker`, `axis-database` (PostGIS) e `axis-proxy` (Nginx). O Axis Agent continua fora da instalação central.
- Imagens usam SDK .NET 10.0.400, runtime ASP.NET 10 e Node.js 24.24.0, além de versões específicas de PostGIS/Nginx.
- Redes por responsabilidade isolam o banco/Worker, API, frontend e proxy. Somente Nginx e a porta do banco de desenvolvimento são publicados no loopback local.
- O volume do banco é nomeado pelo projeto Compose, isolando dados entre worktrees com project names diferentes.
- Health checks cobrem PostGIS, API com verificação EF da conexão ao banco, SPA e proxy. API/Worker dependem da saúde do banco.
- `.env.example` contém valores fictícios somente locais; `.env*` é excluído do contexto de build. A configuração do Agent permanece separada.
- Documentados operação, migrations explícitas, limpeza de containers/volumes e isolamento de portas/volumes entre worktrees. O README principal deixou de descrever o repositório como apenas bootstrap.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `.dockerignore` | criado | Exclui arquivos de ambiente, artefatos e dependências locais do contexto | Evitar incorporar segredos locais e reduzir o contexto de build. |
| `.env.example` | criado | Define nome/usuário/senha fictícios, portas de loopback e configuração local | Permitir Compose sem versionar credenciais reais. |
| `compose.yaml` | criado | Define cinco serviços, dependências, redes, volume e health checks | Tornar a fundação reproduzível localmente. |
| `src/backend/Axis.Api/Dockerfile` | criado | Publicação multi-stage .NET 10 para API | Construir imagem enxuta da API. |
| `src/backend/Axis.Worker/Dockerfile` | criado | Publicação multi-stage .NET 10 para Worker | Construir imagem independente do Worker. |
| `src/frontend/Dockerfile` | criado | Build Node 24 e Nginx para servir a SPA | Construir imagem do frontend com lockfile. |
| `src/frontend/nginx.conf` | criado | Adiciona fallback SPA para rotas diretas | Preservar deep links como `/admin` atrás do proxy. |
| `deploy/nginx/default.conf` | criado | Encaminha `/health` e `/api/` à API e demais rotas ao frontend | Definir o proxy central. |
| `src/backend/Axis.Api/Axis.Api.csproj` | modificado | Adiciona health check EF Core 10.0.15 | Incluir disponibilidade real do banco na prontidão da API. |
| `src/backend/Axis.Api/Program.cs` | modificado | Faz `/health` verificar conexão via `AxisDbContext` | Evitar serviço API saudável quando o banco está indisponível. |
| `docs/development/DOCKER.md` | criado | Documenta configuração, comandos, Agent, migrations e worktrees | Operar o Compose local sem compartilhar portas/volumes. |
| `src/backend/README.md` | criado | Documenta execução local de API/Worker e referências | Completar as instruções dos projetos .NET. |
| `README.md` | modificado | Substitui bootstrap desatualizado por visão e links atuais | Apontar para os procedimentos existentes. |
| `docs/development/PROGRESS.md` | modificado | Atualiza AX-FOUND-004 e a ordem de M1 | Manter progresso rastreável sem marcar aprovação. |
| `docs/development/reports/AX-FOUND-004.md` | criado | Registra implementação, validação e bloqueios observados | Cumprir o protocolo de encerramento da issue. |

## Decisões técnicas e impactos

- Imagens de build .NET usam `mcr.microsoft.com/dotnet/sdk:10.0.400-alpine3.23`, alinhada ao `global.json`; API/Worker usam runtime `10.0-alpine3.23`. Frontend usa `node:24.24.0-alpine3.25`, PostGIS `17-3.5` e Nginx `1.28-alpine`.
- A primeira configuração de rede marcou o segmento do banco como `internal: true`, o que impediu o acesso local à porta publicada para executar migrations. A rede foi ajustada para bridge isolada por projeto, mantendo as portas publicadas restritas a `127.0.0.1`; somente a topologia necessária compartilha redes.
- O endpoint `/health` foi tornado dependente do banco por `AddDbContextCheck`, para que o health check do Compose represente prontidão real da API.
- Migrations seguem explícitas conforme a decisão aprovada na AX-FOUND-003. O Compose não executa migrations na inicialização.
- O volume é escopado pelo nome do projeto Compose, não por uma variável global no `.env`, evitando compartilhar acidentalmente dados entre worktrees.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `docker compose --env-file .env.example -p axis-m1-validation config --quiet` | passou | Configuração final validada. |
| `docker compose --env-file .env.example -p axis-m1-validation build` | passou | Imagens API, Worker e web construídas. |
| `dotnet build Axis.slnx` | passou | Solução compilada sem warnings ou erros após adicionar health check EF. |
| `docker compose --env-file .env.example -p axis-m1-validation up --build -d` | passou | DB, API, Worker, web e proxy iniciados; API, DB, web e proxy saudáveis; Worker em execução. |
| `Invoke-WebRequest http://127.0.0.1:8080/health` | passou | HTTP 200, `Healthy`; API valida conectividade ao PostgreSQL. |
| `Invoke-WebRequest http://127.0.0.1:8080/` e `.../admin` | passaram | HTTP 200 para home e deep link; fallback SPA confirmado. |
| `docker compose ... exec -T axis-proxy nginx -t` | passou | Sintaxe da configuração Nginx válida. |
| `dotnet ef database update --project src/backend/Axis.Persistence --startup-project src/backend/Axis.Api` | passou | Migration explícita aplicada ao PostgreSQL do Compose. |
| `docker compose ... exec -T axis-database psql ... 'SELECT PostGIS_Full_Version(); SELECT "MigrationId" FROM public."__EFMigrationsHistory";'` | passou | PostGIS 3.5.2 e migration `20261218135846_EnablePostgis` verificados. |
| Primeira tentativa de migration usando `Host=127.0.0.1;Port=55432` com rede `internal: true` | falhou | Conexão recusada; rede foi corrigida, serviços recriados e migration repetida com sucesso. |
| Primeira execução do smoke script PowerShell | falhou | Uso de `$home`, variável automática somente leitura; script corrigido para `$rootResponse` e reexecutado com sucesso. |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Dockerfiles/Compose para web, API, Worker, PostgreSQL/PostGIS e Nginx; Agent separado | atendido | Cinco serviços e três Dockerfiles construídos; Agent ausente do Compose. |
| Redes, volumes, health checks e `.env.example` sem segredos | atendido | Config Compose validada; redes isoladas por função, volume por project name, checks saudáveis, valores de exemplo fictícios e `.env*` excluído do build. |
| Validar configuração, build, subida local, comunicação e proxy | atendido | `config`, builds, todos os serviços, API/DB readiness, proxy, home e deep link testados. |
| Documentar operação e cuidados para worktrees simultâneas | atendido | `docs/development/DOCKER.md` documenta project names, portas e volumes exclusivos. |

## Riscos, pendências e próxima etapa

- O Compose é para desenvolvimento local; não constitui configuração de produção nem inclui TLS, secrets management ou deploy.
- A aplicação local expõe a porta do banco somente no loopback para tooling de migration. Use nomes Compose, portas e diretório de dados exclusivos por worktree.
- Nenhum commit, push, PR ou merge foi feito. A branch local única continua sendo usada para as tarefas autorizadas restantes de M1.
- AX-FOUND-005 é a próxima tarefa autorizada; revisão humana permanece pendente.

## Revisão humana

Não realizada.

## Rodada de validação integrada — 18/12/2026

- Na instância separada `axis-m1-review`, Compose validou a configuração, construiu as três imagens Axis e subiu a stack. Quatro serviços passaram nos health checks e o Worker registrou a inicialização.
- Ambos os Nginx passaram em `nginx -t`. Quatro rotas retornaram a SPA, e os testes Playwright passaram 4/4 no proxy. O health da API retornou 503 na parada controlada do banco e voltou a Healthy ao religá-lo.
- A documentação de operação foi atualizada. A instância preexistente foi preservada. Comandos, portas e evidências em [AX-FOUND-007](AX-FOUND-007.md). Revisão humana da entrega pendente.

## Revisão técnica final da M1

A imagem Nginx foi atualizada para a versão estável corrigida e fixada por digest para o servidor web e o proxy. O proxy reconsulta os endereços da API e web pelo DNS do Docker, e o health check do banco espera a escuta TCP. Só o proxy HTTP e o PostgreSQL publicam portas, ambos no loopback. As credenciais de bootstrap são fictícias e administrativas no banco local.

Os cinco serviços da instância anterior `axis-m1-validation` foram identificados pelos rótulos de projeto, diretório e serviço. Seus containers foram parados, com os volumes preservados. Nenhum serviço de outro projeto foi interrompido. Ver [AX-FOUND-007](AX-FOUND-007.md).

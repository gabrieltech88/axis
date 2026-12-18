# AX-FOUND-003 — Configurar PostgreSQL e PostGIS

## Rodada 1 — 18/12/2026

- Issue: #6
- Branch/worktree: `feature/M1-technical-foundation` / `..\axis-worktrees\M1-technical-foundation`
- Referência base (commit): `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc` (`origin/dev`)
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: nenhuma; worktree criada limpa a partir de `origin/dev`.

## Objetivo e escopo

Preparar PostgreSQL/PostGIS, EF Core/Npgsql/NetTopologySuite e configuração de conexão por ambiente; comprovar conectividade e extensão espacial localmente; documentar migrations sem criar entidades funcionais.

## Implementado

- O responsável aprovou um único `AxisDbContext` compartilhado no MVP, schemas por módulo introduzidos conforme a necessidade, migrations centralizadas com uma tabela de histórico, mapeamentos organizados por módulo, schemas sem função de fronteira de tenancy e aplicação explícita de migrations.
- Criado `Axis.Persistence` para o contexto, configuração Npgsql/NetTopologySuite e migrations. API e Worker exigem `ConnectionStrings__Axis`; nenhuma conexão ou credencial foi colocada nos arquivos de configuração.
- Criada a migration inicial para habilitar PostGIS, sem entidades de negócio, com histórico em `public.__EFMigrationsHistory`.
- Fixados Npgsql e integração NetTopologySuite em 10.0.4, EF Design e `dotnet-ef` em 10.0.15, compatíveis com o alvo .NET 10.
- Atualizadas as decisões de arquitetura/requisitos e criado um guia operacional para conexão e migrations.
- O arquivo `global.json` já fixa o SDK 10.0.400, disponível no ambiente, e não precisou de alteração.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `Axis.slnx` | modificado | Inclui `Axis.Persistence` | Tornar o projeto de persistência parte da solução. |
| `dotnet-tools.json` | criado | Fixa `dotnet-ef` 10.0.15 | Tornar as migrations reproduzíveis. |
| `src/backend/Axis.Persistence/Axis.Persistence.csproj` | criado | Adiciona Npgsql e suporte NetTopologySuite 10.0.4 | Configurar EF Core para PostgreSQL/PostGIS. |
| `src/backend/Axis.Persistence/AxisDbContext.cs` | criado | Define o contexto compartilhado sem entidades funcionais | Preparar persistência sem antecipar domínio. |
| `src/backend/Axis.Persistence/AxisPersistenceServiceCollectionExtensions.cs` | criado | Configura Npgsql, NetTopologySuite e histórico central | Compartilhar a configuração entre API e Worker. |
| `src/backend/Axis.Persistence/Migrations/20261218135846_EnablePostgis.cs` | criado | Habilita a extensão PostGIS | Registrar o requisito espacial por migration explícita. |
| `src/backend/Axis.Persistence/Migrations/20261218135846_EnablePostgis.Designer.cs` | criado | Metadados da migration EF Core | Suporte de design-time do EF. |
| `src/backend/Axis.Persistence/Migrations/AxisDbContextModelSnapshot.cs` | criado | Snapshot do modelo vazio inicial | Permitir evolução controlada das migrations. |
| `src/backend/Axis.Api/Axis.Api.csproj` | modificado | Referencia persistência e EF Design-time | Usar contexto compartilhado e comandos de migration. |
| `src/backend/Axis.Api/Program.cs` | modificado | Registra persistência usando `ConnectionStrings__Axis` obrigatório | Configurar a API sem fallback ou segredo versionado. |
| `src/backend/Axis.Worker/Axis.Worker.csproj` | modificado | Referencia persistência | Compartilhar banco central com o Worker. |
| `src/backend/Axis.Worker/Program.cs` | modificado | Registra persistência usando `ConnectionStrings__Axis` obrigatório | Configurar o Worker sem fallback ou segredo versionado. |
| `docs/architecture/ARCHITECTURE.md` | modificado | Registra contexto compartilhado, schemas, histórico e aplicação explícita | Documentar a decisão humana aprovada. |
| `docs/architecture/STACK.md` | modificado | Remove DbContext da lista pendente e registra a estratégia aprovada | Manter a stack consistente. |
| `docs/requirements/REQUIREMENTS.md` | modificado | Registra a decisão como aprovada | Remover a pendência conflitante. |
| `docs/development/DATABASE.md` | criado | Documenta configuração local e comandos de migration | Tornar a operação explícita e reproduzível. |
| `docs/development/PROGRESS.md` | modificado | Atualiza o estado de M1 e da AX-FOUND-003 | Manter rastreabilidade sem indicar aprovação humana. |
| `docs/development/reports/AX-FOUND-003.md` | criado | Registra decisão, arquivos, verificações e pendências | Cumprir o protocolo de encerramento da issue. |

## Decisões técnicas e impactos

- Contexto único no MVP reduz complexidade inicial; schemas serão adicionados apenas com entidades de cada módulo e não substituem autorização/isolamento empresarial.
- `public.__EFMigrationsHistory` é a única tabela de histórico. A migration atual cria `postgis` e a aplicação permanece explícita via `dotnet ef database update`; não há chamada a `Migrate` na inicialização.
- O contexto vazio não cria entidades funcionais. A API e o Worker agora falham explicitamente se `ConnectionStrings__Axis` não estiver configurada.
- O ambiente não tinha Docker Engine ativo. Docker Desktop foi iniciado e uma imagem `postgis/postgis:17-3.5` foi usada apenas em um container local descartável com credenciais fictícias; o container foi removido após o teste.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `dotnet --version` | passou | SDK selecionado: 10.0.400, conforme `global.json`. |
| `dotnet ef --version` | passou | Ferramenta local fixada em 10.0.15. |
| `dotnet restore Axis.slnx` | passou | Restaurou API, Worker, Agent e `Axis.Persistence`. |
| `dotnet build Axis.slnx --no-restore` (antes do restore completo) | falhou | `NETSDK1004`: o worktree novo não tinha os assets NuGet dos projetos pré-existentes. |
| `dotnet restore Axis.slnx` e `dotnet build Axis.slnx --no-restore` | passaram | Build completo da solução, sem warnings ou erros. |
| `dotnet ef migrations add EnablePostgis --project src/backend/Axis.Persistence --startup-project src/backend/Axis.Api --output-dir Migrations` (primeira execução) | falhou | O tooling exige `Microsoft.EntityFrameworkCore.Design` no projeto de startup; pacote incluído na API e comando repetido com sucesso. |
| `dotnet ef migrations add EnablePostgis --project src/backend/Axis.Persistence --startup-project src/backend/Axis.Api --output-dir Migrations` | passou | Gerou migration e snapshot sem entidades de negócio. |
| `docker info --format '{{.ServerVersion}}'` | passou após iniciar Docker Desktop | Engine 29.9.3 ficou disponível; o primeiro diagnóstico, antes da inicialização, confirmou que o engine estava parado. |
| `docker pull postgis/postgis:17-3.5` | passou | Imagem oficial baixada localmente. |
| `dotnet ef database update --project src/backend/Axis.Persistence --startup-project src/backend/Axis.Api` | passou | Aplicou a migration em DB descartável. Na primeira leitura, o histórico ainda não existia; EF criou a tabela e concluiu a migration. |
| `docker exec axis-m1-db-check psql -U axis_dev -d axis_dev -tAc 'SELECT PostGIS_Full_Version(); SELECT "MigrationId" FROM public."__EFMigrationsHistory";'` | passou | Retornou PostGIS 3.5.2 e migration `20261218135846_EnablePostgis`. |
| `dotnet ef migrations script --idempotent --project src/backend/Axis.Persistence --startup-project src/backend/Axis.Api` | passou | Script inclui `CREATE EXTENSION IF NOT EXISTS postgis` e usa a tabela de histórico em `public`. |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Aprovar estratégia de DbContext, schemas e migrations antes de fixá-la | atendido | Decisão explícita do responsável e atualização da documentação de arquitetura/requisitos. |
| Configurar PostgreSQL/PostGIS, EF Core/Npgsql/NetTopologySuite e conexão por ambiente | atendido | `Axis.Persistence`, referências API/Worker, env var obrigatória e build da solução. |
| Comprovar conectividade e extensão espacial no desenvolvimento; documentar migrations sem entidades funcionais | atendido | Migration aplicada em PostGIS descartável; `PostGIS_Full_Version()` e tabela de histórico verificadas; contexto sem entidades. |
| Não incluir credenciais reais nem conectar banco de produção | atendido | Credenciais fictícias somente no processo/container descartável; nenhuma configuração versionada contém credenciais. |

## Riscos, pendências e próxima etapa

- Docker Desktop precisou ser iniciado nesta sessão; a disponibilidade do engine deverá ser verificada antes dos testes Compose das issues seguintes.
- Testes automatizados ainda pertencem à AX-FOUND-005; a evidência desta issue é um teste operacional local, não uma suíte de testes.
- Nenhum commit, push, PR ou merge foi feito. A branch local única está sendo usada para o restante da milestone M1, conforme autorização do responsável.
- Revisão humana pendente; este relatório não representa aprovação.

## Revisão humana

Não realizada.

## Rodada de validação integrada — 18/12/2026

- `dotnet test Axis.slnx -c Release --no-build --no-restore` passou (3/3), incluindo PostGIS via Testcontainers.
- Na stack isolada, a primeira partida deixou o histórico EF ausente. `dotnet ef database update` aplicou `20261218135846_EnablePostgis`. A repetição confirmou banco atualizado. O SQL confirmou PostgreSQL 17.5, PostGIS 3.5.2 e a migration no histórico público.
- A estratégia de contexto compartilhado e migrations centralizadas consta na arquitetura vigente. Evidências e escopo da retomada em [AX-FOUND-007](AX-FOUND-007.md). Revisão humana da entrega pendente.

## Revisão técnica final da M1

O contexto compartilhado, o mapeamento espacial, o histórico `public.__EFMigrationsHistory` e a aplicação explícita das migrations foram mantidos. A revisão preservou a exigência de decidir fronteiras transacionais e autorização antes dos módulos afetados. O diff de requisitos registra somente a decisão técnica de persistência. Ver evidências da imagem atualizada em [AX-FOUND-007](AX-FOUND-007.md).

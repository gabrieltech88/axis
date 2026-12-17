# AX-FOUND-001 — Criar fundação da solução .NET

## Rodada 1 — 17/12/2026

- Issue: [#4](https://github.com/gabrieltech88/axis/issues/4)
- Branch/worktree: `feature/AX-FOUND-001-backend-foundation`, checkout principal (desenvolvimento manual, sem worktree adicional, conforme autorizado). Branch confirmada por `git branch --show-current`.
- Referência base (commit): `d7f1045517d8cce56947fa4efb418e856b7fa0f0`, confirmado por `git rev-parse HEAD` antes do primeiro commit.
- Estado: pronta para revisão humana; inventário staged conferido e validação de formatação aprovada antes da atualização final deste relatório.
- Mudanças preexistentes preservadas: o inventário staged informado contém apenas os arquivos da fundação e a documentação de acompanhamento; o conteúdo integral do diff ainda depende de revisão humana.

## Objetivo e escopo
Criar a solução .NET 10 e os hosts mínimos do Axis, conforme a arquitetura de monólito modular aprovada. Não implementar entidades ou funcionalidades de negócio, persistência, integrações financeiras, IXC, Litex, conexões reais com OLTs ou implantação em produção.

## Implementado
- Solução `Axis.slnx`, contendo os projetos `Axis.Api`, `Axis.Worker` e `Axis.Agent`.
- API ASP.NET Core com Minimal APIs, registro de dependências pelo contêiner nativo, Problem Details, tratamento de exceções, health check básico em `/health` e documentação OpenAPI/Scalar no ambiente de desenvolvimento.
- Worker central e Agent com serviços hospedados mínimos, sem processamento de negócio ou acesso a equipamentos. Inicialização validada pelo responsável.
- Padronização do SDK em `global.json` e propriedades comuns do .NET em `Directory.Build.props`.
- Configuração por ambiente utilizando o mecanismo padrão dos hosts .NET e arquivo HTTP de apoio aos testes manuais da API.

## Arquivos alterados
Inventário de 23 arquivos (22 criados e 1 modificado), confirmado pela saída de `git diff --cached --name-status`. Os arquivos gerados pelos templates são novos em relação à branch base. Nenhum caminho de `bin/` ou `obj/` consta na lista.

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `Axis.slnx` | Criado | Registra os três hosts .NET | Gerenciamento e compilação conjunta |
| `global.json` | Criado | SDK 10.0.400, política `latestPatch` | Reprodutibilidade do ambiente de desenvolvimento |
| `Directory.Build.props` | Criado | `net10.0`, `Nullable` e `ImplicitUsings` | Centralizar propriedades compartilhadas |
| `src/backend/Axis.Api/Axis.Api.csproj` | Criado | Projeto Web API com Microsoft.AspNetCore.OpenApi 10.0.11 e Scalar.AspNetCore 3.5.2 | Hospedar a API e sua documentação interativa |
| `src/backend/Axis.Api/Program.cs` | Criado | Configuração do host, DI, health checks, Problem Details, OpenAPI e Scalar | Fundação HTTP sem endpoints de negócio |
| `src/backend/Axis.Api/Axis.Api.http` | Criado | Requisições para health check e OpenAPI | Facilitar validações locais |
| `src/backend/Axis.Api/appsettings.json` | Criado | Configuração padrão do host | Configuração por ambiente |
| `src/backend/Axis.Api/appsettings.Development.json` | Criado | Configuração de desenvolvimento | Separar ajustes locais |
| `src/backend/Axis.Api/Properties/launchSettings.json` | Criado | Perfis de inicialização local do template | Execução em desenvolvimento |
| `src/backend/Axis.Worker/Axis.Worker.csproj` | Criado | Projeto Worker Service | Hospedar o processamento assíncrono central |
| `src/backend/Axis.Worker/Program.cs` | Criado | Host e registro de serviço hospedado | Composição e DI do Worker |
| `src/backend/Axis.Worker/Worker.cs` | Criado | BackgroundService mínimo com cancelamento | Validar ciclo de vida sem antecipar processamento |
| `src/backend/Axis.Worker/appsettings.json` | Criado | Configuração padrão | Configuração do host |
| `src/backend/Axis.Worker/appsettings.Development.json` | Criado | Configuração de desenvolvimento | Separar ajustes locais |
| `src/backend/Axis.Worker/Properties/launchSettings.json` | Criado | Perfil local do template | Execução em desenvolvimento |
| `src/backend/Axis.Agent/Axis.Agent.csproj` | Criado | Projeto Worker Service independente | Hospedar o Agent da detentora |
| `src/backend/Axis.Agent/Program.cs` | Criado | Host e registro de serviço hospedado | Composição e DI do Agent |
| `src/backend/Axis.Agent/Worker.cs` | Criado | BackgroundService mínimo com cancelamento | Validar ciclo de vida sem executar comandos em equipamentos |
| `src/backend/Axis.Agent/appsettings.json` | Criado | Configuração padrão | Configuração do host |
| `src/backend/Axis.Agent/appsettings.Development.json` | Criado | Configuração de desenvolvimento | Separar ajustes locais |
| `src/backend/Axis.Agent/Properties/launchSettings.json` | Criado | Perfil local do template | Execução em desenvolvimento |
| `docs/development/reports/AX-FOUND-001.md` | Criado | Registro de execução | Rastreabilidade |
| `docs/development/PROGRESS.md` | Modificado | Atualizar a entrada AX-FOUND-001 e consolidar estados das tarefas anteriores | Acompanhamento da tarefa |

## Decisões técnicas e impactos
- A API é o host do monólito modular; Worker e Agent são executáveis auxiliares com responsabilidades operacionais distintas. Não foi adotada uma arquitetura de microsserviços.
- API REST com Minimal APIs e injeção de dependências nativa. OpenAPI gerado pelo ASP.NET Core; Scalar.AspNetCore é a dependência adicionada explicitamente nesta tarefa. Versões confirmadas no `.csproj`: Microsoft.AspNetCore.OpenApi 10.0.11 (geração da especificação) e Scalar.AspNetCore 3.5.2 (interface interativa).
- Documentação interativa restrita ao ambiente Development conforme a implementação proposta. A exposição em Production não foi testada separadamente.
- Health check básico comprova resposta da API, não conectividade ao banco ou a equipamentos.
- Worker e Agent permanecem ociosos até a implementação das respectivas responsabilidades. Sem referências diretas entre os três hosts.
- SharedKernel, BuildingBlocks e projetos de módulos serão criados quando houver necessidade concreta; não foram criadas bibliotecas vazias.
- **DbContext: decisão pendente.** Avaliar contextos por módulo versus contexto central, considerando isolamento, propriedade das entidades, migrations e transações entre módulos, especialmente a atomicidade das reservas e capacidade. Não adicionar EF Core nesta etapa.
- **CQRS/MediatR: decisão pendente.** O CQRS pragmático permanece como orientação arquitetural; decidir entre handlers com DI direta e uso de MediatR quando surgirem casos de uso reais. Nenhum pacote MediatR foi introduzido.
- Sem alterações de contratos de negócio, migrations ou acesso à produção.
- `Directory.Build.props` estabelece propriedades comuns; o `.csproj` da API ainda declara explicitamente `TargetFramework`, `Nullable` e `ImplicitUsings` com os mesmos valores. Essa redundância não impede a compilação; a remoção dessas declarações não foi realizada ou confirmada e não é necessária para o aceite desta tarefa.

## Validação e evidências
| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `dotnet --version` | Passou | SDK 10.0.400 |
| `dotnet sln Axis.slnx list` | Passou | Axis.Agent, Axis.Api e Axis.Worker presentes |
| `dotnet restore Axis.slnx` | Passou | Restauração final concluída em 1,3 s; comando em 1,5 s |
| `dotnet build Axis.slnx --no-restore` | Passou | Três projetos net10.0 compilados em Debug; 4,3 s |
| `dotnet build Axis.slnx --no-restore -c Release` | Passou | Três projetos net10.0 compilados em Release; 4,0 s |
| `Invoke-RestMethod http://localhost:8080/health` | Passou | Retorno `Healthy` |
| `GET /openapi/v1.json` | Passou | Captura fornecida: OpenAPI 3.1.1, título `Axis.Api \| v1`, versão 1.0.0 e `paths: {}` |
| Scalar em `/scalar/v1` | Passou | Captura da interface interativa carregada |
| Inicialização do Worker e Agent com `dotnet run --project ...` | Passou conforme confirmação do responsável | Responsável informou que os demais procedimentos funcionaram; logs completos não fornecidos |
| `git diff --check` | Sem erros reportados | Os arquivos ainda estavam untracked; não substitui a conferência staged |
| `git status --short` | Executado | `Axis.slnx`, `Directory.Build.props`, `global.json`, `src/` não rastreados |
| `git diff --cached --check` (primeira execução) | Falhou | Espaços finais na linha 14 dos arquivos `Worker.cs` de Axis.Agent e Axis.Worker; corrigidos manualmente |
| `git diff --cached --check` (após correção e inclusão do PROGRESS) | Passou | Nenhuma saída; repetir após incluir a versão final deste relatório |
| `git diff --cached --name-status` | Passou na conferência de inventário | 23 caminhos: 22 novos e `PROGRESS.md` modificado; sem `bin/` ou `obj/` |
| `Get-Content src/backend/Axis.Api/Axis.Api.csproj` | Executado | Versões OpenAPI 10.0.11 e Scalar 3.5.2 confirmadas |
| Conversão de finais de linha LF/CRLF | Aviso do Git | Aviso nos arquivos Markdown ao adicionar ao staging, sem erro de formatação na validação posterior |
| Testes automatizados | Não executados | Projetos de teste ainda não criados; previstos na AX-FOUND-005 |
| Verificação da documentação desabilitada em Production | Não executada | Validação local realizada no ambiente de desenvolvimento |

## Critérios de aceite
| Critério da issue | Situação | Evidência |
|---|---|---|
| Estruturar Axis.slnx, Axis.Api, Axis.Worker, Axis.Agent, SharedKernel e BuildingBlocks somente quando necessários | Atendido conforme implementação informada | Solution lista os três hosts; bibliotecas compartilhadas adiadas até necessidade real |
| Manter API REST, DI, configuração por ambiente, health checks e OpenAPI/Scalar conforme documentação | Atendido conforme implementação e testes informados | API respondeu ao health check e exibiu documentação; configuração dos hosts conforme templates |
| Registrar decisões pendentes sobre DbContext e CQRS/MediatR, sem impor arquitetura nova | Atendido | Decisões explicitamente registradas acima |
| Executar restore/build; não implementar entidades de negócio nem comandos reais para OLT | Atendido conforme escopo informado | Restore e builds Debug/Release aprovados; confirmar ausência de código fora do escopo no diff staged |

## Riscos, pendências e próxima etapa
- SHA base, versões dos pacotes, inventário staged e ausência de caminhos `bin/` e `obj/` confirmados. A conferência de conteúdo para ausência de segredos e alterações fora de escopo depende da revisão integral do diff.
- PROGRESS atualizado e validação staged aprovada; adicionar a versão final deste relatório ao staging e repetir `git diff --cached --check` antes do commit.
- A revisão humana, commit, push e Pull Request permanecem pendentes.
- A estratégia de persistência e a escolha de mecanismo de despacho de casos de uso permanecem abertas.
- Sem banco, autenticação, autorização, testes automatizados ou observabilidade completa nesta fase; serão introduzidos nas tarefas pertinentes.
- A política de SDK `latestPatch` requer uma instalação compatível com a faixa 10.0.4xx; alinhar o CI posteriormente.
- Próxima tarefa após revisão, merge e encerramento: AX-FOUND-002 (issue #5), fundação do frontend React.

## Revisão humana
Pendente de conferência final dos arquivos e do Pull Request. Este relatório foi elaborado com base nos comandos, capturas e confirmações do responsável, sem acesso ao checkout local para inspeção independente. Não constitui aprovação ou validação de alterações não apresentadas.

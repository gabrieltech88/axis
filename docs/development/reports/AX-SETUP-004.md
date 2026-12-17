# AX-SETUP-004 — Criar template de Pull Request

## Rodada 1 — 16/12/2026

- Issue: [#12](https://github.com/gabrieltech88/axis/issues/12)
- Branch/worktree: `feature/AX-SETUP-004-pr-template` em `axis-worktrees/AX-SETUP-004`
- Referência base (commit): `1faeb51d78cdcd197b336b13476716823f61cbbd` (`origin/dev`)
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: nenhuma; a worktree estava limpa antes da edição.

## Objetivo e escopo

Criar `.github/PULL_REQUEST_TEMPLATE.md` para padronizar o registro de issue, escopo, arquivos e motivos, decisões, validações, critérios de aceite, riscos e relatório, incluindo checklist de revisão humana. Não implementar funcionalidades de negócio.

## Implementado

Criado o template no caminho reconhecido pelo GitHub para um template único de Pull Request. Atualizado o backlog atual em `PROGRESS.md` com a issue #12 e o relatório desta tarefa.

## Arquivos alterados
| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `.github/PULL_REQUEST_TEMPLATE.md` | Criado | Formulário de rastreabilidade e checklist de revisão humana | Padronizar o conteúdo e as evidências dos PRs Axis |
| `docs/development/PROGRESS.md` | Modificado | Adicionada a AX-SETUP-004 ao backlog atual, com issue, estado e relatório | Manter o progresso rastreável sem alterar registros existentes |
| `docs/development/reports/AX-SETUP-004.md` | Criado | Relatório desta rodada seguindo `_TEMPLATE.md` | Registrar escopo, mudanças, validações e pendências |

## Decisões técnicas e impactos

Usado o nome e caminho `.github/PULL_REQUEST_TEMPLATE.md`, formato suportado pelo GitHub para template padrão único. A referência à issue é informativa (`Issue: #N`), sem instrução de fechamento automático. O checklist pede evidências de aceite, validações justificadas e revisão humana, conforme o protocolo Axis.

A dependência AX-SETUP-001 está na base atual: `origin/dev` aponta para `1faeb51`, que contém o merge do PR #11. A issue #1 continua aberta para revisão humana; isso não impede esta entrega documental. `PROGRESS.md` também é atualizado pela tarefa concorrente AX-SETUP-002: esta rodada acrescenta somente a linha da AX-SETUP-004 e não altera a entrada da #2. Conferir e conciliar o progresso compartilhado durante a integração.

## Validação e evidências
| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `gh issue list --repo gabrieltech88/axis --state all --search "AX-SETUP-004" --json number,title,state,url,body` | Passou | Localizada a issue aberta #12; escopo, critérios e dependência conferidos |
| `gh issue view 1 --repo gabrieltech88/axis --json number,title,state,url,body` | Passou | Dependência AX-SETUP-001 consultada; issue aberta e aguarda revisão |
| `git fetch origin` | Passou | Atualização remota concluída antes da criação da branch |
| `git worktree add -b feature/AX-SETUP-004-pr-template ..\axis-worktrees\AX-SETUP-004 origin/dev` | Passou | Worktree dedicada criada; `HEAD` e `origin/dev` coincidem em `1faeb51d78cdcd197b336b13476716823f61cbbd` |
| `git status --short --branch` na worktree | Passou | Branch exclusiva `feature/AX-SETUP-004-pr-template`; limpa antes da edição |
| Inspeção do caminho e conteúdo do template | Passou | Arquivo no local convencional `.github/PULL_REQUEST_TEMPLATE.md`; seções de issue, rastreabilidade e checklist presentes |
| `git diff --check` | Passou | Nenhum erro de whitespace no diff acompanhado |
| Verificação PowerShell de whitespace nos três arquivos e das seções obrigatórias no template | Passou | Caminho `.github/PULL_REQUEST_TEMPLATE.md` existente; headings obrigatórios presentes e nenhum espaço final |
| Inspeção de `git status`, diff rastreado e conteúdo integral dos arquivos novos | Passou | Apenas os três arquivos listados nesta rodada foram alterados/criados |
| Build/testes da aplicação | Não executados | Mudanças documentais, sem alteração de código executável |
| Validação de seleção do template pelo GitHub em uma PR | Não executada | Nenhum PR foi criado; criação/publicação não foi autorizada |

## Critérios de aceite
| Critério da issue | Situação | Evidência |
|---|---|---|
| Template reconhecido pelo GitHub | Atendido pela convenção de caminho | `.github/PULL_REQUEST_TEMPLATE.md`; seleção efetiva não exercitada sem criar PR |
| Template consistente com a documentação do Axis | Atendido | Issue, arquivos e motivos, decisões, validações, critérios, riscos, relatório e revisão humana |
| Relatório de execução gerado | Atendido | Este arquivo, no caminho previsto |
| Nenhuma funcionalidade de negócio implementada | Atendido | Escopo restrito a template e documentação de progresso/relatório |

## Riscos, pendências e próxima etapa

Conciliar `docs/development/PROGRESS.md` com a alteração paralela da AX-SETUP-002 antes da integração, preservando ambas as entradas. A seleção do template pelo GitHub deve ser confirmada ao abrir um PR autorizado. Revisão humana pendente; nenhum commit, push, merge, fechamento de issue ou remoção da worktree realizado.

## Revisão humana

Pendente.

## Rodada 2 — 16/12/2026

- Issue: [#12](https://github.com/gabrieltech88/axis/issues/12)
- Branch/worktree: `feature/AX-SETUP-004-pr-template` em `axis-worktrees/AX-SETUP-004`
- Referência base (commit): `1faeb51d78cdcd197b336b13476716823f61cbbd` (`origin/dev`)
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: alterações da rodada 1 mantidas; nenhuma alteração alheia à tarefa.

## Objetivo e escopo

Revisar integralmente o template e a rastreabilidade exigida pelo Axis, registrar a dependência de branch padrão para preenchimento automático do GitHub e preparar a entrega para PR em `dev`, sem alterar a branch padrão.

## Implementado

O template agora solicita Task ID e issue, estado, branch/worktree, commit-base, mudanças preexistentes, resumo/escopo, arquivos com ação e motivo, decisões e impactos, validações com resultados, critérios de aceite com evidências, riscos/pendências, caminho do relatório e checklist de revisão humana.

O preenchimento automático do template pelo GitHub depende de sua presença na branch padrão do repositório. Enquanto o arquivo existir somente na branch da tarefa, o conteúdo precisa ser incluído manualmente no corpo do PR; a branch padrão não foi alterada nesta tarefa.

## Arquivos alterados nesta rodada
| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `.github/PULL_REQUEST_TEMPLATE.md` | Modificado | Adicionados campos de estado, branch/worktree, base e mudanças preexistentes; resumo explicita escopo | Cobrir as exigências de rastreabilidade do protocolo Axis |
| `docs/development/reports/AX-SETUP-004.md` | Modificado | Acrescentada esta revisão, incluindo a ressalva sobre a branch padrão | Preservar o histórico e registrar o comportamento do GitHub solicitado |

## Decisões técnicas e impactos

A conferência contra `AGENTS.md`, `DEVELOPMENT_WORKFLOW.md` e `reports/_TEMPLATE.md` identificou inicialmente os campos faltantes de branch/worktree, base, estado e alterações preexistentes; foram acrescentados ao template. A inclusão no corpo do PR será explícita porque a branch padrão ainda não contém o arquivo. A referência à issue segue informativa, sem fechamento automático.

`PROGRESS.md` foi conferido integralmente e preservado nesta rodada; sua entrada da AX-SETUP-004 permanece pronta para revisão. A alteração concorrente da AX-SETUP-002 continua sendo uma pendência de reconciliação desse arquivo compartilhado na integração.

## Validação e evidências
| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| Leitura integral de `.github/PULL_REQUEST_TEMPLATE.md`, `docs/development/PROGRESS.md` e deste relatório | Passou | Conferidos os três arquivos impactados; histórico da rodada 1 preservado |
| Comparação com `AGENTS.md`, `DEVELOPMENT_WORKFLOW.md` e `reports/_TEMPLATE.md` | Passou | Campos e seções mapeados ao protocolo obrigatório de rastreabilidade |
| `git status --short --branch`, `git diff` e `git diff --cached` antes da revisão | Passou | Branch exclusiva `feature/AX-SETUP-004-pr-template`; alterações limitadas aos arquivos desta tarefa |
| `git diff --check` e verificação PowerShell de whitespace nos três arquivos | Passou | Diff sem erros e nenhum espaço final no template, progresso ou relatório |
| Verificação PowerShell de headings/campos de rastreabilidade requeridos no template | Passou | Todos os 16 campos e seções esperados foram encontrados |
| Seleção automática do template pelo GitHub | Não verificada | O arquivo ainda não está na branch padrão; esta PR usará o conteúdo explicitamente no corpo |
| Build/testes da aplicação | Não executados | Alteração exclusivamente documental |

## Critérios de aceite
| Critério da issue | Situação | Evidência |
|---|---|---|
| Template reconhecido pelo GitHub | Atendido condicionalmente | Caminho convencional `.github/PULL_REQUEST_TEMPLATE.md`; o preenchimento automático depende de estar na branch padrão |
| Template consistente com a documentação do Axis | Atendido após a revisão | Campos cobrem identificação, base, estado, preexistência, alterações/motivos, validações, aceite, riscos e relatório |
| Relatório de execução gerado | Atendido | Este relatório preserva as duas rodadas |
| Nenhuma funcionalidade de negócio implementada | Atendido | Alterações somente documentais |

## Riscos, pendências e próxima etapa

Reconciliar a entrada compartilhada de `PROGRESS.md` com AX-SETUP-002 durante a integração. O preenchimento automático só passará a ocorrer quando o template estiver na branch padrão. Revisão humana da mudança pendente; não realizar merge, fechar a issue ou remover a worktree.

## Revisão humana

Pendente.

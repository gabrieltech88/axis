# AX-SETUP-001 — Configurar fluxo obrigatório de Git Worktrees

## Rodada 1 — 16/12/2026

- Issue: [#1](https://github.com/gabrieltech88/axis/issues/1)
- Branch/worktree: `feature/AX-SETUP-001-worktrees` em `axis-worktrees/AX-SETUP-001`
- Referência base (commit): `fd5ecc970b3622bc6262c38a6d12d96c46cfe417`
- Estado: pronta para revisão
- Mudanças preexistentes preservadas: nenhuma. A worktree estava limpa antes da edição.

## Objetivo e escopo

Tornar obrigatória a separação do trabalho por tarefa no Axis e conciliar o progresso com os IDs do backlog atual. A entrega se limita à documentação e às skills de planejamento e revisão.

## Implementado

Cada tarefa que altera arquivos usa uma branch e uma worktree próprias, com base em `origin/dev` atualizada e edições fora de `main` e `dev`. O fluxo cobre diretórios isolados, dependências resolvidas antes de execução paralela e coordenação de arquivos compartilhados. Código, testes aplicáveis e relatório seguem juntos no PR para `dev`. Ações administrativas sem edição podem dispensar worktree dedicada. A limpeza exige integração confirmada, verificação de arquivos pendentes e autorização humana.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `AGENTS.md` | Modificado | Regras obrigatórias de isolamento, entrega e autorização | Definir a regra canônica para agentes |
| `docs/development/DEVELOPMENT_WORKFLOW.md` | Modificado | Ciclo de vida da worktree, convenção de nomes, coordenação e PR para `dev` | Padronizar a execução e a integração |
| `docs/development/AGENT_SETUP.md` | Modificado | Comandos de criação, uso, listagem, conferência da base e remoção em PowerShell e Bash | Permitir aplicar o fluxo no Windows e Linux |
| `.agents/skills/axis-plan-task/SKILL.md` | Modificado | Verificações da base, do isolamento, das dependências e dos arquivos compartilhados | Identificar impedimentos antes de editar |
| `.agents/skills/axis-review-task/SKILL.md` | Modificado | Verificações de worktree, PR e pré-condições de remoção | Conferir a rastreabilidade na revisão |
| `docs/development/PROGRESS.md` | Modificado | Backlog atual, correspondências históricas e estado da tarefa | Conciliar IDs e preservar o histórico |
| `docs/development/reports/AX-SETUP-001.md` | Criado | Relatório da rodada conforme o modelo | Registrar evidências e pendências para revisão |

## Decisões técnicas e impactos

A convenção `feature/<ID>-<descricao-curta>` ou `fix/<ID>-<descricao-curta>` com diretório irmão `../axis-worktrees/<ID>` segue a estrutura da worktree fornecida. A integração para limpeza é confirmada pelo PR, o que cobre merge por squash. A remoção usa o comando do Git sem forçar e preserva a branch. O progresso relaciona IDs antigos e novos por escopo, com correspondências parciais quando uma entrega antiga foi dividida. A entrega é documental e preserva os controles de arquitetura, segurança e rastreabilidade.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `gh issue view 1 --repo gabrieltech88/axis` | Passou | Issue aberta, ID AX-SETUP-001, sem dependências |
| `gh issue list --repo gabrieltech88/axis --state all --limit 100 --json number,title,state,body` | Passou | IDs e escopos das issues #1 a #10 consultados para conciliar o progresso |
| `git ls-remote --heads origin dev` e `git rev-parse HEAD origin/dev` | Passou | A branch remota existe. HEAD e a referência local `origin/dev` coincidem com o commit remoto consultado |
| `git worktree list`, `git status --short --branch` e `git status --short --untracked-files=all --ignored` | Passou | Worktree exclusiva confirmada. Nenhuma mudança preexistente e arquivos finais atribuíveis à tarefa |
| `git diff --check` e inspeção do diff e do relatório novo | Passou | Sem erros de whitespace no diff. Alterações conferidas com a skill de revisão |
| Parser do PowerShell e `bash -n` | Passou | Sintaxe dos quatro blocos PowerShell e três blocos Bash validada no Windows |
| Execução completa dos exemplos de criação e remoção | Não executada | A worktree da tarefa já existia. Sua remoção depende de integração e autorização humana. Os exemplos Bash passaram por validação de sintaxe no Git Bash |
| Builds e testes da aplicação | Não executados | A tarefa altera somente Markdown e instruções dos agentes |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Atualizar os três documentos e as duas skills | Atendido | Arquivos e motivos registrados nesta rodada |
| Definir branch e worktree por tarefa a partir de `origin/dev`, com nomenclatura e comandos | Atendido | Fluxo e exemplos para Windows e Linux |
| Proibir implementação em `main` e `dev` e exigir autorização nas operações indicadas | Atendido | Regras em `AGENTS.md`, no fluxo e na revisão |
| Documentar dependências, sobreposição de arquivos, exceções e revisão humana | Atendido | Fluxo e skills. A entrega reúne alterações, testes aplicáveis e relatório no mesmo PR |
| Conciliar progresso e IDs históricos | Atendido | Backlog atual e plano inicial preservado em `PROGRESS.md` |

## Riscos, pendências e próxima etapa

O estado da worktree deve ser conferido novamente perto da remoção. Qualquer sobreposição futura em `PROGRESS.md` deve ser conciliada na integração. A entrega aguarda revisão humana. A worktree permanece disponível e a issue está aberta. Nenhum commit, push, merge ou fechamento de issue foi realizado.

## Revisão humana

Pendente.

## Rodada 2 — 16/12/2026

- Issue: [#1](https://github.com/gabrieltech88/axis/issues/1)
- Branch/worktree: `feature/AX-SETUP-001-worktrees` em `axis-worktrees/AX-SETUP-001`
- Referência base (commit): `fd5ecc970b3622bc6262c38a6d12d96c46cfe417`
- Estado: pronta para revisão humana
- Mudanças preexistentes preservadas: os sete arquivos da rodada anterior foram conferidos. Somente este relatório recebeu uma nova rodada.

### Objetivo e escopo

Revisar integralmente a entrega documental, conferir o backlog com o GitHub e exercitar a criação e a remoção de uma worktree em uma cópia isolada.

### Achados

- Sem achados bloqueantes na implementação. Os documentos e as skills concordam sobre isolamento, base, dependências, arquivos compartilhados, entrega e limpeza. A comparação com a base confirmou a preservação das instruções anteriores de arquitetura, segurança, validação, rastreabilidade e aprovação. A regra anterior que permitia branch ou worktree foi substituída pelo requisito de usar ambas.
- Pendência de publicação preexistente em `docs/development/DEVELOPMENT_WORKFLOW.md`, seção GitHub. O fluxo cita `.github/PULL_REQUEST_TEMPLATE.md`, ausente na árvore e no histórico local. As branches remotas `main` e `dev` apontam para a mesma árvore verificada. A API retornou 404 nas consultas ao diretório `.github` do Axis e ao repositório de configuração do proprietário. O template foi solicitado para a abertura do PR, então a alternativa de usar um corpo equivalente foi encaminhada ao responsável.

### Arquivos alterados nesta rodada

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `docs/development/reports/AX-SETUP-001.md` | Modificado | Acrescentada a revisão final | Preservar a rodada anterior e registrar as verificações práticas |

### Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `git status --short --branch`, `git diff` e leitura integral do relatório novo | Passou | Sete arquivos da tarefa conferidos contra a base, incluindo o arquivo ainda não rastreado |
| `git diff --check` e verificação de whitespace do relatório novo | Passou | Diff e relatório sem erros de whitespace |
| `gh issue list --repo gabrieltech88/axis --state all --limit 100 --json number,title,state` | Passou | Comparação automatizada confirmou os dez IDs, números e links. As dez issues estavam abertas |
| `git show HEAD:docs/development/PROGRESS.md` e comparação com a seção histórica | Passou | Plano inicial, estados e observação de rodapé preservados |
| `git clone --no-local --branch dev --single-branch`, `git fetch origin` e `git worktree add -b` | Passou | Clone temporário com a `dev` local como origem. Branch exclusiva criada em `axis-worktrees/AX-SETUP-001` no commit de `origin/dev` do clone |
| `git worktree list`, `git status --short --untracked-files=all --ignored` e `git worktree remove` | Passou | Worktree listada e limpa, removida sem forçar. A branch de teste permaneceu na cópia até a limpeza do diretório temporário |
| Comparação de refs, lista de worktrees e estado antes e depois do teste | Passou | Nenhuma diferença no repositório original causada pelo ensaio |
| Builds e testes da aplicação | Não executados | Revisão de documentação e do fluxo Git |

### Critérios de aceite e revisão humana

Os critérios documentais da issue continuam atendidos. A validação prática complementa a verificação de sintaxe da rodada anterior. A aprovação da tarefa e a integração seguem pendentes de revisão humana. A worktree da tarefa permanece disponível.

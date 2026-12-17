# AX-SETUP-003 — Configurar branches e proteções do repositório

## Rodada 1 — 17/12/2026

- Issue: [#3](https://github.com/gabrieltech88/axis/issues/3)
- Branch/worktree: `feature/AX-SETUP-003-branch-protection`, checkout principal, sem worktree adicional (exceção autorizada para desenvolvimento manual).
- Referência base (commit): `771a594` (`dev`, última sincronização informada).
- Estado: pronta para revisão.
- Mudanças preexistentes preservadas: a última verificação informada da `dev` indicou diretório limpo; confirmar novamente antes do commit.

## Objetivo e escopo
Estabelecer a integração por Pull Requests na `dev`, proteger `main` e `dev` contra alterações diretas indevidas e definir regras compatíveis com o desenvolvimento individual. Dependências AX-SETUP-001 e AX-SETUP-002 integradas pelos PRs #11 e #14. Sem implementação funcional, financeiro, IXC, Litex ou acesso à produção.

## Implementado
Ruleset `Protected Branches` (ID `29820965`), configurado manualmente no GitHub pelo responsável. As consultas à API confirmaram regras aplicadas a `main` e `dev`: proteção contra exclusão, bloqueio de alterações non-fast-forward, PR obrigatório e resolução de discussões. Configuração de revisão com zero aprovações obrigatórias e métodos permitidos `merge` e `squash`. A `dev` permanece base de integração; `main` é destinada a versões estáveis. O administrador optou por manter o bypass limitado a Pull Requests (configuração informada na interface, não verificada pela consulta de regras efetivas).

## Arquivos alterados
| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `docs/development/reports/AX-SETUP-003.md` | Criado | Registro da configuração, evidências e limitações | Rastreabilidade da entrega |
| `docs/development/PROGRESS.md` | Modificação prevista nesta entrega | Registro da AX-SETUP-003 como pronta para revisão | Acompanhar andamento sem alterar outras tarefas |

A configuração remota do Ruleset não corresponde a uma alteração em arquivo do repositório. Confirmar a atualização de PROGRESS e o diff antes do commit.

## Decisões técnicas e impactos
- Integração via PR para `dev`; Squash Merge preferencial, Merge Commit também permitido. Rebase não consta entre os métodos permitidos pelo Ruleset.
- Zero aprovações obrigatórias evita bloquear o desenvolvimento individual; a revisão humana permanece obrigatória pelo processo.
- Bypass administrativo limitado a PRs, por escolha do responsável. Não representa uma proteção absoluta contra exceções administrativas.
- Checks obrigatórios de CI ficam para AX-FOUND-006 (issue #9), após criação e validação dos workflows. Não foram exigidos checks inexistentes.
- Não foi realizada alteração da branch padrão nesta tarefa. A base de integração acordada é `dev`.

## Validação e evidências
| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `git switch dev` | Passou | Branch `dev` selecionada e sincronizada com `origin/dev`. |
| `git pull --ff-only origin dev` | Passou | `Already up to date.` |
| `git switch -c feature/AX-SETUP-003-branch-protection` | Passou | Branch de tarefa criada. |
| `gh issue view 3` | Passou | Issue aberta, dependências e cinco critérios de aceite consultados. |
| `gh api repos/gabrieltech88/axis/rules/branches/main` | Passou | Ruleset 29820965: `deletion`, `non_fast_forward`, `pull_request`. |
| `gh api repos/gabrieltech88/axis/rules/branches/dev` | Passou | Mesmas três regras e parâmetros que `main`. |
| Consulta inicial às regras | Sem regras retornadas | Retorno inicial `[]`; consultas posteriores confirmaram as regras efetivas. Causa do retorno inicial não verificada. |
| Push direto, force push ou tentativa de exclusão | Não executado | Evitar mudanças indevidas e testes destrutivos nas branches permanentes. |
| Build/testes da aplicação | Não executado | Escopo administrativo e documental. |
| `git diff --check` e revisão do diff da entrega | Pendente | Executar localmente após salvar o relatório e atualizar PROGRESS. |

## Critérios de aceite
| Critério da issue | Situação | Evidência |
|---|---|---|
| Verificar main/dev e configurar dev como base de integração, mediante autorização | Atendido | Branches existentes, `dev` sincronizada, PRs anteriores integrados em `dev` e regras aplicadas às duas. |
| Definir squash merge e regras de PR/revisão compatíveis com a conta e a equipe | Atendido | API indica métodos `merge` e `squash`, zero aprovações obrigatórias e resolução de discussões. |
| Verificar suporte a proteções/rulesets no plano atual; registrar alternativas caso indisponíveis | Atendido | A API retornou regras efetivamente aplicadas a ambas as branches; alternativa não necessária. |
| Planejar checks obrigatórios a habilitar após AX-FOUND-006; não exigir checks inexistentes | Atendido | Checks não configurados neste Ruleset; exigência futura vinculada à issue #9. |
| Não alterar configurações remotas sem aprovação humana específica | Atendido | Configuração realizada manualmente pelo próprio responsável pelo repositório. |

## Riscos, pendências e próxima etapa
- Confirmar configuração de bypass, caso desejado, consultando o detalhe do Ruleset pelo ID.
- Conferir referência base, atualizar PROGRESS, validar diff e submeter a entrega à revisão humana antes de integrar.
- Habilitar checks obrigatórios após AX-FOUND-006, verificando que os workflows executam nos PRs para `dev` e `main`.
- Próxima tarefa após integração e encerramento: AX-FOUND-001 (issue #4), fundação da solução .NET.

## Revisão humana
Pendente de revisão final da entrega documental e do Pull Request. Não registrar aprovação antes da decisão do responsável.

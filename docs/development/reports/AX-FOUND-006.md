# AX-FOUND-006 — CI e validação de Pull Requests

## Rodada 1 — 18/12/2026

- Issue [#9](https://github.com/gabrieltech88/axis/issues/9)
- Branch `feature/M1-technical-foundation` na worktree `axis-worktrees/M1-technical-foundation`
- Base `origin/dev` em `5f1b0cf46ce29653457914c6579ba5ad98c3a6fc`
- Estado local pronto para revisão. Execução hospedada pendente de publicação.
- Preservadas as mudanças de AX-FOUND-003 a AX-FOUND-005 e a implementação inicial da CI.

## Objetivo e escopo

Automatizar as verificações de PR e da fundação da M1. A entrega consolidada das issues #6 a #10 tem destino `dev`.

## Implementado

O workflow verifica a solução .NET com PostgreSQL/PostGIS via Testcontainers, o frontend instalado pelo lockfile e o build/subida das imagens Compose. O check do proxy cobre `/health` e a resposta HTML dos quatro pontos de entrada. O gate valida todos os Task IDs declarados, exige os relatórios no diff do PR e roda novamente quando a descrição é editada. O template mantém compatibilidade com um único Task ID e com o fallback `GH-<número>`.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `.github/workflows/ci.yml` | concluído a partir do rascunho | Gatilho de edição, checkout sem persistência de credenciais, Actions fixadas por SHA, job Compose com build, subida, smoke e limpeza | Executar e proteger as verificações da M1. |
| `.github/scripts/validate_pr_report.py` | concluído a partir do rascunho | Lê todos os Task IDs, rejeita valores inválidos e valida cada relatório | Rastrear as cinco tarefas de um PR. |
| `.github/scripts/test_validate_pr_report.py` | ampliado a partir do rascunho | Cobre PR múltiplo, fallback, ID inválido e relatório secundário ausente | Evitar regressões no gate. |
| `.github/PULL_REQUEST_TEMPLATE.md` | modificado | Orienta campos repetidos e fallback por issue | Alinhar o corpo do PR com o gate. |
| `.gitignore` | modificado | Ignora cache Python | Evitar incluir um `.pyc` encontrado na auditoria. |
| `.dockerignore` | modificado | Exclui cache Python | Manter artefatos locais fora do contexto de build. |
| `docs/development/CI.md` | concluído a partir do rascunho | Documenta jobs, rastreabilidade e proteção | Orientar execução e revisão. |
| `docs/development/DEVELOPMENT_WORKFLOW.md` | modificado | Aponta o fluxo de PR para a documentação da CI | Corrigir a referência anterior à configuração futura. |
| `docs/development/PROGRESS.md` | modificado | Registra a entrega local da CI | Acompanhar revisão e execução remota. |
| `docs/development/reports/AX-FOUND-006.md` | criado | Registra esta rodada | Rastrear a issue #9. |

## Decisões técnicas e impactos

PRs contra `main` e `dev` validam o código com `contents: read`. O corpo do PR entra como dado em uma variável de ambiente. O workflow usa Actions oficiais fixadas nos SHAs das respectivas tags v4 verificadas no repositório de origem. O banco e as imagens da CI são descartáveis e usam valores locais fictícios. A exceção de setup se aplica a ações administrativas sem alterações de arquivo, conforme o fluxo já aprovado.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência |
|---|---|---|
| `python -B .github/scripts/test_validate_pr_report.py` | passou | 11 testes. |
| `python -B .github/scripts/validate_pr_report.py`, com base pai do PR #19 e cabeça `5f1b0cf` | passou | Aceitou AX-FOUND-002 e rejeitou um segundo relatório ausente no diff. |
| `actionlint .github/workflows/ci.yml` | passou | actionlint 1.7.12. A primeira chamada usou uma opção de cor inválida e foi corrigida. |
| Jobs reproduzidos localmente | passou | Restore, build, testes .NET e frontend, build/subida Compose e smoke conforme [AX-FOUND-007](AX-FOUND-007.md). |
| GitHub Actions e regras de proteção | pendente | A publicação e a configuração remota aguardam autorização. |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Configurar CI .NET, frontend e validações pertinentes | atendido localmente | Jobs definidos e verificações locais registradas. |
| Exigir relatório e documentar exceção administrativa | atendido | Gate, testes e documentação. |
| Definir checks estáveis e preservar proteções remotas | atendido localmente | Jobs `PR report`, `.NET`, `Frontend` e `Compose`. Nenhuma alteração remota. |
| Documentar a estratégia de entrega | atendido | CI documentada, com execução hospedada pendente. |

## Riscos, pendências e próxima etapa

Os checks ainda não rodaram no runner hospedado. A flag Linux `playwright install --with-deps` fica para essa execução. O gate valida os IDs declarados e a existência dos arquivos. A revisão humana confere a cobertura do escopo e alterações ao workflow ou ao próprio gate.

## Revisão humana

Pendente.

## Rodada 2 — revisão técnica final

- Foram conferidos permissões de leitura, gatilhos de PR, passagem do corpo por variável de ambiente, checkout sem persistência de credenciais e referências imutáveis. As versões atualizadas das Actions oficiais usam Node 24 e foram verificadas nos repositórios de origem.
- `actionlint` e os 11 testes do gate passaram. O gate é executado para todos os cinco Task IDs do corpo consolidado. O CI de Compose valida a configuração, o build das imagens, a saúde dos serviços e o proxy com credenciais fictícias.
- A execução hospedada do PR é a referência para o resultado final de cada job. A adoção de status checks obrigatórios depende de ação humana posterior.

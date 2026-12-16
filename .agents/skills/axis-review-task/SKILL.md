---
name: axis-review-task
description: Revisar uma mudança Axis e fechar cada tarefa com relatório obrigatório, evidências de teste e rastreabilidade.
---

Leia AGENTS.md, DEVELOPMENT_WORKFLOW.md e o modelo `docs/development/reports/_TEMPLATE.md`. Inspecione critérios, git status e diff (incluindo arquivos novos), distinguindo mudanças preexistentes. Priorize violações de autorização, concorrência, falhas, contratos e regressões. Registre achados por gravidade e localização. Para cada arquivo alterado pela tarefa, registre alteração e motivo. Confirme comandos efetivamente executados, resultados e verificações não realizadas. Salve ou acrescente a rodada ao relatório da tarefa e atualize PROGRESS quando autorizada a escrita; em revisão somente leitura entregue no chat. Nunca declare aprovação humana, encerre issue ou faça merge por conta própria.

Confira a branch e a worktree exclusivas, o diretório usado e a referência `origin/dev` na criação da branch. Verifique que a implementação ocorreu fora de `main` e `dev`, que as dependências foram resolvidas antes da execução paralela e que conflitos em arquivos compartilhados foram tratados ou registrados para integração. A exceção de worktree dedicada vale para ações administrativas sem alteração de arquivos.

Confira que código, testes aplicáveis e relatório compõem a mesma entrega para um único PR com base em `dev`. Mantenha a worktree durante a revisão. A remoção exige confirmação da integração, verificação de alterações pendentes (inclusive arquivos não rastreados e ignorados) e autorização humana. Commit, push e merge também exigem autorização.

---
name: axis-plan-task
description: Planejar uma tarefa Axis antes de implementar; delimitar regras, dependências e critérios de aceite.
---

Leia as fontes atuais e o progresso. Verifique git status. Liste objetivo, escopo, fora de escopo, arquivos prováveis, testes e riscos. Identifique pendências bloqueantes. Não edite durante uma tarefa de planejamento puro.

Para tarefas que alterem arquivos, confirme uma worktree e uma branch exclusivas para o ID. Planeje novas branches a partir de `origin/dev` atualizada e registre a base efetiva antes de editar. Se a branch remota `dev` estiver ausente, solicite sua criação. Reserve o diretório da tarefa para o agente e confirme que a implementação ocorre fora de `main` e `dev`. Planejamento somente leitura e outras ações administrativas sem alteração de arquivos podem dispensar worktree dedicada.

Confirme dependências resolvidas antes de planejar execução paralela. Compare os arquivos previstos com os de tarefas ativas, incluindo `PROGRESS.md`, e combine a ordem de edição ou integração em caso de sobreposição. Planeje um único PR com código, testes aplicáveis e relatório.

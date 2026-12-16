# Fluxo de desenvolvimento supervisionado
Uma tarefa pequena por branch ou worktree. Antes de editar: ler AGENTS.md, documentos relevantes, git status; registrar objetivo, escopo, critérios de aceite, dependências e riscos. Se houver regra de negócio pendente que impeça a tarefa, parar nesse ponto e apresentar opções. Não resolver por suposição.

Durante: implementar o menor incremento coerente, escrever testes, verificar diff e alterações não relacionadas. Após: executar build/testes pertinentes, informar comandos e resultados reais, documentar decisões, atualizar PROGRESS e registrar relatório de execução. Revisão humana antes do merge. Não fazer push, merge, deploy ou alterações irreversíveis sem autorização. Branches propostas para adoção: main, dev, feature/*, fix/*, release/*, hotfix/*; PR com squash, CI obrigatório e CODEOWNERS quando configurados. Configurar regras reais no GitHub, não presumir que arquivos locais as ativem.

## Relatório obrigatório
Antes de devolver uma tarefa de implementação, correção, configuração ou documentação, o agente deve registrar o resultado real, mesmo parcial ou bloqueado. Use `docs/development/reports/_TEMPLATE.md`.

O arquivo de relatório será `docs/development/reports/<ID>.md`, usando o ID AX definido para a tarefa ou `GH-<numero>` se houver apenas uma issue. Se uma tarefa for revisada ou corrigida posteriormente, acrescente a nova rodada ao mesmo relatório, sem apagar o histórico. O relatório e PROGRESS devem ser atualizados como parte da entrega. Em trabalho paralelo, preserve alterações de terceiros e indique eventual atualização de PROGRESS que precise ser consolidada na integração.

Antes da edição, registre branch, referência base e mudanças existentes. Ao final, examine o diff (incluindo arquivos novos não rastreados) e liste somente mudanças atribuíveis à tarefa, explicando o motivo de cada arquivo. Registre também as alterações de documentação de encerramento. Não copie segredos, credenciais, dados reais de clientes ou logs sensíveis.

Estados: pendente, em andamento, pronta para revisão, parcial, bloqueada, aprovada. Somente a revisão humana autoriza marcar como aprovada. Uma tarefa que não atingiu todos os critérios não está pronta para revisão como concluída. Para tarefas consultivas ou de planejamento sem permissão de edição, entregue o relatório no chat e não escreva arquivos.

A resposta final do agente deve incluir resumo, arquivos e motivos, decisões, resultados de verificações, critérios atendidos/não atendidos, riscos, pendências e caminho do relatório persistido (se autorizado).

## GitHub
Cada issue deverá identificar escopo, fora de escopo, dependências, critérios de aceite e validações. Quando houver PR, use `.github/PULL_REQUEST_TEMPLATE.md`, incluindo a referência da issue e o relatório. Não encerre issues, publique comentários, faça push ou merge sem autorização humana. O relatório é requisito do fluxo; a imposição automática no CI depende de configuração posterior.

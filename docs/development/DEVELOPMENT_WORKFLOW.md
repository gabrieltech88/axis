# Fluxo de desenvolvimento supervisionado
Antes de editar: ler AGENTS.md e os documentos relevantes, verificar `git status` e registrar objetivo, escopo, critérios de aceite, dependências e riscos. Se houver regra de negócio pendente que impeça a tarefa, parar nesse ponto e apresentar opções. Não resolver por suposição.

Durante: implementar o menor incremento coerente, escrever testes, verificar diff e alterações não relacionadas. Após: executar build/testes pertinentes, informar comandos e resultados reais, documentar decisões, atualizar PROGRESS e registrar relatório de execução. Revisão humana antes do merge. Não fazer commit, push, merge, deploy ou alterações irreversíveis sem autorização. Branches propostas para adoção: main, dev, feature/*, fix/*, release/*, hotfix/*; PR com squash, CI obrigatório e CODEOWNERS quando configurados. Configurar regras reais no GitHub, não presumir que arquivos locais as ativem.

## Git Worktrees

1. Confirme que as dependências da tarefa foram resolvidas. Atualize a referência remota com `git fetch origin` e crie a branch a partir de `origin/dev`. Se a atualização falhar, resolva a falha antes de criar a branch. Se `dev` não existir no remoto, solicite sua criação.
2. Use uma branch e uma worktree exclusivas por tarefa que altere arquivos. Adote `feature/<ID>-<descricao-curta>` ou `fix/<ID>-<descricao-curta>` e o diretório irmão `../axis-worktrees/<ID>` a partir do checkout principal. Confira worktrees existentes antes de criar outra. É proibido implementar diretamente em `main` ou `dev`.
3. Abra o terminal e o agente no diretório da tarefa. Rode ferramentas, testes e builds nessa worktree. Reserve diretórios e, quando aplicável, portas e volumes distintos para execuções paralelas. Ações administrativas que não alterem arquivos do repositório, como consultar issues, podem dispensar worktree dedicada.
4. Execute tarefas em paralelo somente quando suas dependências estiverem resolvidas. Antes da edição, compare os arquivos previstos com os de tarefas ativas. Coordene mudanças em arquivos compartilhados, como `PROGRESS.md`, contratos, manifests, lockfiles e migrations. Se houver sobreposição, combine a ordem de edição ou integração e registre no relatório qualquer atualização de progresso pendente para integração.
5. Inclua as alterações da tarefa, o código, os testes aplicáveis e o relatório em um único PR com base em `dev`. Se a base avançar, atualize a referência remota, confira o impacto na branch e alinhe com o responsável a integração da base quando necessária. Resolva conflitos na worktree da tarefa e repita as verificações afetadas.
6. Mantenha a worktree até confirmar a integração pelo PR, inclusive se o merge tiver sido por squash. Antes de remover, confira o estado da worktree, inclusive arquivos não rastreados e ignorados, e resolva qualquer alteração que ainda precise ser preservada. Obtenha autorização humana e use `git worktree remove` sem forçar a remoção.

Veja os comandos para Windows e Linux em [Ambiente agêntico](AGENT_SETUP.md).

## Relatório obrigatório
Antes de devolver uma tarefa de implementação, correção, configuração ou documentação, o agente deve registrar o resultado real, mesmo parcial ou bloqueado. Use `docs/development/reports/_TEMPLATE.md`.

O arquivo de relatório será `docs/development/reports/<ID>.md`, usando o ID AX definido para a tarefa ou `GH-<numero>` se houver apenas uma issue. Se uma tarefa for revisada ou corrigida posteriormente, acrescente a nova rodada ao mesmo relatório, sem apagar o histórico. O relatório e PROGRESS devem ser atualizados como parte da entrega. Em trabalho paralelo, preserve alterações de terceiros e indique eventual atualização de PROGRESS que precise ser consolidada na integração.

Antes da edição, registre branch, referência base e mudanças existentes. Ao final, examine o diff (incluindo arquivos novos não rastreados) e liste somente mudanças atribuíveis à tarefa, explicando o motivo de cada arquivo. Registre também as alterações de documentação de encerramento. Não copie segredos, credenciais, dados reais de clientes ou logs sensíveis.

Estados: pendente, em andamento, pronta para revisão, parcial, bloqueada, aprovada. Somente a revisão humana autoriza marcar como aprovada. Uma tarefa que não atingiu todos os critérios não está pronta para revisão como concluída. Para tarefas consultivas ou de planejamento sem permissão de edição, entregue o relatório no chat e não escreva arquivos.

A resposta final do agente deve incluir resumo, arquivos e motivos, decisões, resultados de verificações, critérios atendidos/não atendidos, riscos, pendências e caminho do relatório persistido (se autorizado).

## GitHub
Cada issue deverá identificar escopo, fora de escopo, dependências, critérios de aceite e validações. Quando houver PR, use `.github/PULL_REQUEST_TEMPLATE.md`, incluindo a referência da issue e o relatório. Não encerre issues, publique comentários, faça push ou merge sem autorização humana. O relatório é requisito do fluxo. Veja [CI e validação de Pull Requests](CI.md) para a validação automática e a configuração dos checks após a publicação.

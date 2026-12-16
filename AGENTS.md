# Axis — instruções obrigatórias aos agentes
Axis é uma plataforma de gestão de redes neutras FTTH. Antes de trabalhar, leia `docs/requirements/MVP.md`, `docs/architecture/ARCHITECTURE.md`, `docs/architecture/STACK.md`, `docs/development/DEVELOPMENT_WORKFLOW.md` e `docs/development/PROGRESS.md`; consulte `docs/requirements/REQUIREMENTS.md` nas seções afetadas. Para frontend, leia `docs/design-system/DESIGN_SYSTEM.md`. Arquivos de `docs/history/` são históricos, nunca prevalecem sobre decisões atuais.

## Regras de execução
- Uma tarefa delimitada por vez; planejar antes de editar; não expandir escopo. Não inventar requisitos. Identificar pontos pendentes que bloqueiem a tarefa.
- Respeitar módulos, isolamento empresarial, stack aprovada e três portais. Backend/API juntos; Worker separado; Agent privado. Financeiro e IXC são posteriores; ordens de serviço fora do produto.
- Validar autorização no backend, concorrência e falhas; dados fictícios por padrão. Não usar credenciais ou sistemas reais, não executar deploy, push ou merge sem autorização. Não desabilitar testes ou controles para obter build verde.
- Verificar `git status` antes de editar; preservar mudanças existentes. Não alterar outras worktrees. Executar verificações relevantes; se impossíveis, informar.
- Para cada tarefa que altere arquivos do repositório, use uma worktree isolada e uma branch exclusiva, criada a partir de `origin/dev` atualizada. É proibido implementar diretamente em `main` ou `dev`. Execute comandos e edições no diretório da tarefa, sem compartilhar a worktree com outro agente. Ações administrativas sem alteração de arquivos do repositório podem dispensar worktree dedicada.
- Só execute tarefas em paralelo quando suas dependências estiverem resolvidas. Identifique conflitos em arquivos compartilhados antes de editar e coordene a ordem de integração.
- Reúna as alterações da tarefa, o código, os testes aplicáveis e o relatório no mesmo Pull Request. Só remova a worktree após confirmar a integração, verificar que não há alterações pendentes e obter autorização humana. Consulte `docs/development/DEVELOPMENT_WORKFLOW.md` e `docs/development/AGENT_SETUP.md`.
- Ao terminar qualquer tarefa autorizada de implementação, correção, configuração ou documentação, mesmo parcial ou bloqueada, seguir o protocolo obrigatório abaixo. A aprovação humana encerra a etapa.

Use skills `axis-plan-task`, `axis-backend`, `axis-frontend` e `axis-review-task` quando pertinentes. Leia `docs/development/CODING_STANDARDS.md`. Não tratar referências visuais ou documentos antigos como autorização de novas funcionalidades.

## Protocolo obrigatório de encerramento de tarefa
- Vincule a tarefa ao ID AX explícito ou, na ausência dele, ao número da issue GitHub (`GH-<numero>`). Não invente IDs nem inicie a próxima tarefa automaticamente.
- Inspecione o diff e o estado do Git, distinguindo mudanças desta tarefa das alterações preexistentes. Liste cada arquivo criado, modificado, removido ou renomeado, com resumo da alteração e motivo.
- Execute as verificações pertinentes e registre os comandos, resultados reais, falhas e verificações não executadas com motivo. Nunca declare testes aprovados sem evidência.
- Salve o relatório em `docs/development/reports/<ID>.md` usando `_TEMPLATE.md`; preserve o histórico de revisões da mesma tarefa. Atualize `docs/development/PROGRESS.md` sem marcar uma tarefa como aprovada por conta própria. Em worktrees concorrentes, não sobrescreva o progresso de outro agente; indique a atualização pendente para integração.
- Entregue também no chat um resumo, os arquivos e respectivos motivos, resultados, decisões, pendências e o caminho do relatório. Mesmo em tarefas exclusivamente consultivas (sem autorização de escrita), forneça relatório no chat e indique que nenhum arquivo foi criado.
- Use `axis-review-task` para conferência final. Um relatório não substitui testes nem revisão humana. Não faça commit, push, merge, deploy, publicação de comentários ou encerramento de issues sem autorização.

# Axis — instruções obrigatórias aos agentes
Axis é uma plataforma de gestão de redes neutras FTTH. Antes de trabalhar, leia `docs/requirements/MVP.md`, `docs/architecture/ARCHITECTURE.md`, `docs/architecture/STACK.md`, `docs/development/DEVELOPMENT_WORKFLOW.md` e `docs/development/PROGRESS.md`; consulte `docs/requirements/REQUIREMENTS.md` nas seções afetadas. Para frontend, leia `docs/design-system/DESIGN_SYSTEM.md`. Arquivos de `docs/history/` são históricos, nunca prevalecem sobre decisões atuais.

## Regras de execução
- Uma tarefa delimitada por vez; planejar antes de editar; não expandir escopo. Não inventar requisitos. Identificar pontos pendentes que bloqueiem a tarefa.
- Respeitar módulos, isolamento empresarial, stack aprovada e três portais. Backend/API juntos; Worker separado; Agent privado. Financeiro e IXC são posteriores; ordens de serviço fora do produto.
- Validar autorização no backend, concorrência e falhas; dados fictícios por padrão. Não usar credenciais ou sistemas reais, não executar deploy, push ou merge sem autorização. Não desabilitar testes ou controles para obter build verde.
- Verificar `git status` antes de editar; preservar mudanças existentes. Não alterar outras worktrees. Executar verificações relevantes; se impossíveis, informar.
- Ao terminar, atualizar PROGRESS e gerar relatório com lista exata de arquivos, decisões, comandos/resultados, critérios de aceite e pendências. Seguir modelo em DEVELOPMENT_WORKFLOW.md. A aprovação humana encerra a etapa.

Use skills `axis-plan-task`, `axis-backend`, `axis-frontend` e `axis-review-task` quando pertinentes. Leia `docs/development/CODING_STANDARDS.md`. Não tratar referências visuais ou documentos antigos como autorização de novas funcionalidades.

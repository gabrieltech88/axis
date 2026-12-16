# Fluxo de desenvolvimento supervisionado
Uma tarefa pequena por branch ou worktree. Antes de editar: ler AGENTS.md, documentos relevantes, git status; registrar objetivo, escopo, critérios de aceite, dependências e riscos. Se houver regra de negócio pendente que impeça a tarefa, parar nesse ponto e apresentar opções. Não resolver por suposição.

Durante: implementar o menor incremento coerente, escrever testes, verificar diff e alterações não relacionadas. Após: executar build/testes pertinentes, informar comandos e resultados reais, documentar decisões, atualizar PROGRESS e registrar relatório de execução. Revisão humana antes do merge. Não fazer push, merge, deploy ou alterações irreversíveis sem autorização. Branches propostas para adoção: main, dev, feature/*, fix/*, release/*, hotfix/*; PR com squash, CI obrigatório e CODEOWNERS quando configurados. Configurar regras reais no GitHub, não presumir que arquivos locais as ativem.

## Relatório obrigatório
```markdown
# AX-XXX — Título
- Status: concluída / parcial / bloqueada
- Escopo e critérios de aceite:
- Implementado:
- Arquivos criados:
- Arquivos modificados/removidos:
- Decisões e justificativas:
- Comandos e resultados de build/testes:
- Critérios atendidos / não atendidos:
- Riscos, pendências e próxima etapa:
```
Salvar em `docs/development/reports/AX-XXX.md` e atualizar PROGRESS. Não misturar mudanças de tarefas em paralelo. Um agente implementa; outro revisa se disponível; humano decide.

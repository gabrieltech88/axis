# Progresso do Axis

18/12/2026 — Revisão técnica final da M1 realizada na worktree existente. As cinco tarefas compõem um PR para a `dev`, com publicação autorizada pelo responsável. A avaliação humana permanece pendente. Veja [a revisão e o rascunho do PR](reports/AX-FOUND-007.md).

18/12/2026 — AX-FOUND-002 integrada à dev pelo PR #19 (5f1b0cf); issue #5 encerrada. Na M1, a estratégia de persistência foi definida com AxisDbContext compartilhado, migrations centralizadas e schemas por módulo conforme a necessidade. As decisões e as validações permanecem nos relatórios da milestone.

18/12/2026 — AX-FOUND-006 está em andamento na worktree/branch local autorizada da M1. Escopo: CI de PR para `main`/`dev` e push em `dev`, validação do relatório pelo Task ID e documentação de status checks; nenhuma regra remota será alterada. AX-FOUND-007 permanece dependente desta tarefa.

18/12/2026 — AX-FOUND-005 está implementada e pronta para revisão no branch local da M1. Testes .NET (3/3), Vitest (3/3), Playwright (4/4), ESLint, typecheck e build frontend passaram. O teste de navegação expôs divergência entre a rota `/` e o seletor de portais documentado; a rota foi corrigida para renderizar o seletor. AX-FOUND-006 é a próxima tarefa autorizada; AX-FOUND-007 depende da conclusão dela.

18/12/2026 — Conferência técnica de AX-FOUND-005 concluída sem achados adicionais de gravidade alta ou média; aprovação humana continua pendente.

18/12/2026 — Execução autorizada da milestone M1 nas issues #6–#10, em uma worktree/branch local única conforme decisão do responsável. AX-FOUND-003 está implementada e pronta para revisão: `AxisDbContext` compartilhado, configuração PostgreSQL/PostGIS, migration explícita para PostGIS e decisão de arquitetura documentada. A conectividade e a extensão foram verificadas em container local descartável. AX-FOUND-004 e AX-FOUND-005 são as próximas tarefas; AX-FOUND-006 e AX-FOUND-007 dependem delas. Nenhuma publicação, commit ou integração foi realizada.

18/12/2026 — AX-FOUND-004 está implementada e pronta para revisão no mesmo branch local da M1. API, Worker, SPA, PostgreSQL/PostGIS e Nginx foram construídos e iniciados por Compose; health checks, proxy, fallback SPA e conectividade com o banco foram verificados. AX-FOUND-005 é a próxima tarefa; AX-FOUND-006 e AX-FOUND-007 seguem dependentes.

16/12/2026 — Concepção, MVP, módulos, arquitetura macro, stack e arquitetura interna aprovados conceitualmente. Bootstrap documental preparado. Naquele momento, o pacote documental ainda não incluía código de produção, CI ou integrações.

17/12/2026 — Repositório remoto, GitHub Projects, rastreabilidade, ambiente local, fluxo de Worktrees, template de PR e proteções das branches configurados. A fundação .NET foi implementada, validada e integrada à `dev` pelo PR #17 (`9ad7099`). O desenvolvimento atual é manual, com uma branch por tarefa e sem Worktree adicional; o fluxo de Worktrees permanece previsto para o desenvolvimento agêntico.

17/12/2026 — O PR #16 foi integrado por engano à `main` e revertido pelo PR #18 (`5147aea`); a comparação com `fd5ecc9` confirmou a restauração do conteúdo anterior. A implementação .NET permaneceu preservada na `dev`. A fundação React (AX-FOUND-002) foi implementada na branch exclusiva, com instalação por lockfile, lint, typecheck, build e navegação verificados conforme evidências e confirmação do responsável. Entrega pronta para revisão humana, ainda sem integração.

## Backlog atual no GitHub

| ID | Issue | Entrega | Estado | Correspondência com o plano inicial |
|---|---|---|---|---|
| AX-SETUP-001 | [#1](https://github.com/gabrieltech88/axis/issues/1) | Fluxo obrigatório de Git Worktrees | Concluída — integrada à `dev` ([relatório](reports/AX-SETUP-001.md)) | AX-001, instruções dos agentes |
| AX-SETUP-002 | [#2](https://github.com/gabrieltech88/axis/issues/2) | Validar ambiente local, skills e MCPs | Concluída — integrada à `dev`, com ressalva sobre o Playwright MCP no CLI ([relatório](reports/AX-SETUP-002.md)) | AX-000 e parte de AX-001, ferramentas e instruções |
| AX-SETUP-003 | [#3](https://github.com/gabrieltech88/axis/issues/3) | Configurar branches e proteções | Concluída — integrada à `dev` pelo PR #15, proteções validadas ([relatório](reports/AX-SETUP-003.md)) | AX-001, branches e proteções |
| AX-FOUND-001 | [#4](https://github.com/gabrieltech88/axis/issues/4) | Fundação .NET | Concluída — integrada à `dev` pelo PR #17 ([relatório](reports/AX-FOUND-001.md)) | AX-002, backend |
| AX-FOUND-002 | [#5](https://github.com/gabrieltech88/axis/issues/5) | Fundação React | Concluída — integrada à `dev` pelo PR #19 (`5f1b0cf`); issue encerrada ([relatório](reports/AX-FOUND-002.md)) | AX-002, frontend |
| AX-FOUND-003 | [#6](https://github.com/gabrieltech88/axis/issues/6) | PostgreSQL e PostGIS | Implementada, pronta para revisão no branch local da M1 ([relatório](reports/AX-FOUND-003.md)) | AX-002, persistência da fundação |
| AX-FOUND-004 | [#7](https://github.com/gabrieltech88/axis/issues/7) | Docker e Docker Compose | Implementada, pronta para revisão no branch local da M1 ([relatório](reports/AX-FOUND-004.md)) | AX-002, infraestrutura local |
| AX-FOUND-005 | [#8](https://github.com/gabrieltech88/axis/issues/8) | Estruturar testes automatizados | Implementada, pronta para revisão no branch local da M1 ([relatório](reports/AX-FOUND-005.md)) | AX-002, testes da fundação |
| AX-FOUND-006 | [#9](https://github.com/gabrieltech88/axis/issues/9) | CI e validação de PRs | Pronta para revisão local, com CI hospedada pendente ([relatório](reports/AX-FOUND-006.md)) | AX-001, CI inicial |
| AX-FOUND-007 | [#10](https://github.com/gabrieltech88/axis/issues/10) | Validar fundação técnica | Pronta para revisão humana após validação integrada ([relatório](reports/AX-FOUND-007.md)) | AX-002, aceite da fundação |
| AX-SETUP-004 | [#12](https://github.com/gabrieltech88/axis/issues/12) | Criar template de Pull Request | Concluída — integrada à `dev` ([relatório](reports/AX-SETUP-004.md)) | AX-001, rastreabilidade de PRs |

As correspondências são por escopo. AX-003 a AX-009 continuam registrados no plano inicial, sem equivalentes nas issues #1 a #10.

## Histórico do plano inicial

Os estados abaixo representam o acompanhamento consolidado do escopo original, sem substituir os identificadores das issues atuais.

| ID | Entrega | Estado |
|---|---|---|
| AX-000 | Validar ferramentas locais e repositório privado | Concluída — AX-SETUP-002, com ressalva documentada |
| AX-001 | Importar documentação, definir branches/CI inicial e validar instruções dos agentes | CI inicial implementada e validada localmente em AX-FOUND-006, com execução hospedada pendente |
| AX-002 | Fundação .NET/React com testes mínimos e Docker Compose local | Em andamento — fundações .NET e React integradas; entrega M1 nas issues #6–#10 aguarda revisão e integração |
| AX-003 | Identidade, empresas e autorização — detalhar decisões antes de implementar | Pendente |
| AX-004 | Admin e parcerias | Pendente |
| AX-005 | Infraestrutura e mapa | Pendente |
| AX-006 | Catálogo e contratos | Pendente |
| AX-007 | Reservas | Pendente |
| AX-008 | Agent e provisionamento Huawei em laboratório | Pendente |
| AX-009 | Ocorrências, notificações, auditoria e validação ponta a ponta | Pendente |

## Pendências e próxima entrega

- Revisar a entrega das issues #6 a #10 e conferir a execução hospedada no PR para `dev`.
- Antes da primeira release, conferir a integração `dev` → `main` considerando o histórico do merge incorreto e da reversão (PRs #16/#18).
- Definir a abordagem de CQRS/MediatR quando necessário.
- Habilitar os checks obrigatórios de AX-FOUND-006 após a primeira execução hospedada e autorização.
- Manter registrada a ressalva do Playwright MCP no processo separado do Codex CLI; o funcionamento na sessão do agente foi validado.

Financeiro, Litex e IXC não bloqueiam AX-000 a AX-009. Não usar rede/credenciais reais sem autorização.

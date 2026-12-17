# Progresso do Axis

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
| AX-FOUND-002 | [#5](https://github.com/gabrieltech88/axis/issues/5) | Fundação React | Pronta para revisão ([relatório](reports/AX-FOUND-002.md)) | AX-002, frontend |
| AX-FOUND-003 | [#6](https://github.com/gabrieltech88/axis/issues/6) | PostgreSQL e PostGIS | Pendente | AX-002, persistência da fundação |
| AX-FOUND-004 | [#7](https://github.com/gabrieltech88/axis/issues/7) | Docker e Docker Compose | Pendente | AX-002, infraestrutura local |
| AX-FOUND-005 | [#8](https://github.com/gabrieltech88/axis/issues/8) | Estruturar testes automatizados | Pendente | AX-002, testes da fundação |
| AX-FOUND-006 | [#9](https://github.com/gabrieltech88/axis/issues/9) | CI e validação de PRs | Pendente | AX-001, CI inicial |
| AX-FOUND-007 | [#10](https://github.com/gabrieltech88/axis/issues/10) | Validar fundação técnica | Pendente | AX-002, aceite da fundação |
| AX-SETUP-004 | [#12](https://github.com/gabrieltech88/axis/issues/12) | Criar template de Pull Request | Concluída — integrada à `dev` ([relatório](reports/AX-SETUP-004.md)) | AX-001, rastreabilidade de PRs |

As correspondências são por escopo. AX-003 a AX-009 continuam registrados no plano inicial, sem equivalentes nas issues #1 a #10.

## Histórico do plano inicial

Os estados abaixo representam o acompanhamento consolidado do escopo original, sem substituir os identificadores das issues atuais.

| ID | Entrega | Estado |
|---|---|---|
| AX-000 | Validar ferramentas locais e repositório privado | Concluída — AX-SETUP-002, com ressalva documentada |
| AX-001 | Importar documentação, definir branches/CI inicial e validar instruções dos agentes | Parcialmente concluída — CI inicial pendente na AX-FOUND-006 |
| AX-002 | Fundação .NET/React com testes mínimos e Docker Compose local | Em andamento — fundação .NET integrada; fundação React pronta para revisão |
| AX-003 | Identidade, empresas e autorização — detalhar decisões antes de implementar | Pendente |
| AX-004 | Admin e parcerias | Pendente |
| AX-005 | Infraestrutura e mapa | Pendente |
| AX-006 | Catálogo e contratos | Pendente |
| AX-007 | Reservas | Pendente |
| AX-008 | Agent e provisionamento Huawei em laboratório | Pendente |
| AX-009 | Ocorrências, notificações, auditoria e validação ponta a ponta | Pendente |

## Pendências e próxima entrega

- Revisar e integrar a AX-FOUND-002 à `dev`, encerrar a issue #5 após aprovação humana e atualizar o GitHub Projects.
- Próxima entrega prevista: AX-FOUND-003 (PostgreSQL/PostGIS), após autorização do responsável.
- Antes da primeira release, conferir a integração `dev` → `main` considerando o histórico do merge incorreto e da reversão (PRs #16/#18).
- Definir DbContext e a abordagem de CQRS/MediatR no momento adequado, sem antecipar decisões arquiteturais.
- Habilitar os status checks obrigatórios das branches após a configuração do CI na AX-FOUND-006.
- Manter registrada a ressalva do Playwright MCP no processo separado do Codex CLI; o funcionamento na sessão do agente foi validado.

Financeiro, Litex e IXC não bloqueiam AX-000 a AX-009. Não usar rede/credenciais reais sem autorização.

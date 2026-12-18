# CI e validação de Pull Requests

O workflow `.github/workflows/ci.yml` roda em PRs para `main` ou `dev`, incluindo edições da descrição, e em pushes para essas branches. A integração das tarefas da M1 usa um único PR com destino à `dev`.

## Checks

| Job | Verificações |
|---|---|
| `PR report` | Testa o validador e exige, para cada Task ID declarado, um relatório adicionado ou atualizado no diff do PR. Executado em PRs. |
| `.NET` | Restore, build Release e testes da solução. O teste de integração usa PostGIS via Testcontainers no Docker do runner. |
| `Frontend` | Node 24.24.0, `npm ci`, lint, typecheck, Vitest, build, instalação do Chromium e Playwright. |
| `Compose` | Valida a configuração, constrói o banco, a API, o Worker e a web, aguarda a saúde da stack e verifica `/health` e o fallback HTML para as rotas pelo Nginx. A stack descartável usa `.env.example`; o workflow recolhe diagnósticos em falha e faz a limpeza em qualquer resultado. |

## Rastreabilidade

Repita a linha `` - Task ID: `AX-...` `` do template uma vez por tarefa e liste todos os relatórios. Para uma única issue sem ID AX, omita o campo ou mantenha seu placeholder e declare `- Issue: #42`; o gate exige `docs/development/reports/GH-42.md`. IDs explícitos inválidos são rejeitados. O corpo do PR é tratado como texto e cada relatório precisa estar no checkout e no diff. O gate verifica os IDs declarados; a revisão humana confere sua correspondência com o escopo e a qualidade dos relatórios.

Setup administrativo sem alteração de arquivos dispensa PR. Mudanças de setup, configuração e documentação seguem o mesmo gate.

## Entrega e proteção

O workflow usa `pull_request`, `contents: read` e Actions oficiais com runtime Node 24, fixadas por SHA. O checkout não persiste credenciais. Alterações ao workflow e ao validador devem ser conferidas na revisão do PR, pois o job roda com o código em revisão.

A primeira execução no GitHub e a configuração dos checks obrigatórios de `main` e `dev` dependem de publicação e autorização. O mantenedor pode usar os nomes de job acima para identificá-los. A CI valida builds e containers no runner, sem publicar imagens, criar segredos ou implantar serviços.

Para reproduzir as verificações, veja [Testes automatizados](TESTING.md) e [Docker Compose local](DOCKER.md).

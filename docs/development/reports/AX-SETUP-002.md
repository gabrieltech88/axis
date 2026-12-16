# AX-SETUP-002 — Validar ambiente local, skills e MCPs

## Rodada 1 — 16/12/2026

- Issue [#2](https://github.com/gabrieltech88/axis/issues/2).
- Branch `feature/AX-SETUP-002-validar-ambiente`.
- Worktree `C:/Users/Rapid/Documents/Desenvolvimento Gabriel/axis-worktrees/AX-SETUP-002`.
- Base `origin/dev` em `1faeb51d78cdcd197b336b13476716823f61cbbd`, após `git fetch origin`.
- Estado **parcial, aguardando revisão humana**.
- A worktree estava limpa antes da edição. A dependência AX-SETUP-001 foi integrada em `dev` pelo [PR #11](https://github.com/gabrieltech88/axis/pull/11).

## Objetivo e escopo

Inventariar e testar o ambiente Windows local, o acesso ao GitHub, as skills e os servidores MCP indicados na issue. As verificações usaram consultas de leitura e dados sintéticos. A entrega é documental e se limita ao relatório e à linha da AX-SETUP-002 no progresso.

## Implementado

- Confirmado o acesso autenticado ao repositório privado pelo GitHub CLI e o funcionamento do Engine Linux e do Compose após iniciar o Docker Desktop.
- Inventariadas as versões no PATH e a alternativa Node 22 disponível pelo NVM. A versão ativa é Node 20, cuja manutenção terminou em 30/04/2026. A linha 22 segue suportada até 30/04/2027. [Calendário oficial do Node.js](https://github.com/nodejs/Release/blob/main/schedule.json)
- Identificadas as quatro skills do Axis em `.agents/skills`. `axis-plan-task` e `axis-review-task` foram usadas na execução. `axis-backend` e `axis-frontend` foram consultadas para o inventário e se destinam às tarefas de implementação correspondentes.
- Confirmada a presença dos arquivos das skills complementares `aspnet-core`, `csharp-expert`, `react-best-practices`, `frontend-testing-debugging`, `playwright`, `security-threat-model` e `test-authoring`. A presença do arquivo comprova disponibilidade, e o ensaio de navegador testa o servidor MCP exposto na sessão.
- Executado teste real do Playwright MCP com HTML sintético em aba isolada. O Context7 local configurado falhou na carga do pacote em cache. O endpoint público respondeu a duas chamadas funcionais independentes.

## Arquivos alterados

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `docs/development/reports/AX-SETUP-002.md` | Criado | Inventário, verificações, critérios e pendências desta rodada | Rastreabilidade da issue #2 |
| `docs/development/PROGRESS.md` | Modificado | Estado parcial com link na linha AX-SETUP-002 | Registrar a entrega e preservar as demais linhas |

## Decisões técnicas e impactos

- As edições da tarefa foram realizadas na worktree exclusiva. A AX-SETUP-004 tem sua própria worktree. A consolidação das respectivas linhas em `PROGRESS.md` fica para a integração em `dev`.
- O Node 22 e seu npm foram executados por caminho absoluto sob `NVM_HOME`. A seleção global do NVM permaneceu em Node 20 durante a execução.
- O Docker Desktop existente foi iniciado para testar o Engine e ficou em execução. O Compose foi testado por stdin, com um nome de projeto exclusivo. Foram executadas apenas validação de configuração e listagem. A referência a `hello-world:latest` foi usada no manifesto sintético, sem download da imagem ou criação de contêiner.
- O Context7 foi chamado em stdio com a cópia já presente no cache npm, sem executar o comando `npx -y` configurado, que poderia instalar ou atualizar componentes. O teste independente via HTTPS utilizou exclusivamente a documentação pública do React e não alterou a configuração do Codex.
- A aba isolada do Playwright foi fechada. A ferramenta gerou um snapshot e um arquivo auxiliar ignorados no checkout principal. Ambos foram removidos após o teste e o status desse checkout voltou limpo.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `git --version` | Passou | Git 2.45.2.windows.1 |
| `gh --version` | Passou | GitHub CLI 2.106.1 |
| `gh issue view 2 --repo gabrieltech88/axis`, `gh pr view 11 --repo gabrieltech88/axis`, `git merge-base --is-ancestor 9110987 origin/dev` | Passou | Issue #2 aberta, PR #11 integrado em `dev` e commit da dependência contido na base |
| `gh api --hostname github.com user` com saída filtrada e `gh repo view gabrieltech88/axis --json visibility,defaultBranchRef` | Passou | Endpoint autenticado respondeu e o CLI leu os metadados do repositório privado. Identidade e credenciais omitidas |
| `git fetch origin`, `git worktree add -b feature/AX-SETUP-002-validar-ambiente ../axis-worktrees/AX-SETUP-002 origin/dev`, `git rev-parse` e `git status` | Passou | Worktree isolada e inicialmente limpa. `HEAD` começou no mesmo commit de `origin/dev` |
| `dotnet --list-sdks` e `dotnet --version` | Passou | SDK .NET 10.0.400 instalado e selecionado |
| `node --version`, `node -p process.release.lts`, `npm --version` e `npm.cmd --version` | Passou com ressalva | Node v20.20.0 (Iron) no PATH, fora de suporte. npm 10.8.2 |
| `nvm list`, `& "$env:NVM_HOME/v22.11.0/node.exe" --version`, `-p process.release.lts` e chamada direta a `v22.11.0/node_modules/npm/bin/npm-cli.js --version` | Passou | Node v22.11.0 (Jod) instalado, npm 10.9.0. Verificações de versão nessa instalação |
| `docker --version` e `docker compose version` | Passou | Docker CLI 29.9.3, build 5457199. Docker Compose v5.7.0 |
| `docker context show`, `docker context inspect`, `docker desktop status`, `docker desktop start --detach`, `docker version --format '{{.Server.Version}}'` e `docker info --format '{{.ServerVersion}} {{.OSType}}'` | Passou após inicialização | Endpoint local `desktop-linux`. Primeira tentativa sem named pipe e resposta HTTP 500 durante a inicialização. Depois, Desktop `running`, servidor 29.9.3/Linux e consultas com saída 0 |
| `docker compose -f - config --services` e `docker compose -p axis-setup-002-smoke -f - ps` | Passou | Serviço sintético `smoke` reconhecido e listagem do projeto vazio no Engine concluída |
| `codex --version` e `Get-AppxPackage -Name '*Codex*'` | Passou | CLI 0.174.0. Pacote instalado `OpenAI.Codex` 26.1212.4238.0 |
| `Get-Command claude` | Ausente no PATH | CLI opcional, sem teste de execução |
| `git ls-files -- .agents/skills` e verificação dos arquivos `SKILL.md` complementares | Passou | Quatro skills próprias rastreadas e sete complementares encontradas localmente |
| `codex mcp list` e `codex mcp get context7 --json` com saída filtrada | Passou | Entradas de usuário Playwright e Context7 habilitadas. Context7 configurado em stdio com `npx -y` e pacote `@upstash/context7-mcp` |
| Playwright MCP `browser_tabs` e `browser_evaluate` | Passou | O navegador navegou para uma URL `data:` e retornou o título `AX-SETUP-002` e o cabeçalho `Axis MCP smoke test` |
| Context7 stdio via `node <cache-npm>/_npx/<id>/node_modules/@upstash/context7-mcp/dist/index.js` | Falhou | Cópia em cache 4.9.13 encerrou antes da resposta a `initialize`. A execução com `--help` em Node 20 e 22 retornou `ERR_MODULE_NOT_FOUND` ao importar arquivos de `@modelcontextprotocol/core` |
| Context7 HTTPS via `Invoke-WebRequest` para `https://mcp.context7.com/mcp` | Passou | `initialize`, `notifications/initialized`, `tools/list`, `resolve-library-id` e `query-docs`. O servidor resolveu `/reactjs/react.dev` e retornou documentação sobre `useState` |
| Build, testes do produto e serviços de negócio | Não executados | A base da tarefa é documental e não contém solução .NET, projeto JavaScript ou manifesto Compose do Axis |
| `git diff --check`, diff do progresso, leitura do relatório novo e status das worktrees pertinentes | Passou | Apenas o relatório e a linha da AX-SETUP-002 compõem a entrega. Checkout principal conferido após remoção dos arquivos auxiliares do Playwright |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Registrar versões efetivas de Git, gh, .NET 10, Node LTS, npm, Docker, Compose e Codex | Atendido | Inventário com versões executadas, incluindo Node 22 LTS por caminho absoluto e ressalva do Node 20 no PATH |
| Verificar funcionamento do Docker Engine e autenticação GitHub | Atendido | Engine Linux respondeu após início do Desktop. Consulta autenticada e acesso de leitura ao repositório privado confirmados |
| Identificar skills próprias e complementares, verificar Context7 e Playwright em execução real quando possível | Parcial | Skills identificadas, Playwright operacional e Context7 HTTPS funcional. A entrada Context7 stdio configurada no Codex falhou antes do handshake |
| Registrar falhas e instruções de setup reproduzíveis sem expor credenciais | Atendido | Evidências e passos abaixo, com saída sanitizada |

## Riscos, pendências e próxima etapa

1. **Node no terminal.** Use `nvm list` e consulte a disponibilidade local do Node 22. Para validar sem alterar a seleção, execute `& "$env:NVM_HOME/v22.11.0/node.exe" --version` e `& "$env:NVM_HOME/v22.11.0/node.exe" -p 'process.release.lts'`. Para ativação posterior, coordene `nvm use 22.11.0` com os agentes ativos e confira `node --version` e `npm --version`.
2. **Docker Desktop.** Em outro terminal, confirme `docker context show` e que o endpoint é local. Se estiver parado, execute `docker desktop start --detach`, aguarde `docker desktop status` indicar `running` e valide com `docker info --format '{{.ServerVersion}} {{.OSType}}'`. A validação do Compose pode ser reproduzida passando por stdin um manifesto com um único serviço `smoke` com a propriedade `image: hello-world:latest`, usando `docker compose -p axis-setup-002-smoke -f - config --services` e `docker compose -p axis-setup-002-smoke -f - ps`.
3. **GitHub CLI.** Use `gh api --hostname github.com user --jq 'if .id then "Sessão autenticada" else "Identidade não confirmada" end'` e `gh issue view 2 --repo gabrieltech88/axis`. Se não houver sessão, o responsável pode iniciar o fluxo interativo com `gh auth login --hostname github.com --web` e repetir as consultas.
4. **Context7 local.** Reproduza com `codex mcp list`, `npm config get cache` e o executável em cache citado na tabela, acrescentando `--help`. A falha ocorre tanto com Node 20 quanto com Node 22. Para corrigir, o responsável deve autorizar o reparo da instalação local ou a alteração para o endpoint HTTPS oficial já testado. Repita `initialize`, `tools/list` e uma consulta de documentação na configuração escolhida.
5. **Playwright MCP.** Crie uma aba isolada com uma URL `data:text/html` contendo um título e um `h1`. Leia ambos com `browser_evaluate` e feche apenas a aba do ensaio. Execute o servidor no diretório da tarefa quando a sessão permitir especificar o diretório de artefatos.
6. **Integração.** Preserve as linhas das tarefas concorrentes ao consolidar `PROGRESS.md` em `dev`. A mudança de estado depende de revisão humana.

## Revisão humana

Aguardando revisão humana. Nenhuma instalação ou atualização de ferramentas, commit, push, merge, encerramento da issue ou remoção da worktree foi realizada.

## Rodada 2 — 16/12/2026

- Issue [#2](https://github.com/gabrieltech88/axis/issues/2).
- Branch `feature/AX-SETUP-002-validar-ambiente` e worktree `C:/Users/Rapid/Documents/Desenvolvimento Gabriel/axis-worktrees/AX-SETUP-002`.
- Base preservada `1faeb51d78cdcd197b336b13476716823f61cbbd`. O relatório e a linha de progresso da rodada 1 já estavam na worktree.
- Estado **pronta para revisão humana**.

### Configuração realizada e reprodução

1. Examinei `nvm list`, `nvm root`, `where.exe node`, `where.exe npm` e o destino do link `NVM_SYMLINK`. O Node 20.20.0 estava ativo pelo NVM. Havia também Node 22.11.0 no NVM e Node 26.15.0 em `C:/Program Files/nodejs`. O caminho do NVM precedia a instalação independente na resolução final.
2. Consultei [o índice oficial do Node.js](https://nodejs.org/dist/index.json) e selecionei o Node 24.24.0 LTS (Krypton) para Windows x64. Executei `nvm install 24.24.0 64` e `nvm use 24.24.0 64`. O link `C:/nvm4w/nodejs` passou a apontar para a instalação 24.24.0. As instalações anteriores foram preservadas. Para reproduzir a verificação, abra um novo terminal e execute `nvm list`, `where.exe node`, `node --version` e `npm --version`. Para restaurar a seleção anterior, use `nvm use 20.20.0 64`.
3. Substituí a entrada de usuário `mcp_servers.context7` por Streamable HTTP em `https://mcp.context7.com/mcp`, com `codex mcp add context7 --url https://mcp.context7.com/mcp`. O comando gravou a entrada, detectou OAuth e expirou aguardando o callback. `codex mcp get context7 --json` confirmou a entrada remota habilitada. O teste posterior pelo Codex funcionou sem autenticação humana. [Documentação oficial do Context7](https://github.com/upstash/context7)
4. Em uma sessão nova, passe ao `codex exec --ephemeral --sandbox read-only --json -` pela entrada padrão um pedido para chamar somente `context7.resolve-library-id` para React e `context7.query-docs` para `useState` no ID retornado. Confira os eventos `item.completed` para as duas ferramentas. A configuração de usuário fica fora do repositório e sessões anteriores podem requerer reabertura para carregá-la.
5. No Playwright MCP da sessão, use `browser_evaluate` em uma aba vazia para analisar HTML sintético com `DOMParser` e ler o texto do `h1`. O ensaio não precisa navegar nem gravar artefatos.

### Validações e critérios de aceite

| Critério da issue | Situação e evidência |
|---|---|
| Registrar versões efetivas das ferramentas | Atendido. Inventário da rodada 1 preservado. Novo terminal confirmou Node v24.24.0 e npm 11.21.3. Durante a transição, a primeira consulta ao Node resolveu temporariamente a instalação independente v26.15.0. A verificação posterior confirmou o destino do NVM e a versão padrão solicitada. |
| Verificar Docker Engine e autenticação GitHub | Atendido. Nesta rodada, docker info confirmou Engine 29.9.3/Linux e gh api user confirmou a sessão autenticada. A leitura do repositório privado foi validada na rodada 1. |
| Identificar skills e executar Context7 e Playwright | Atendido no ambiente testado. As quatro skills próprias rastreadas e as sete complementares da rodada 1 continuam disponíveis. O Codex concluiu `context7.resolve-library-id` e `context7.query-docs` com status `completed` e sem erro, retornando `/reactjs/react.dev` e a documentação de `useState`. Um segundo teste pelo Codex app-server confirmou as duas chamadas via mcpServer/tool/call com authStatus=notLoggedIn. O Playwright MCP da sessão retornou `AX-SETUP-002 rodada 2` de HTML sintético. |
| Registrar falhas e instruções reproduzíveis sem expor credenciais | Atendido. O timeout do OAuth opcional e as diferenças entre a sessão e o CLI estão registrados nesta rodada. |

### Arquivos, riscos e revisão humana

- `docs/development/reports/AX-SETUP-002.md` recebeu esta rodada para preservar evidências e instruções de reprodução.
- `docs/development/PROGRESS.md` recebeu somente o estado atualizado da AX-SETUP-002. A consolidação com a linha da AX-SETUP-004 fica para a integração em `dev`.
- O Playwright MCP configurado no CLI teve timeout de handshake de 30 s no mesmo processo que validou o Context7. A chamada real pelo Playwright MCP exposto nesta sessão passou. O handshake em um novo processo CLI após a troca de Node ficou sem confirmação.
- O teste do Context7 usou o acesso anônimo disponível no endpoint oficial. O fluxo OAuth poderá ser necessário se o serviço passar a exigir autenticação para o uso pretendido.
- Aguardando revisão humana. Não houve commit, push, merge, fechamento da issue ou remoção de worktree.

## Rodada 3 — 16/12/2026

- Revisão final da issue [#2](https://github.com/gabrieltech88/axis/issues/2). Branch `feature/AX-SETUP-002-validar-ambiente` na mesma worktree exclusiva.
- Base atualizada para `origin/dev` em `3f23e0f3ce57cfb5c2ab6530febacf3964806039`, com o PR #13 da AX-SETUP-004 integrado. O rebase terminou sem conflito. O diff de `PROGRESS.md` altera apenas a linha da AX-SETUP-002. Todas as outras linhas foram comparadas com a nova base.
- Executada uma última tentativa em um novo processo `codex exec --ephemeral --sandbox read-only --json -`, com `features.plugins=false`, `mcp_servers.playwright.startup_timeout_sec=30` e npm offline, sem alteração na configuração global. O handshake do Playwright expirou após 30 s e a ferramenta `browser_evaluate` ficou indisponível nesse processo. Na sessão do agente, a mesma ferramenta havia retornado o texto esperado do HTML sintético na rodada 2.
- A limitação do CLI separado permanece. A issue pede verificar o Playwright em execução real quando possível, e o teste positivo na sessão satisfaz esse critério. Os resultados da rodada 2 para Context7, Node, Docker, GitHub e skills seguem registrados.
- A revisão conferiu o diff contra a base atualizada e o template de PR integrado. A entrega permanece **pronta para revisão humana**.

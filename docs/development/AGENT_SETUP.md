# Ambiente agêntico
Codex como implementador inicial; Claude Code opcional para revisão ou tarefas isoladas. Não executar ambos na mesma worktree. `AGENTS.md` é a regra canônica; `CLAUDE.md` aponta para ela. Skills do repositório em `.agents/skills` (Codex); para Claude, ler os mesmos arquivos via instrução, sem manter versões divergentes.

MCP/ ferramentas: terminal Git e GitHub CLI (se configurado) para operações locais; Playwright MCP opcional quando houver UI para inspeção; Figma MCP apenas se houver arquivo de design utilizável; documentação oficial das tecnologias quando houver dúvidas. Evitar MCP de banco de produção, SSH de OLT, IXC ou Litex no bootstrap. Não instalar extensões indiscriminadamente. Validar origem, permissões e versões; não armazenar tokens no repositório.

## Primeiro passo (Windows PowerShell)
```powershell
git --version
dotnet --list-sdks
node --version
npm --version
docker --version
docker compose version
codex --version
```
Opcional: `gh --version`, `claude --version`. Se um comando falhar, anotar e resolver somente a dependência necessária. A instalação do Codex pode ser via CLI, app ou IDE; a ausência do comando não implica ausência do produto. Não executar o bootstrap de código até confirmar ferramentas e repositório.

## Git Worktrees no Windows e no Linux

Comece no checkout principal. Os exemplos usam `AX-SETUP-001` para ilustrar a convenção. Para outra tarefa, substitua o ID e a descrição pelos da issue. Se já houver uma worktree para a tarefa, localize-a com `git worktree list` e use o diretório existente. Consulte o [fluxo de desenvolvimento](DEVELOPMENT_WORKFLOW.md#git-worktrees) para as regras de isolamento e trabalho paralelo.

### Windows (PowerShell)

```powershell
git worktree list
git fetch origin
if ($LASTEXITCODE -ne 0) { throw 'Falha ao atualizar origin.' }
git worktree add -b feature/AX-SETUP-001-worktrees "../axis-worktrees/AX-SETUP-001" origin/dev
if ($LASTEXITCODE -ne 0) { throw 'Falha ao criar a worktree. Confira o erro do Git.' }
Set-Location -LiteralPath "../axis-worktrees/AX-SETUP-001"
git status --short --branch
```

Abra o agente nesse diretório e execute ali as edições e verificações. Para a limpeza, retorne ao checkout principal (ajuste `../../axis` se ele tiver outro nome). Após confirmar a integração do PR, examine a saída de status. Execute o último comando somente após resolver os arquivos pendentes e receber autorização humana.

```powershell
Set-Location -LiteralPath "../../axis"
git worktree list
git -C "../axis-worktrees/AX-SETUP-001" status --short --untracked-files=all --ignored
```

```powershell
git worktree remove "../axis-worktrees/AX-SETUP-001"
```

### Linux (Bash)

```bash
git worktree list
git fetch origin &&
  git worktree add -b feature/AX-SETUP-001-worktrees "../axis-worktrees/AX-SETUP-001" origin/dev &&
  cd "../axis-worktrees/AX-SETUP-001" &&
  git status --short --branch
```

Abra o agente nesse diretório e execute ali as edições e verificações. Para a limpeza, retorne ao checkout principal (ajuste `../../axis` se ele tiver outro nome). Após confirmar a integração do PR, examine a saída de status. Execute o último comando somente após resolver os arquivos pendentes e receber autorização humana.

```bash
cd "../../axis" &&
  git worktree list &&
  git -C "../axis-worktrees/AX-SETUP-001" status --short --untracked-files=all --ignored
```

```bash
git worktree remove "../axis-worktrees/AX-SETUP-001"
```

Para conferir mudanças posteriores na base de uma tarefa, execute `git fetch origin` na worktree e, após sucesso, `git log --oneline HEAD..origin/dev`. Se a base precisar ser integrada, siga o fluxo de desenvolvimento. A remoção da worktree preserva a branch.

Referências: https://learn.chatgpt.com/docs/agent-configuration/agents-md ; https://learn.chatgpt.com/docs/build-skills ; https://code.claude.com/docs/en/overview ; https://github.com/microsoft/playwright-mcp .

# Ambiente agêntico — proposta inicial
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

Referências: https://learn.chatgpt.com/docs/agent-configuration/agents-md ; https://learn.chatgpt.com/docs/build-skills ; https://code.claude.com/docs/en/overview ; https://github.com/microsoft/playwright-mcp .

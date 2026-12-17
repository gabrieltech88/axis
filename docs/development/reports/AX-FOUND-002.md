# AX-FOUND-002 — Criar fundação do frontend React

## Rodada 1 — 17/12/2026

- Issue: #5 — [AX-FOUND-002](https://github.com/gabrieltech88/axis/issues/5)
- Milestone: M1 — Technical Foundation; prioridade P0.
- Branch/worktree: `feature/AX-FOUND-002-frontend-foundation`, checkout principal `axis`; implementação manual, sem worktree adicional (exceção adotada pelo responsável para o fluxo manual, não alteração da regra agêntica).
- Referência base (commit): `9ad7099e9b6330b5a5d7cb97c2974e697005a496` (dev atualizada antes da criação).
- Estado: pronta para revisão humana, condicionada à conferência do diff e à inclusão dos documentos de encerramento antes do commit.
- Mudanças preexistentes preservadas: nenhuma alteração local indicada no `git status` inicial; backend existente preservado.

## Objetivo e escopo

Preparar uma SPA única React/TypeScript/Vite, com lockfile, Tailwind, shadcn/ui, TanStack Router e Query, tokens e layouts mínimos para Administração, Provedor e Parceiro. Dependências de processo AX-SETUP-001/002/003 resolvidas. Sem autenticação real ou simulada, integração com API, autorização, domínio, financeiro, IXC, Litex, mapas, IA ou ordens de serviço. Não executar deploy nem acessar produção.

## Implementado

- Bootstrap React com TypeScript e Vite, pacote privado `axis-web` e scripts `dev`, `lint`, `typecheck`, `build`, `preview`.
- Tailwind CSS 4 integrado diretamente ao Vite, shadcn/ui Radix Nova, Button, Lucide, Geist e aliases `@/`.
- Tema dark e tokens semânticos de superfície, texto, foco, marca e estados; acento verde Admin/Provedor e amarelo Parceiro. Paleta inicial aceita visualmente pelo responsável.
- Roteamento baseado em arquivos, árvore gerada, tipagem Register, code splitting automático e QueryClient compartilhado com configuração padrão. Rotas `/`, `/admin`, `/provider`, `/partner`.
- `PortalShell`, três layouts e páginas iniciais sem dados de negócio; seletor temporário com links e retorno pela marca; navegação estrutural responsiva.
- Símbolo, wordmark e favicon raster provisórios. Arquivos residuais do template removidos durante a própria criação.
- Separação das variantes Button e dos componentes de página para resolver erros do ESLint Fast Refresh sem desligar a regra.

## Arquivos alterados

Inventário a partir do `git status --short --untracked-files=all` enviado pelo responsável após limpeza (38 arquivos frontend), acrescido dos três documentos na raiz `docs/` desta entrega. Todos os arquivos do frontend são novos em relação à base, inclusive o README criado pelo template e depois substituído. Confirmar a lista após copiar os documentos e preparar o stage.

| Caminho relativo | Ação | O que mudou | Motivo |
|---|---|---|---|
| `src/frontend/.gitignore` | Criado | Regras de exclusão do frontend | Evitar dependências, builds e arquivos locais no Git |
| `src/frontend/README.md` | Criado | Instruções de uso e organização do Axis Web | Substituir documentação genérica do Vite |
| `src/frontend/components.json` | Criado | Configuração Radix Nova, Lucide, aliases e CSS variables | Padronizar geração dos componentes |
| `src/frontend/eslint.config.js` | Criado | Configuração ESLint do template com exclusão da árvore de rotas gerada | Validar código escrito sem analisar artefato gerado |
| `src/frontend/index.html` | Criado | Documento em pt-BR, tema dark, título e favicon Axis | Identidade e idioma da SPA |
| `src/frontend/package-lock.json` | Criado | Resolução das dependências npm | Instalação reproduzível com npm ci |
| `src/frontend/package.json` | Criado | Manifesto axis-web, dependências e scripts | Definir stack e comandos locais/CI |
| `src/frontend/public/favicon.png` | Criado | Cópia raster do símbolo da marca | Identificação provisória na aba do navegador |
| `src/frontend/src/App.tsx` | Criado | Seletor temporário com links aos três portais | Permitir navegação estrutural sem simular login |
| `src/frontend/src/assets/brand/axis-symbol.png` | Criado | Cópia do símbolo das referências | Identidade no seletor e sidebar |
| `src/frontend/src/assets/brand/axis-wordmark.png` | Criado | Cópia do logotipo das referências | Disponibilizar recurso para uso futuro |
| `src/frontend/src/components/ui/button-variants.ts` | Criado | Variantes CVA extraídas do componente | Reutilizar estilos sem conflito de Fast Refresh |
| `src/frontend/src/components/ui/button.tsx` | Criado | Button gerado e ajustado para importar variantes | Componente compartilhado com asChild e tokens |
| `src/frontend/src/index.css` | Criado | Imports, tokens semânticos, tema por portal e estilos globais | Fundação visual sem estilos residuais do Vite |
| `src/frontend/src/layouts/admin-layout.tsx` | Criado | Layout específico Admin | Contexto e navegação administrativos |
| `src/frontend/src/layouts/partner-layout.tsx` | Criado | Layout específico Parceiro | Contexto e navegação com acento amarelo |
| `src/frontend/src/layouts/portal-shell.tsx` | Criado | Estrutura compartilhada com sidebar, header e main | Evitar duplicação e oferecer base responsiva |
| `src/frontend/src/layouts/provider-layout.tsx` | Criado | Layout específico Provedor | Contexto e navegação da detentora |
| `src/frontend/src/lib/query-client.ts` | Criado | Instância compartilhada de QueryClient | Preparar cache e consultas futuras |
| `src/frontend/src/lib/utils.ts` | Criado | Utilitário gerado no bootstrap shadcn | Suportar convenção de utilitários do registry |
| `src/frontend/src/main.tsx` | Criado | StrictMode, QueryClientProvider e RouterProvider | Inicializar a SPA e seus provedores |
| `src/frontend/src/pages/admin/admin-home.tsx` | Criado | Página inicial estrutural Admin | Separar apresentação da configuração de rota |
| `src/frontend/src/pages/partner/partner-home.tsx` | Criado | Página inicial estrutural Parceiro | Separar apresentação da configuração de rota |
| `src/frontend/src/pages/provider/provider-home.tsx` | Criado | Página inicial estrutural Provedor | Separar apresentação da configuração de rota |
| `src/frontend/src/routeTree.gen.ts` | Criado | Árvore gerada pelo plugin TanStack | Tipagem de rotas disponível antes do build |
| `src/frontend/src/router.ts` | Criado | Instância do Router e declaração Register | Navegação tipada |
| `src/frontend/src/routes/__root.tsx` | Criado | Rota raiz com Outlet | Renderizar a rota atual |
| `src/frontend/src/routes/admin/index.tsx` | Criado | Rota inicial Admin | Associar URL à página |
| `src/frontend/src/routes/admin/route.tsx` | Criado | Rota de layout Admin | Herdar layout no segmento admin |
| `src/frontend/src/routes/index.tsx` | Criado | Rota / apontando ao seletor | Entrada provisória de desenvolvimento |
| `src/frontend/src/routes/partner/index.tsx` | Criado | Rota inicial Parceiro | Associar URL à página |
| `src/frontend/src/routes/partner/route.tsx` | Criado | Rota de layout Parceiro | Herdar layout no segmento partner |
| `src/frontend/src/routes/provider/index.tsx` | Criado | Rota inicial Provedor sem componente duplicado | Associar URL à página sem violar Fast Refresh |
| `src/frontend/src/routes/provider/route.tsx` | Criado | Rota de layout Provedor | Herdar layout no segmento provider |
| `src/frontend/tsconfig.app.json` | Criado | Configuração TypeScript da aplicação e alias | Verificar código React e resolver imports |
| `src/frontend/tsconfig.json` | Criado | Referências aos projetos TS e alias | Coordenar verificação e resolução de caminhos |
| `src/frontend/tsconfig.node.json` | Criado | Configuração TS das ferramentas Node | Tipar configuração de build |
| `src/frontend/vite.config.ts` | Criado | Plugins React, Tailwind e Router, alias e code splitting | Integrar ferramentas de desenvolvimento e build |
| `docs/design-system/DESIGN_SYSTEM.md` | Modificado | Tokens, fonte, tema, layout e pendências documentados | Registrar fundação visual |
| `docs/development/PROGRESS.md` | Modificado | Atualizar integração .NET, incidente corrigido e estado React | Rastreabilidade do projeto |
| `docs/development/reports/AX-FOUND-002.md` | Criado | Relatório desta rodada | Evidências e revisão humana |

Arquivos temporários gerados e removidos na própria tarefa: `src/frontend/src/App.css`, `src/frontend/src/assets/hero.png`, `react.svg` e `vite.svg` no mesmo diretório, `src/frontend/public/favicon.svg` e `icons.svg`. Não são exclusões de arquivos versionados na base. Diretórios vazios não entram no diff do Git.

## Decisões técnicas e impactos

- npm adotado nesta fundação pelo ambiente já preparado; `package-lock.json` versionado. Dependências instaladas com versões exatas quando selecionadas manualmente; algumas do template e do shadcn mantêm intervalos no manifesto. O lockfile fixa a resolução efetiva.
- Ambiente: Node.js 24.24.0, npm 11.21.3. Versões observadas em `npm ls --depth=0`: React/React DOM 19.3.1, TypeScript 6.0.3, Vite 8.4.4, Tailwind/plugin 4.3.5, shadcn 4.24.1, Radix UI 1.9.0, Query 5.108.8, Router 1.171.0/plugin 1.170.1, Geist 5.3.1, Lucide 1.94.0, ESLint 10.17.0, CVA 0.7.1, cn 0.5.2 e tw-animate-css 1.5.0.
- SPA única e layouts separados sobre shell compartilhado; URLs em inglês e interface pt-BR. Sem divisão prematura em três aplicações ou módulos vazios.
- File-based routing e code splitting; árvore gerada versionada para que `tsc -b` funcione antes do Vite. ESLint ignora o arquivo gerado, não os componentes próprios.
- Radix Nova com CSS variables, fonte Geist e paleta inicial documentada. O tema local por portal modifica tokens, não permissões. Componentes de página ficam em `pages/`, configurações em `routes/`.
- QueryClient padrão; políticas de cache, sessão, autenticação, isolamento empresarial e contratos API serão definidos nas tarefas pertinentes. Nenhuma alteração de banco, API ou protocolo Agent.
- Dependências de formulários, mapas, gráficos e testes não antecipadas. Dependências auxiliares presentes por geração do template/shadcn devem ser revisadas conforme necessidade; não representam aprovação de novas tecnologias de negócio.

## Validação e evidências

| Comando ou verificação | Resultado real | Evidência ou motivo da não execução |
|---|---|---|
| `git rev-parse HEAD`; `git status` inicial | Passou | Base `9ad7099e9b6330b5a5d7cb97c2974e697005a496`, branch exclusiva e diretório limpo |
| `node --version`; `npm --version` | Passou | v24.24.0 e 11.21.3 |
| `npm ls --depth=0` | Passou | Lista de versões observada sem erro reportado |
| `npm ci` | Passou | 486 pacotes adicionados, 493 auditados, 0 vulnerabilidades reportadas no momento |
| `npm run lint` (rodadas intermediárias) | Falhou, depois passou | Fast Refresh em button.tsx e em três rotas index; corrigido por separação de variantes e páginas, inclusive duplicação de ProviderHome |
| `npx tsc -b` (rodadas intermediárias) | Falhou, depois passou | TS2307 por router.ts em src/routes; corrigido movendo para src/router.ts e regenerando árvore |
| `npm run lint` (após npm ci) | Passou | Sem erros no terminal enviado |
| `npm run typecheck` (após npm ci) | Passou | `tsc -b` sem erros |
| `npm run build` (após npm ci) | Passou | Vite 8.4.4, 2396 módulos transformados, 1,35 s, chunks por rota |
| `git check-ignore -v src/routeTree.gen.ts` | Passou | Sem saída; arquivo apareceu como não rastreado no inventário |
| Lint, typecheck e build após limpeza/favicon | Passou segundo responsável | Confirmação textual “feito tudo e tudo certo”; logs finais desta rodada não reproduzidos no chat |
| Navegação, atualização das rotas, favicon e responsividade | Confirmado pelo responsável | Verificação manual solicitada e conclusão confirmada; não houve inspeção independente dos três portais pelo assistente |
| Paleta de três portais | Passou | Captura do teste de tokens exibiu verde/verde/amarelo; aceitação visual expressa pelo responsável |
| `git status --short --untracked-files=all` | Inspecionado | Apenas arquivos do frontend listados antes da documentação; node_modules e dist ausentes |
| Diff completo, staged diff e `git diff --cached --check` | Não executado nesta rodada de documentação | Arquivos locais não estão acessíveis integralmente ao assistente; executar antes de commit e revisar no PR |
| Vitest, Playwright automatizado, auditoria formal de acessibilidade | Não executado | Testes automatizados da fundação previstos na AX-FOUND-005; acessibilidade formal ainda pendente |
| Testes de API, autenticação ou autorização | Não executado | Não implementados nesta issue |

## Critérios de aceite

| Critério da issue | Situação | Evidência |
|---|---|---|
| Inicializar React, TypeScript, Vite e dependências aprovadas, com lockfile | Atendido quanto ao bootstrap | Manifesto, lockfile, versões observadas e npm ci; revisar auxiliares do template no diff |
| Configurar Tailwind, shadcn/ui, roteamento e Query; respeitar Design System e referências | Atendido na fundação inicial | Tokens e paleta aceitos, plugins e provedores configurados, logos copiados; referências completas de UI não foram inspecionadas nesta revisão |
| Criar layouts mínimos dos três portais sem simular autorização real | Atendido | PortalShell, layouts, rotas e seletor provisório; navegação manual confirmada |
| Executar lint, typecheck e build; sem funcionalidades de negócio | Atendido | Logs e confirmação posterior à limpeza; páginas estruturais |
| Relatório, PROGRESS, revisão e PR | Parcial | Documentos preparados; resta inserir no checkout, conferir diff, revisão humana e integração |

## Riscos, pendências e próxima etapa

- Baixa — `src/frontend/package.json`: `@types/node` 26.6.12 está em versão principal superior ao Node 24 validado. Não houve erro de build, mas alinhar ao runtime ou justificar antes de depender de APIs Node mais novas. Não alterado nesta entrega documental.
- Baixa — `src/frontend/package.json`: pacotes `@vitejs/devtools*` presentes no template e `cn`/`shadcn` gerados no bootstrap; revisar necessidade e classificação das dependências, sem remoção cega. O `npm ci` resolveu o lockfile sem vulnerabilidades reportadas, o que não substitui uma revisão de dependências.
- Baixa — `src/frontend/src/index.css`: tema por atributo local pode não alcançar componentes Radix renderizados fora do layout. Validar quando diálogos/popovers forem adicionados; sem esses componentes nesta entrega.
- Baixa — marca raster e favicon provisórios; wordmark ainda sem uso. Otimização e vetorização futuras. Tipografia, espaçamentos, contraste formal e menu mobile dedicado serão refinados. Referências completas de UI não examinadas pelo assistente durante esta tarefa.
- Processo — execução manual em checkout principal sem worktree adicional, apesar da regra geral do repositório para agentes. Exceção registrada; não relaxar a regra para desenvolvimento paralelo/agêntico. Nenhum commit, push ou merge desta tarefa confirmado até este relatório.
- Processo — `STACK.md` ainda lista gerenciador JS como pendente; npm foi adotado no bootstrap e registrado aqui e no README. Recomenda-se consolidar a decisão na documentação de stack com aprovação do mantenedor.
- Segurança — seletor e rotas abertas de desenvolvimento não constituem autenticação. Não publicar como portal operacional. Sessão, permissões, isolamento de empresas e validações do backend pertencem às tarefas posteriores.
- Revisar diff completo e conteúdo dos documentos antes do commit; integrar por PR explicitamente destinado à `dev`. O histórico da `main` contém reversão de PR anterior; não fazer merge da main na branch desta tarefa por esse motivo.
- Próxima tarefa prevista após revisão e integração: AX-FOUND-003 — PostgreSQL/PostGIS. Não iniciar automaticamente.

## Revisão humana

Não realizada formalmente nesta rodada. O responsável confirmou a implementação e verificações manuais durante o desenvolvimento; aprovação final da entrega, commit, push e merge dependem de autorização humana. O relatório foi elaborado a partir dos logs e do código compartilhados no chat, sem acesso ao checkout completo. Conferir o inventário e resultados contra o diff real antes de aprovar.

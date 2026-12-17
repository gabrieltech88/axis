# Axis — Direção visual e fundação do Design System

Uma linguagem visual dark, com layouts distintos e componentes compartilhados. Admin e Provedor: verde. Parceiro: amarelo. Usar tokens semânticos para superfície, texto, destaque, foco e estados. Verde/amarelo de marca não substituem cores semânticas de sucesso, alerta, erro e indisponibilidade; incluir texto/ícones acessíveis.

Os arquivos em `references/` são referências de marca e UI, não especificações funcionais. Dados e elementos demonstrativos não são requisitos: sem ordens de serviço, sem IA no MVP e sem cadastro pessoal completo. Usar a marca Axis, não Vyntra. Logos raster geradas; vetor final e revisão de consistência visual pendentes.

## Fundação visual — AX-FOUND-002 (17/12/2026)

A paleta inicial foi implementada em `src/frontend/src/index.css` e aprovada visualmente pelo responsável durante a construção. Não é uma especificação visual definitiva: refinamentos de tipografia, espaçamento, acessibilidade e componentes ocorrerão conforme as telas reais.

### Tokens de superfície e texto

| Token CSS | Valor inicial | Finalidade |
|---|---|---|
| `--background` | `#101114` | Fundo da aplicação |
| `--foreground` | `#F4F4F5` | Texto principal |
| `--card`, `--popover` | `#18191D` | Painéis e superfícies flutuantes |
| `--card-foreground`, `--popover-foreground` | `#F4F4F5` | Texto em painéis |
| `--sidebar` | `#131417` | Superfície do menu lateral |
| `--sidebar-foreground` | `#F4F4F5` | Texto do menu |
| `--secondary`, `--muted`, `--accent`, `--sidebar-accent` | `#24262B` | Superfícies secundárias e interação |
| `--secondary-foreground`, `--accent-foreground`, `--sidebar-accent-foreground` | `#F4F4F5` | Texto sobre superfícies secundárias |
| `--muted-foreground` | `#A1A1AA` | Texto secundário |
| `--border`, `--sidebar-border` | `#2B2D33` | Bordas e divisórias |
| `--input` | `#34363D` | Limites de entradas |

### Destaque por portal

| Token | Admin / Provedor | Parceiro |
|---|---|---|
| `--primary`, `--sidebar-primary` | `#4ADE80` | `#FACC15` |
| `--primary-foreground`, `--sidebar-primary-foreground` | `#101114` | `#101114` |
| `--ring`, `--sidebar-ring` | `#4ADE80` | `#FACC15` |

O verde é a base global. A sobreposição `[data-portal="partner"]` altera apenas os tokens de destaque e foco. Os componentes consomem utilitários semânticos do Tailwind, como `bg-primary`, `text-foreground` e `border-border`, sem conhecer o portal. O atributo `data-portal` não tem função de segurança.

### Estados e gráficos

| Token | Valor |
|---|---|
| `--success` | `#22C55E` |
| `--warning` | `#F59E0B` |
| `--destructive` | `#EF4444` |
| `--info` | `#60A5FA` |
| `--unavailable` | `#71717A` |
| `--chart-1` a `--chart-5` | `#4ADE80`, `#60A5FA`, `#F59E0B`, `#A78BFA`, `#F87171` |

Os tokens de gráficos são preparatórios; não há gráficos implementados. Validar contraste e sinalização redundante ao aplicar estados a interfaces reais.

## Tipografia, componentes e layout

- Geist Variable, com fallback sans-serif, como fonte inicial compartilhada. Interface em português do Brasil.
- Tailwind CSS 4 e shadcn/ui no preset `radix-nova`, com Radix UI e ícones Lucide. O código dos componentes fica no repositório.
- Raio base `0.625rem` (10 px na escala de 16 px), com escalas de raio derivadas em `@theme inline`.
- `PortalShell` compartilha marca, sidebar, header e conteúdo. Cada layout determina seu contexto e navegação. Sidebar inicial de `16rem` no desktop e acima do conteúdo em telas pequenas. Menus recolhíveis e navegação mobile dedicada são refinamentos futuros.
- Usar elementos semânticos, foco visível, navegação por teclado e texto/ícones para transmitir estados. Não depender exclusivamente de cor. Verificar responsividade e contraste por componente.
- A classe `dark` no HTML mantém o tema escuro. Os tokens de marca por portal são locais ao layout; ao adicionar diálogos, menus ou popovers com portais Radix, verificar herança dos tokens fora da árvore do layout.

## Marca

Referências canônicas: `references/axis-symbol.png` e `references/axis-wordmark.png`. Cópias de uso no frontend: `src/frontend/src/assets/brand/`. O símbolo é usado no seletor, na sidebar e como favicon PNG provisório em `src/frontend/public/favicon.png`. O wordmark está disponível para uso futuro. Não incorporar elementos de IA ou outros módulos das referências como requisitos.

## Pendências

Vetor final da marca, otimização dos recursos raster, favicon definitivo, refinamento de escala tipográfica e espaçamentos, auditoria formal de contraste e acessibilidade, menu mobile dedicado e validação de componentes renderizados fora do layout. A página seletora é provisória até o fluxo de identidade e acesso.

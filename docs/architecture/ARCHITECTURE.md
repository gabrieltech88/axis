# Axis — Arquitetura aprovada conceitualmente
Monólito modular + processos especializados. Uma aplicação frontend para três contextos; um backend/API; Worker independente na mesma infraestrutura; Agent distribuído em rede privada. Não confundir módulos com serviços implantáveis.

```text
Servidor central (Docker Compose)
  axis-proxy -> axis-web / axis-api
  axis-api    -> axis-database (PostgreSQL + PostGIS)
  axis-worker -> axis-database
                     ↑ estado durável das operações
Rede privada da detentora
  axis-agent -> OLTs
  axis-agent <-> endpoint autenticado na plataforma (conexão iniciada pelo Agent)
```

| Módulo | Responsabilidade | Execução |
|---|---|---|
| Administration | Administração do produto | API |
| Identity | Identidade e permissões | API |
| Companies | Empresas, papéis e parcerias | API |
| Infrastructure | Projetos, mapa, portas, zonas | API/Worker |
| Catalog | Serviços, planos, contratos | API |
| Reservations | Ciclo da reserva | API/Worker |
| Provisioning | Equipamentos, perfis, operações | API/Worker/Agent |
| Occurrences | Ocorrências/manutenções | API |
| Notifications | Comunicação interna | API/Worker |

Billing, Integrations e Network Intelligence são futuros. Nenhum dos nove módulos de negócio nasce como microserviço. O banco PostgreSQL/PostGIS central é compartilhado por API e Worker e usa um único `AxisDbContext`. Schemas por módulo serão introduzidos conforme a necessidade, com mapeamentos organizados junto ao módulo dono; schemas não são limite de tenancy. As migrations ficam centralizadas no projeto de persistência e compartilham a tabela `public.__EFMigrationsHistory`. A aplicação das migrations é explícita, nunca automática na inicialização normal. Definir fronteiras transacionais e autorização antes de implementar os módulos afetados. Worker usa execução periódica e tarefas duráveis no PostgreSQL; sem RabbitMQ/Kafka/Redis no MVP. Outbox transacional para efeitos assíncronos quando necessário. Operações físicas podem ter resultado incerto: reconciliar antes de repetir comandos não idempotentes. Não executar comandos arbitrários fornecidos por parceiros. Agent não expõe OLT à internet. Protocolo e credenciais ainda a definir.

## Código
Biblioteca .NET por módulo, Clean Architecture pragmática e casos de uso Vertical Slice, DDD onde há invariantes, CQRS simples, interfaces/contratos explícitos e eventos. Sem HTTP entre módulos da mesma aplicação. Cada módulo é dono de suas alterações; disponibilidade e reserva precisam de garantia atômica de concorrência. Sem repositório genérico por padrão. MediatR ainda não decidido.

## Estrutura
`src/backend/Axis.Api`, `Axis.Worker`, `Axis.Agent`, `Modules/`, `Axis.SharedKernel`, `Axis.BuildingBlocks`; `src/frontend/`; `tests/`; `deploy/`; `docs/`; `.github/`; `Axis.slnx`. Criar projetos conforme necessidade, sem módulos vazios.
